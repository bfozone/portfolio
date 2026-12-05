# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Peers first: people in risk, quant, and data work who reach the site from LinkedIn or GitHub and want to see what Benjamin Fink works on and how he thinks. The log is the main reason to return.

Hiring managers and recruiters in Swiss finance second. Benjamin is not job hunting (he started at Basler Kantonalbank in August 2026), but the site must hold up when one of them lands on it: role history, projects, education, and certifications should be easy to scan and verify.

## Product Purpose

A personal site and public profile for Benjamin Fink, Head of Investment Performance and Risk Controlling at BLKB. It has two parts:

- A single-page profile (`/`): about, skills, experience, projects, personal projects, education, certifications, and a preview of the latest log entries.
- A dev log (`/log`, `/log/archive`, RSS): short dated entries on study (CQF, ARPM), side projects, work transitions, and life around them.

Success means a peer finds the log worth following, and a hiring manager leaves with a clear picture of the experience and the claim below.

## Positioning

Risk professional and builder in one person. He designs risk frameworks and also builds and runs the platforms behind them: BAM ONE at Baloise Asset Management, Risk Cockpit at UBS Fund Management. The about copy states it as "Eventually stopped separating models from systems." A generic risk-manager CV can't claim the systems half, and a generic developer portfolio can't claim the risk half.

## Operating Context

- Visitors arrive mostly from LinkedIn (the "Get in Touch" button links there; there is no contact form or email on the site) and GitHub.
- The log is written in short Markdown entries in `src/content/log/`, a few per month, and published through RSS.
- All profile content lives in `src/data/resume.ts`; components only render it.

## Capabilities and Constraints

- Static Astro site (Tailwind 4), built with bun and served by nginx in Docker at https://bf.cerberusrisk.io.
- Strict Content-Security-Policy: Astro hashes inline scripts and styles, and nginx sends its own header. Any new script or external origin needs a CSP change in both `astro.config.mjs` and `nginx.conf`.
- Analytics: self-hosted Umami at https://analytics.cerberusrisk.io. It is the only third-party origin allowed to load scripts.
- Dark theme by default with a light theme toggle.
- English only.

## Brand Commitments

- The terminal look is binding: Gruvbox palette, Hack Nerd Font, `> command`-style section headings, dark default with a light toggle. Design work refines within it and never replaces it.
- Name on the site is "Benjamin Fink"; the title line is "Risk Analytics & Technology". Related domains: cerberusrisk.io (CerberusRisk demo, SAMRisk demo).

## Evidence on Hand

- Role history, projects, and impact statements in `src/data/resume.ts`, including FINMA's praise of BAM ONE and the move from monthly to daily risk monitoring.
- Two live personal demos: SAMRisk (https://samrisk.cerberusrisk.io/) and CerberusRisk (https://app.cerberusrisk.io/, source on GitHub).
- Certifications: CQF completed November 2026; ARPM in progress, expected 2027.
- The log in `src/content/log/`, from January 2026 on.
- No testimonials, client logos, or press beyond the FINMA mention. Don't invent them.

## Product Principles

1. Substance over pitch. The site shows real work and real numbers, and stays quiet about adjectives.
2. Peers first, recruiters covered. The log and the thinking come first; the CV stays complete and easy to scan.
3. Show both halves. Every section should support the risk + builder claim, and neither half should drown out the other.
4. Small and self-hosted. Static pages, few dependencies, strict CSP, own analytics. A heavier stack has to earn its place.
