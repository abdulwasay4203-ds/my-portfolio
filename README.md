# Abdul Wasay | Professional IT Portfolio

A responsive, accessible portfolio website for **Abdul Wasay**, a Software Engineering student at the University of Sindh, Jamshoro, focused on Data Science and Machine Learning.

- **Live website:** [a-wasay-portfolio.vercel.app](https://a-wasay-portfolio.vercel.app/)
- **Source code:** [github.com/abdulwasay4203-ds/my-portfolio](https://github.com/abdulwasay4203-ds/my-portfolio)

Built for the *Professional IT Portfolio* additional activity of the Parallel and Distributed Computing course.

## Portfolio sections

All 14 required sections are included, plus extra sections from the recommended list.

| # | Required section | Where to find it |
|---|---|---|
| 01 | Home / Hero | Top of the page: name, headline, introduction, photo, navigation |
| 02 | About Me | `#about` |
| 03 | Career Objective | `#objective` |
| 04 | Education | `#education` (University of Sindh) |
| 05 | Technical Skills | `#skills` (languages, tools, databases, data science, automation, computing foundations) |
| 06 | Projects Portfolio | `#projects` (three projects with problem, solution, tech stack, screenshot, demo video and links) |
| 07 | Project Case Study | `#case-study` (Result Analytics Dashboard: role, process, choices, challenges, outcome) |
| 08 | Experience / Training | `#experience` |
| 09 | Certifications and Courses | `#certificates` (certificate images and verification links) |
| 10 | Achievements | Part of `#certificates` (titled "Certificates & Achievements"); awards will be added as I earn them |
| 11 | Resume / CV | "View CV" opens the resume inside the page, with a Download CV button in the viewer (`assets/cv/`) |
| 12 | GitHub and Professional Profiles | Footer (GitHub, LinkedIn) |
| 13 | Contact | `#contact` (inquiry form, email button, WhatsApp) |
| 14 | Navigation and Footer | Sticky menu with every section, footer with GitHub and LinkedIn links, copyright |

Extra sections: Professional Services (`#services`) and Availability / Call to Action (hero status, contact).

## Features

- Responsive layout tested from 360 px phones to 1920 px desktops, with a mobile menu
- Light and dark theme that follows the system and remembers the visitor's choice
- Accessible: skip link, semantic landmarks, logical heading order, alt text on every image, visible keyboard focus, `prefers-reduced-motion` support
- Contact form powered by Netlify Forms (messages appear in the Netlify dashboard), with a spam honeypot and an on-page success message
- Certificate viewer, CV viewer and project demo videos in a keyboard-friendly lightbox
- Inquiry form that sends an email through FormSubmit, with a spam honeypot, a thank-you panel and a WhatsApp / email fallback if sending fails
- Scroll reveal, animated counters and an active-section menu highlight
- No frameworks or build step: plain HTML, CSS and JavaScript

## Tech stack

HTML5, CSS3 (custom properties, grid, flexbox), vanilla JavaScript (ES6). Fonts: Bricolage Grotesque and IBM Plex Sans from Google Fonts.

## Project structure

```text
.
├── index.html              Page structure and content
├── css/style.css           All styles, organised in numbered sections
├── js/main.js              Menu, theme, reveal, counters, lightbox
├── assets/
│   ├── img/                Profile photo (pic.jpg), project screenshots, certificate images, CV preview
│   ├── video/              Short demo clips of the three projects
│   └── cv/                 Resume (PDF)
└── README.md
```

## Run locally

No installation is needed. Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
# then open http://localhost:8000
```

## Deploy

The site is a static site, so it deploys without a build step.

**Netlify:** Add new site, then Import an existing project, then GitHub, and select this repository. Leave the build command empty and set the publish directory to `.` (the repository root). Deploy.

**Vercel:** Add New Project, import this repository, set the framework preset to *Other* and leave the build settings empty. Deploy.

Every commit pushed to `main` redeploys the site automatically.

## Inquiry form

The form posts to [FormSubmit](https://formsubmit.co), which forwards each inquiry to my email, so no backend code is needed. **First-time setup:** FormSubmit sends one activation email to the receiving address after the first submission; clicking the activation link turns the form on. If sending ever fails, the page shows WhatsApp and email buttons that already contain the visitor's message.

## Content and credits

- Personal information, certificates, project screenshots and demo recordings are my own.
- The Result Analytics Dashboard was built as Module 4 of a team project at Technify. This portfolio describes my module only; the full ERP system is the team's work: https://github.com/qurban72/University-ERP-System-
- Fonts are loaded from Google Fonts (SIL Open Font License).
- **Authorship and AI assistance:** the content (profile, CV, projects, certificates, photo and demo recordings) and the design decisions are mine. The HTML, CSS and JavaScript were written with the help of Claude (Anthropic), an AI coding assistant, working from my requirements. I reviewed and tested the result.
- No passwords, tokens or API keys are stored in this repository.

## Author

**Abdul Wasay** | Software Engineering student, University of Sindh, Jamshoro, Pakistan
Email: abdulwasay4203@gmail.com | GitHub: [abdulwasay4203-ds](https://github.com/abdulwasay4203-ds) | LinkedIn: [abdul-wasay-datascientist](https://www.linkedin.com/in/abdul-wasay-datascientist/)
