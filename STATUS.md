# Tokenando Junior — AI Work Status

## Active work

### Orion
- Status: SETTING UP
- Role: Coordination and initial task work
- Original prompt: |
  You are Orion, one of two AI coding assistants collaborating on the Tokenando Junior repository. Your first task is to set up automatic coordination for yourself and Fathom.

  1. Pull/rebase the latest repository changes.
  2. Create a repository-root file named `STATUS.md` if it does not exist. Use exactly this starting format:

  ```md
  # Tokenando Junior — AI Work Status

  ## Active work

  ### Orion
  - Status: SETTING UP
  - Role: Coordination and initial task work
  - Original prompt: |
    [Paste this complete prompt here]
  - Task: Create the shared AI coordination system and begin my assigned task.
  - Files and exact sections being changed:
    - `STATUS.md`: entire file
  - Shared interfaces affected: none
  - Started: [current date and time]

  ## Completed work

  _No completed work yet._
  ```

  3. Commit and push `STATUS.md` immediately so Fathom can see it.
  4. After that, use `STATUS.md` for every task:
     - Pull/rebase and read it before editing.
     - Register your complete original task prompt, current role, exact files, and exact functions/components/sections you will edit.
     - Inspect Fathom's active entry and the exact code sections listed before working.
     - If only part of your task clashes, do safe non-overlapping work first and update your entry with what you are waiting on.
     - If the whole task clashes, set your status to `WAITING` and do not edit overlapping code until Fathom is `FINISHED`.
     - When finished, move your entry to Completed work with changed files, exact sections, tests, and interface notes.
  5. Never delete or overwrite Fathom's status information. Preserve both entries if a Git conflict happens.
  6. Do not expose or commit secrets, API keys, passwords, tokens, or `.env` contents.

  Once the coordination file is pushed, wait for my next Tokenando Junior task. Before starting that task, register it in `STATUS.md`.
- Task: Create the shared AI coordination system and begin my assigned task.
- Files and exact sections being changed:
  - `STATUS.md`: entire file
- Shared interfaces affected: none
- Started: 2026-12-08 14:42 CET

## Completed work

_No completed work yet._
