"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { LOOKS } from "@/lib/assistant";
import Mascot from "@/components/Mascot";
import Logo from "@/components/Logo";
import BirthdayField from "@/components/BirthdayField";
import PhoneField, { type PhoneState } from "@/components/PhoneField";
import { MIN_AGE, ageOn, isoDate, parseDmy } from "@/lib/birthday";

// Accounts are email + password now (Supabase needs a real address, and a
// confirmation link is the usual way back in). Name, age and an optional phone
// number ride along in user metadata, which the profile page already reads.
const tokens = ["Learn", " how", " A", "I", " works", " by", " play", "ing", " with", " it"];

const isEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s);
const MIN_PASSWORD = 8;

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [dob, setDob] = useState("");
  const [phone, setPhone] = useState<PhoneState>({ raw: "", country: "ES" });
  const [phoneOk, setPhoneOk] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [touched, setTouched] = useState(false);

  const signingUp = mode === "signup";

  // Live checks. A mismatch only shows once there is something to compare, so
  // the box doesn't turn red on the first keystroke.
  const mismatch = signingUp && confirm.length > 0 && confirm !== password;
  const tooShort = signingUp && password.length > 0 && password.length < MIN_PASSWORD;
  // The birthday drives everything else: the age we store is derived, never typed.
  const dobDate = parseDmy(dob);
  const years = dobDate ? ageOn(dobDate) : null;
  const ageBad = signingUp && dob.length > 0 && (!dobDate || (years !== null && years < MIN_AGE));
  const emailBad = email.length > 0 && !isEmail(email);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) router.replace("/courses");
    });
  }, [router]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setTouched(true);

    if (!isEmail(email)) {
      setError("That email address doesn't look right. Check it and try again.");
      return;
    }

    setBusy(true);

    if (mode === "login") {
      const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
      if (error) setError("That email and password don't match. Check them and try again.");
      else router.replace("/courses");
      setBusy(false);
      return;
    }

    // Sign-up: validate everything before we bother the server.
    if (!name.trim()) {
      setError("Tell us what to call you.");
      setBusy(false);
      return;
    }
    if (password.length < MIN_PASSWORD) {
      setError(`Passwords need at least ${MIN_PASSWORD} characters.`);
      setBusy(false);
      return;
    }
    if (password !== confirm) {
      setError("The two passwords don't match.");
      setBusy(false);
      return;
    }
    const born = parseDmy(dob);
    if (!born) {
      setError("Add your date of birth as DD/MM/YYYY — for example 12/03/2014.");
      setBusy(false);
      return;
    }
    const ageYears = ageOn(born);
    if (ageYears < MIN_AGE) {
      setError(`Tokenando Junior starts at ${MIN_AGE}. Have a look at the courses with an adult!`);
      setBusy(false);
      return;
    }
    if (phone.raw.trim() && !phoneOk) {
      setError("That phone number doesn't look right for the country you chose. Check it, or clear it — it's optional.");
      setBusy(false);
      return;
    }
    if (ageYears < 13 && !phone.raw.trim()) {
      // Under 13, a parent's number is how a grown-up can be reached if needed.
      setError("If you're under 13, add a parent's phone number so they can be contacted.");
      setBusy(false);
      return;
    }

    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: {
          display_name: name.trim(),
          date_of_birth: isoDate(born),
          age: ageYears,
          phone: phone.raw.trim() || null,
          phone_country: phone.raw.trim() ? phone.country : null,
        },
      },
    });

    if (error) {
      setError(/already|registered/i.test(error.message) ? "That email already has an account. Log in instead." : error.message);
    } else if (data.session) {
      router.replace("/courses");
    } else {
      setError("Almost there. Check your email for the confirmation link, then log in.");
      setMode("login");
    }
    setBusy(false);
  }

  return (
    <div className="login">
      <section className="login-hero">
        <div className="wordmark">
          <Logo className="wordmark-logo" />
          <span className="wordmark-junior">junior</span>
        </div>
        <Mascot look={LOOKS[0]} mood="wave" size={130} />
        <h1>AI is built from tokens.</h1>
        <div className="tokens" aria-hidden>
          {tokens.map((t, i) => (
            <span key={i} className={`token${i === 3 ? " hot" : ""}`}>{t.replace(/ /g, "\u00a0")}</span>
          ))}
        </div>
        <p className="caption">AI reads text in small pieces called tokens. Start a course to see what it does with them.</p>
      </section>

      <form className="login-form" onSubmit={submit} noValidate>
        <h2>{signingUp ? "Create your account" : "Log in"}</h2>

        {signingUp && (
          <label className={`field${touched && !name.trim() ? " invalid" : ""}`}>
            Your name
            <input
              type="text"
              required
              autoComplete="given-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              aria-invalid={touched && !name.trim()}
            />
            <span className="hint">First name is fine — this is what the app calls you.</span>
          </label>
        )}

        <label className={`field${emailBad ? " invalid" : ""}`}>
          Email
          <input
            type="email"
            required
            inputMode="email"
            autoComplete="email"
            placeholder="you@gmail.com"
            spellCheck={false}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={emailBad}
            aria-describedby={emailBad ? "email-error" : undefined}
          />
          {emailBad && <span className="field-error" id="email-error">That doesn&rsquo;t look like an email address.</span>}
        </label>

        <label className={`field${tooShort ? " invalid" : ""}`}>
          Password
          <input
            type="password"
            required
            autoComplete={signingUp ? "new-password" : "current-password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            aria-invalid={tooShort}
            aria-describedby={signingUp ? "password-hint" : undefined}
          />
          {signingUp && (
            <span className="hint" id="password-hint">
              {tooShort ? `At least ${MIN_PASSWORD} characters.` : `At least ${MIN_PASSWORD} characters, and something you don't use elsewhere.`}
            </span>
          )}
        </label>

        {signingUp && (
          <label className={`field${mismatch ? " invalid" : ""}`}>
            Confirm password
            <input
              type="password"
              required
              autoComplete="new-password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              aria-invalid={mismatch}
              aria-describedby={mismatch ? "confirm-error" : undefined}
            />
            {mismatch && <span className="field-error" id="confirm-error">The two passwords don&rsquo;t match.</span>}
          </label>
        )}

        {signingUp && (
          <div className="form-row">
            <label className={`field${ageBad ? " invalid" : ""}`}>
              <span>Date of birth</span>
              <span className="opt-note">DD/MM/YYYY</span>
              <BirthdayField
                value={dob}
                onChange={setDob}
                invalid={ageBad}
                describedBy="dob-hint"
              />
              <span className="hint" id="dob-hint">
                {ageBad && dob.length > 0
                  ? `Check the date${years !== null ? ` — you need to be ${MIN_AGE} or older` : ""}.`
                  : "Type it or pick it. Used to pitch the lessons right."}
              </span>
            </label>

            <label className="field">
              <span>Phone</span>
              <span className="opt-note">Optional</span>
              <PhoneField
                value={phone}
                onChange={setPhone}
                onValidity={setPhoneOk}
                describedBy="phone-hint"
              />
              <span className="hint" id="phone-hint">
                Any country — check the country first, then type the number.
              </span>
            </label>
          </div>
        )}

        {error && <p className="error" role="alert">{error}</p>}

        <button className="btn" disabled={busy}>{signingUp ? "Create account" : "Log in"}</button>
        <button
          type="button"
          className="btn ghost"
          onClick={() => { setMode(signingUp ? "login" : "signup"); setError(""); setTouched(false); }}
        >
          {signingUp ? "Already have an account? Log in" : "New here? Create an account"}
        </button>
      </form>
    </div>
  );
}
