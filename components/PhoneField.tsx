"use client";

import { useMemo, useState } from "react";
import {
  AsYouType,
  getCountries,
  getCountryCallingCode,
  parsePhoneNumberFromString,
  type CountryCode,
} from "libphonenumber-js";

/**
 * A phone field that accepts every country, not one format.
 *
 * libphonenumber-js carries the real numbering plans for 245 countries, so the
 * number is judged by its own country's rules — and stored in E.164
 * (+34612345678), which is the only shape a phone number can safely travel in.
 *
 * The country starts as the browser's own (es-ES -> ES) and can be changed; the
 * formatting updates as you type and moves to that country's convention.
 */

const NAMES = new Intl.DisplayNames(["en"], { type: "region" });

export type PhoneState = { raw: string; country: CountryCode };

/** Best guess at where this person is, from the browser's language list. */
function guessCountry(): CountryCode {
  const langs = typeof navigator === "undefined" ? [] : [navigator.language, ...(navigator.languages ?? [])];
  for (const tag of langs) {
    const region = tag?.split("-")[1]?.toUpperCase();
    if (region && /^[A-Z]{2}$/.test(region) && (getCountries() as string[]).includes(region)) {
      return region as CountryCode;
    }
  }
  return "ES";
}

const COUNTRIES: { code: CountryCode; label: string; dial: string }[] = (getCountries() as CountryCode[])
  .map((code) => ({
    code,
    label: NAMES.of(code) ?? code,
    dial: `+${getCountryCallingCode(code)}`,
  }))
  .sort((a, b) => a.label.localeCompare(b.label, "en"));

export default function PhoneField({
  value,
  onChange,
  onValidity,
  invalid,
  describedBy,
}: {
  value: PhoneState;
  onChange: (next: PhoneState) => void;
  /** Reported up so the form can gate submit on a real number. */
  onValidity?: (valid: boolean) => void;
  invalid?: boolean;
  describedBy?: string;
}) {
  const [country, setCountry] = useState<CountryCode>(() => (value.country || guessCountry()) as CountryCode);

  const parsed = useMemo(
    () => (value.raw.trim() ? parsePhoneNumberFromString(value.raw, country) : undefined),
    [value.raw, country]
  );
  const valid = !!parsed?.isValid();

  function handleCountry(next: CountryCode) {
    setCountry(next);
    const formatted = value.raw.trim() ? new AsYouType(next).input(value.raw) : "";
    onChange({ raw: formatted, country: next });
    onValidity?.(formatted.trim() ? !!parsePhoneNumberFromString(formatted, next)?.isValid() : false);
  }

  function handleChange(text: string) {
    // Digits, spaces and the usual punctuation only — letters are a typo.
    if (/[^\d\s()+.-]/.test(text)) return;
    const formatted = new AsYouType(country).input(text);
    onChange({ raw: formatted, country });
    onValidity?.(!!parsePhoneNumberFromString(formatted, country)?.isValid());
  }

  const wrong = invalid || (value.raw.trim().length > 0 && !valid);

  return (
    <div className={`phone${wrong ? " invalid" : ""}`}>
      <select
        className="phone-country"
        value={country}
        onChange={(e) => handleCountry(e.target.value as CountryCode)}
        aria-label="Country for this phone number"
      >
        {COUNTRIES.map((c) => (
          <option key={c.code} value={c.code}>
            {c.label} ({c.dial})
          </option>
        ))}
      </select>
      <input
        type="tel"
        inputMode="tel"
        autoComplete="tel-national"
        placeholder={`${getCountryCallingCode(country)} …`}
        value={value.raw}
        onChange={(e) => handleChange(e.target.value)}
        aria-invalid={wrong || undefined}
        aria-describedby={describedBy}
      />
    </div>
  );
}
