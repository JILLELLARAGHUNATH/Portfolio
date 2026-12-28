# Raghunath Jillella — Portfolio

A responsive personal portfolio built with React, TypeScript, Vite, and Tailwind CSS. It presents profile information, experience, projects, skills, education, certifications, and a contact form.

**Live website:** https://raghunath-jillella.vercel.app/

## Project visual previews

The repository includes illustrative project artwork for selected portfolio projects. These visuals are design previews, not captured application screenshots.

| Expense Tracker | Workforce Operations |
|---|---|
| ![Expense tracker illustrative preview](public/project-images/expense-tracker.svg) | ![Workforce operations illustrative preview](public/project-images/employee-operations.svg) |

**Document workflow**

![Document workflow illustrative preview](public/project-images/document-workflow.svg)

## Features

- Responsive layout for desktop and mobile.
- Dark and light themes with the selected theme saved in browser storage.
- Animated sections and scroll-based progress indicator.
- Navigation links to portfolio sections.
- Project, skills, education, experience, and certification sections.
- Contact form with client-side validation and a serverless API endpoint.
- Contact submissions are forwarded to a Google Apps Script endpoint for storage/handling.

## Tech stack

- React 18 and TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React
- React Intersection Observer
- Vercel serverless API (TypeScript)

## Run locally

Prerequisites: Node.js (use an active LTS release) and npm.

```bash
git clone https://github.com/JILLELLARAGHUNATH/Portfolio.git
cd Portfolio
npm install
npm run dev
```

Vite prints the local development URL in the terminal (normally http://localhost:5173).

## Contact form configuration

The contact form sends a POST request to `/api/contact`. The API forwards the validated submission to a Google Apps Script web app.

Set the following environment variable in your local environment and Vercel project:

```env
GOOGLE_APPS_SCRIPT_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
```

Use the deployed Apps Script web-app URL from your own Google Apps Script deployment. Do not commit private credentials or deployment secrets. If this variable is missing, the contact endpoint returns a configuration error and form submissions will not be stored.

## Quality checks

```bash
npm run lint
npm run build
npm run preview
```

- `npm run lint` runs ESLint.
- `npm run build` creates the production build in `dist/`.
- `npm run preview` serves the production build locally.

## Deploy

The project is configured as a Vite application and can be deployed to Vercel:

1. Import this GitHub repository into Vercel.
2. Keep the project root at the repository root.
3. Use `npm install` as the install command and `npm run build` as the build command.
4. Set the output directory to `dist` if it is not detected automatically.
5. Add `GOOGLE_APPS_SCRIPT_URL` to the Vercel environment variables for the environments where the contact form should work.
6. Deploy and test the contact form using a real submission.

## Repository structure

```text
Portfolio/
├── api/
│   └── contact.ts
├── public/
│   ├── project-images/
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .env.example
├── index.html
├── package.json
└── vite.config.ts
```

## License

No license file is currently included. Add a license before granting permission for others to reuse or redistribute this project.
