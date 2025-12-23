# Contributing & Running Tests

## Running tests locally
This project uses Vitest for unit tests. To run tests locally:

1. Install dependencies:

- On Windows, if PowerShell blocks script execution you can:
  - Open **Command Prompt** (cmd.exe) instead of PowerShell and run `npm install` and `npm test`.
  - Or enable script execution for the current session (Admin permissions may be required):
    - Run PowerShell as Administrator and execute: `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope LocalMachine`.
  - Alternatively, use WSL (recommended) or Git Bash to run `npm install` and `npm test`.

2. Run tests:

  npm test

If you prefer not to change execution policy, using `cmd.exe`, Git Bash, or WSL is the safest option.

## CI
A GitHub Actions workflow is included to run tests on push and PRs.

If you need help with local setup, ping @dev-team.