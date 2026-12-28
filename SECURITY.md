# Security

This is a public static resource directory. It does not accept uploads, run server-side code, or collect account data.

## Current safeguards

- GitHub Pages serves the site over HTTPS.
- The HTML uses a restrictive Content Security Policy and strict referrer policy.
- The site loads executable code and styles only from its own origin; third-party textbook files are linked, not embedded.
- External links open in a separate tab with `noopener`.

These safeguards reduce the attack surface but do not guarantee that the site, hosting provider, or linked third-party resources are free of vulnerabilities or malware. Verify downloads with trusted security software and obtain textbooks only from the linked official source.

GitHub Pages does not provide country-based access controls or arbitrary HTTP security headers for this setup. The site is public worldwide. Review dependencies, links, and hosting settings when updating the site. For security concerns, contact the maintainer using the address on the site's About section; do not post sensitive details publicly.
