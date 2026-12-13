# Security policy

## Reporting a vulnerability

Please report security issues privately through GitHub: open the **Security** tab of this repository and choose **Report a vulnerability**. Don't open a public issue for anything that could be exploited.

Include what you found, how to reproduce it and what an attacker could do with it. I'll reply within a week.

## Scope

This is a static personal website. The ScamGuard voice demo uses your browser's built-in speech recognition, which some browsers, such as Chrome, process on their own servers. The site itself has no backend and stores nothing you say.

## Secrets

No keys or credentials belong in this repository. Every push is scanned for leaked secrets, and if a key is ever exposed, rotate it straight away.
