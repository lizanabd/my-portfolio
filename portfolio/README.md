# Lizan Abdul Salam — Personal Portfolio

A creative developer and Applied AI portfolio built with pure semantic **HTML5**, modern **CSS3** (including true CSS `preserve-3d` compositions), and **Vanilla JavaScript**—zero build tools or external runtime frameworks required.

## Folder Structure

```text
portfolio/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── assets/
    ├── images/
    │   ├── profile/
    │   ├── backgrounds/
    │   └── general/
    ├── projects/
    ├── certificates/
    ├── icons/
    └── fonts/
```

## Quick Start

1. Extract the ZIP archive.
2. Open `portfolio/index.html` directly in any modern browser (Chrome, Edge, Firefox, Safari).
3. To host online for free, drag and drop the `portfolio/` folder onto **Netlify Drop** or push it to a GitHub repository with **GitHub Pages** enabled.

## Customizing Content

Open `js/script.js` and edit the `PORTFOLIO_DATA` object at the top of the file:

- **Graduation Year & Profile Photo:** Set `expectedGraduation` (e.g. `'2028'`) and `profileImage` (e.g. `'assets/images/profile/lizan.jpg'`).
- **Skills:** Add or update entries inside `PORTFOLIO_DATA.skills` with status `'Familiar'` or `'Learning'`.
- **Projects:** Add objects to `PORTFOLIO_DATA.projects` to automatically switch from the workbench empty state to full editorial project showcases.
- **Achievements & Certifications:** Populate `PORTFOLIO_DATA.achievements` and `PORTFOLIO_DATA.certifications` (supports modal image preview and credential verification links).
- **Extracurricular Activities:** Populate `PORTFOLIO_DATA.activities` to reveal the optional Workshops & Extracurriculars section.
- **Contact Form Backend:** Paste a Formspree or Web3Forms endpoint URL into `PORTFOLIO_DATA.contactEndpoint` to enable live POST submissions.
