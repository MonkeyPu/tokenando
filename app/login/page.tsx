"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { LOOKS } from "@/lib/assistant";
import Mascot from "@/components/Mascot";
import Logo from "@/components/Logo";

/**
 * Username + password accounts.
 *
 * Supabase's email provider is still the only way in, so a username is turned
 * into a stable internal address (`ada@users.tokenandojunior.app`). Nobody types
 * it, sees it or confirms it — the project has `mailer_autoconfirm` on, so a
 * sign-up returns a session straight away. A real address is optional and kept
 * in user metadata for recovery only.
 *
 * Display name is optional too: left blank, the app calls the learner by their
 * username.
 */
const AUTH_DOMAIN = "users.tokenandojunior.app";
const MIN_PASSWORD = 8;
// 3-20 characters: letters, numbers, dots, dashes, underscores.
const USERNAME_OK = /^[a-z0-9][a-z0-9._-]{1,18}[a-z0-9]$/;

const tokens = ["Learn", " how", " A", "I", " works", " by", " play", "ing", " with", " it"];

const normalizeUsername = (s: string) => s.trim().toLowerCase().replace(/\s+/g, "");
const authEmail = (username: string) => `${username}@${AUTH_DOMAIN}`;
const isEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s);

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [username, setUsername] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [recovery, setRecovery] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const signingUp = mode === "signup";
  const clean = normalizeUsername(username);
  const usernameBad = signingUp && clean.length > 0 && !USERNAME_OK.test(clean);

  // Live checks. A mismatch only shows once there is something to compare, so
  // the box doesn't turn red on the first keystroke.
  const mismatch = signingUp && confirm.length > 0 && confirm !== password;
  const tooShort = signingUp && password.length > 0 && password.length < MIN_PASSWORD;
  const recoveryBad = signingUp && recovery.trim().length > 0 && !isEmail(recovery.trim());

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) router.replace("/courses");
    });
  }, [router]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    const ident = username.trim();
    if (!ident) {
      setError("Enter your username.");
      return;
    }

    if (mode === "login") {
      if (!password) {
        setError("Enter your password.");
        return;
      }
      // A full email still works, so accounts made before usernames existed can
      // get back in with the address they signed up with.
      const email = ident.includes("@") ? ident.toLowerCase() : authEmail(normalizeUsername(ident));
      setBusy(true);
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      setBusy(false);
      if (error) setError("That username and password don't match. Check them and try again.");
      else router.replace("/courses");
      return;
    }

    // Sign-up: validate everything before we bother the server.
    const u = normalizeUsername(ident);
    if (!USERNAME_OK.test(u)) {
      setError("Usernames are 3–20 characters — letters, numbers, dots, dashes or underscores, and they start with a letter or number.");
      return;
    }
    if (password.length < MIN_PASSWORD) {
      setError(`Passwords need at least ${MIN_PASSWORD} characters.`);
      return;
    }
    const name = displayName.trim() || u;

    setBusy(true);

    const { data, error } = await supabase.auth.signUp({
      email: authEmail(u),
      password,
      options: {
        data: {
          username: u,
          display_name: name,
          recovery_email: recovery.trim() || null,
        },
      },
    });

    if (error) {
      setError(
        /already|registered|exists/i.test(error.message)
          ? "That username is taken. Try another one."
          : error.message,
      );
    } else if (data.session) {
      router.replace("/courses");
      return;
    } else {
      setError("The account was made, but the session didn't start. Try logging in with the same username and password.");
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

        <label className={`field${usernameBad ? " invalid" : ""}`}>
          Username
          <input
            type="text"
            required
            autoComplete="username"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            placeholder="ada_l"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            aria-invalid={usernameBad}
            aria-describedby={usernameBad ? "username-error" : undefined}
          />
          {usernameBad && (
            <span className="field-error" id="username-error">
              Use 3–20 letters, numbers, dots, dashes or underscores.
            </span>
          )}
        </label>

        {signingUp && (
          <label className="field">
            <span>Display name</span>
            <span className="opt-note">Optional</span>
            <input
              type="text"
              autoComplete="nickname"
              placeholder={clean || "Your username"}
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
            />
            <span className="hint">What the app calls you. Leave it blank and we&rsquo;ll use your username.</span>
          </label>
        )}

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
          <label className={`field${recoveryBad ? " invalid" : ""}`}>
            <span>Email</span>
            <span className="opt-note">Optional</span>
            <input
              type="email"
              inputMode="email"
              autoComplete="email"
              spellCheck={false}
              placeholder="you@gmail.com"
              value={recovery}
              onChange={(e) => setRecovery(e.target.value)}
              aria-invalid={recoveryBad}
              aria-describedby={recoveryBad ? "recovery-error" : undefined}
            />
            {recoveryBad ? (
              <span className="field-error" id="recovery-error">That doesn&rsquo;t look like an email address.</span>
            ) : (
              <span className="hint">Only used to help you get back in. You never log in with it.</span>
            )}
          </label>
        )}

        {error && <p className="error" role="alert">{error}</p>}

        <button className="btn" disabled={busy}>{signingUp ? "Create account" : "Log in"}</button>
        <button
          type="button"
          className="btn ghost"
          onClick={() => { setMode(signingUp ? "login" : "signup"); setError(""); }}
        >
          {signingUp ? "Already have an account? Log in" : "New here? Create an account"}
        </button>
      </form>
    </div>
  );
}
