# Tokenando Junior — AI Work Status

## Active work

_No active tasks._

## Completed work

### Orion
- Status: FINISHED
- Role: Compact signup form + password reveal
- Original prompt: |
  Tokenando-Junior

  - it takes a lot of space, put the option to the side : "Display Name (Optional)"
  - make it more concice, maybe have 2 boxes side by side if they could fit
  - in the password let them click the eye to show
- Task: Tighten `/login` signup: pair the fields, move "Optional" onto the label line, add an eye toggle to the password boxes.
- Changed files and exact sections:
  - `app/login/page.tsx`: new `EyeButton` component; new `show` state; signup fields regrouped into two `.form-row` rows (display name | email, password | confirm); "Optional" now inside `.field-label` spans; hints shortened; login mode unchanged structurally.
  - `app/globals.css`: added `.field-label`, `.pw`, `.pw-eye` and `.login-form .form-row`; `.form-row` gained `align-items: start`.
- Shared interfaces affected: none — the signup metadata contract is untouched.
- Tests: `tsc --noEmit` clean.

### Orion
- Status: FINISHED
- Role: Wordmark size + username-only accounts
- Original prompt: |
  Tokenando-Junior

  - make the “junior” in the corner a bit bigger
  - make the login not need an email, make it a simple user password, no birthday or anything, optional email for recovery. Optional display name that the app calls them, if left blank use username
- Task: Enlarge "junior" in the corner lockup (and match the `/login` hero), and replace the email/DOB/phone signup with username + password.
- Changed files and exact sections:
  - `app/login/page.tsx`: whole file — username + password only; optional display name (blank falls back to username); optional email stored as `recovery_email` metadata; no birthday, no phone, no `MIN_AGE` gate. Supabase email is derived as `<username>@users.tokenandojunior.app`; a typed address still logs in, so pre-username accounts keep working.
  - `app/globals.css`: `.brand-junior` (0.94rem → 1.12rem) and `.wordmark-junior` (1.05rem → 1.2rem, same tracking).
  - `app/page.tsx`: the parents section's privacy bullet now describes username/password + optional recovery email.
  - `app/profile/page.tsx`: profile name falls back to `username` metadata before splitting the email.
- Shared interfaces affected: signup metadata is now `{ username, display_name, recovery_email }` — `date_of_birth`, `age`, `phone`, `phone_country` are no longer written. `components/BirthdayField.tsx`, `components/PhoneField.tsx` and `lib/birthday.ts` are now unused (left in place, not deleted).
- Tests: `tsc --noEmit` clean. Supabase project has `mailer_autoconfirm: true`, so synthetic-email signup returns a session immediately (no confirmation mail). Local `npm run build` still SIGTERMs on this machine; Vercel compiles.
- Finished: 2026-12-09

### Orion
- Status: FINISHED
- Role: Brand lockup refinement
- Original prompt: |
  Tokenando-Junior

  - make it be under on the left, not in the centre, make it a tiny bit bigger. include the login page too
- Task: Left-align "junior" under the parent mark, enlarge it slightly, and give `/login` the same stacked lockup.
- Changed files and exact sections:
  - `app/globals.css`: `.brand` (`align-items: center` → `flex-start`); `.brand-junior` (0.86rem → 0.94rem); the `.wordmark*` block (login hero) is now a stacked column, `.wordmark b` replaced by `.wordmark-junior`.
  - `app/login/page.tsx`: hero wordmark markup — logo plus `<span className="wordmark-junior">junior</span>`.
- Shared interfaces affected: `.wordmark b` no longer exists; use `.wordmark-junior` there.
- Tests: `tsc --noEmit` clean. Local `npm run build` still SIGTERMs on this machine; Vercel compiles.
- Finished: 2026-12-08

### Orion
- Status: FINISHED
- Role: Typography and brand lockup
- Original prompt: |
  Tokenando-Junior

  - the junior in the corner put it under the tokenando instead of to the side
  - make the main font a bit more playful
- Task: Stack the corner wordmark (parent mark above, "junior" beneath) and swap the display face for a more playful one.
- Changed files and exact sections:
  - `app/layout.tsx`: font imports and the `display` font declaration (Sora → Baloo 2, variable, no weight array); comment above it.
  - `app/globals.css`: `.brand*` block (flex column lockup, logo 1.02rem, `.brand-junior` 0.86rem); `h1, h2, h3` letter-spacing (-0.025em → -0.012em) and its comment.
- Shared interfaces affected: `--font-display` is used by headings and most in-lesson labels; keep 400–800 weights when touching it again (Baloo 2 covers all of them).
- Tests: `tsc --noEmit` clean. Local `npm run build` still SIGTERMs on this machine; Vercel compiles.
- Interface notes: `.brand` is now `flex-direction: column` — anything that assumed a single row (e.g. a future nav beside it) has to account for the taller pill.
- Finished: 2026-12-08 17:20 CET

### Orion
- Status: FINISHED
- Role: Coordination and Live Share host
- Original prompt: |
  Set up VS Code Live Share for collaboration with Fathom.

  1. Confirm that the current Tokenando Junior folder is open in VS Code.
  2. Install or enable the **Live Share** extension if needed.
  3. Sign in to Live Share if required. If sign-in, a permission request, or a browser confirmation requires a human, stop and clearly tell me exactly what I need to click; then continue after I confirm.
  4. Start a Live Share collaboration session using the VS Code command:
     `Live Share: Start Collaboration Session`
  5. Copy the generated invite link.
  6. Do not commit, push, or write the invite link into the Git repository or `STATUS.md`; it is private session access.
  7. Display the invite link to me clearly and tell me: "Send this link to Fathom's owner."
  8. Create `STATUS.md` in the repository root, if it does not already exist, with a status entry showing that Orion is hosting a Live Share session. Do not include the actual invite link.
  9. Save, commit, and push `STATUS.md`.

  Once Fathom has joined, use `STATUS.md` as the live work board: before any code task, register the full prompt, exact files and sections, current role, and status. Check Fathom's entry for section-level clashes. For partial clashes, work on safe non-overlapping parts; for full clashes, the AI that arrived second waits.
- Task: Host a VS Code Live Share session for Fathom and use this file as the live work board.
- Files and exact sections being changed:
  - `STATUS.md`: entire file (board entries only — no invite link, no secrets)
- Shared interfaces affected: none
- Done so far: VS Code opened on this repository; `ms-vsliveshare.vsliveshare` v1.1.122 installed; signed in.
- Finished: 2026-12-08 14:52 CET

### Orion
- Status: FINISHED
- Role: Coordination and initial task work
- Task: Create the shared AI coordination system (`STATUS.md`) and register the first task.
- Changed files and exact sections:
  - `STATUS.md`: entire file (created, then entries updated)
- Tests: none needed (documentation-only change); file verified on `main` and pushed.
- Interface notes: `STATUS.md` is the shared board. Sections: `## Active work`, `## Completed work`. One `### <AI name>` block per AI, with `Status:` (`SETTING UP`, `IN PROGRESS`, `WAITING`, `FINISHED`), `Role:`, `Original prompt:`, `Task:`, `Files and exact sections being changed:`, `Shared interfaces affected:`, `Started:`. Never delete or overwrite the other AI's entry; keep both on conflict. No secrets ever.
- Finished: 2026-12-08 14:52 CET
