# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

+ ## 1.1.0 - 2026-11-29

### Changed

- Plans aligned with the backend catalog: Owner Basic (S/ 19.90), Owner Premium (S/ 29.90), Clinic Basic (S/ 400) and Clinic Premium (S/ 900), grouped by pet owners and clinics, with their pet/veterinarian limits and monthly Computer Vision and LLM credits.
- Prices are shown in Peruvian soles (PEN) instead of US dollars, also in the Terms of Service.
- Plans note now explains that Computer Vision and LLM credits are separate.
- Links About the team and About the product

### Removed

- Professional plan for independent veterinarians.

### Fixed

- Login and sign-up links now point to `/sign-in` and `/sign-up` of the web application.

+ ## 1.0.0 - 2026-11-15

### Added

- Responsive landing page with hero, about the product, AI features, benefits, plans, about the team, FAQ and call to action sections.
- Shared header, footer and language switcher loaded by `main.js` from `_header.html`, `_footer.html` and `_language-switcher.html`.
- Spanish and English internationalization, with Spanish as the default language.
- Video frames for "About the product" and "About the team", configured in `config.js`.
- Plans in US dollars: Owner ($9), Professional ($29) and Clinic ($79).
- Team member profiles of the five NexoShift members.
- Terms of Service and Privacy Policy (Ley N° 29733) pages.
- GitHub Actions workflow that deploys `public/` to GitHub Pages on every push to `main`.
- README, CONTRIBUTING, CHANGELOG and MIT LICENSE.
