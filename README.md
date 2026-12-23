# Guidance Desk — DRIEMS University (SOET)

A fast, searchable campus help desk built for **School of Engineering & Technology (SOET)** students at **DRIEMS University**. Instead of asking multiple people which office to visit or which documents to carry, students find the exact steps, timings, and document checklist in one place.

## Features
- **Welcome Page (`index.html`)** — SOET Academic Block entrance hero, instant search bar, popular quick chips, category tiles, and live IST office status.
- **Problems & Answers (`faq.html`)** — 20 starter SOET guides with live keyword search, match highlighting, category/saved filters, live Open/Closed status, last-verified dates, interactive document checklists (saved locally), Copy & WhatsApp sharing, bookmarks, and helpfulness feedback.
- **Ask a Question (`ask.html`)** — Validated question form with live duplicate-FAQ suggestions while typing. Ready to connect to Formspree, Web3Forms, or a future Node.js/Express backend (`FORM_ENDPOINT` in `js/app.js`).
- **Warm Responsive UI** — Palette inspired by the SOET Academic Block (`#E07A22` marigold, `#2B303A` slate charcoal, `#FAF7F2` warm ivory), dark mode, and subtle animations respecting `prefers-reduced-motion`.

## Project Structure
```text
guidance-desk-soet/
├── index.html          # Welcome page
├── faq.html            # Problems & Answers page
├── ask.html            # Ask a Question page
├── css/
│   └── styles.css      # Theme, layout, warm animations & hovers
├── js/
│   ├── data.js         # 20 starter SOET FAQ entries
│   └── app.js          # Shared UI logic & form handling
├── Pimage/
│   └── block1.jpg      # SOET Academic Block entrance photo
└── README.md