# PKview Dashboard — Dynamic User Directory

A responsive user-directory dashboard built with **HTML, CSS and vanilla JavaScript**. It fetches sample JSON data, transforms it for display, and provides search, filters, sorting, pagination, theme switching and CSV export.

## Features

- Fetches user data asynchronously from JSONPlaceholder (`/users`)
- Responsive dashboard layout for desktop, tablet and mobile
- Summary cards: total users, active users, departments and average rating
- Live search across name, email, company and department
- Department and status filters
- Sorting by name, company and rating
- Client-side pagination
- Dark and light themes (preference saved in `localStorage`)
- CSV export of the currently filtered and sorted results
- Loading state, API error message and retry action
- Accessible labels, semantic HTML and safe text rendering

> The API supplies sample user records. Company, department, status and rating fields are added locally in `normalizeUsers()` to demonstrate a richer data grid. They are demo values, not claims about the API users.

## Project structure

```text
pkview-dashboard/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Run locally

1. Download or clone this repository.
2. Open the folder in VS Code.
3. Start a local server. Recommended: install the **Live Server** extension, right-click `index.html`, and choose **Open with Live Server**.
4. Or run a simple local server from the project folder:

   ```bash
   python -m http.server 5500
   ```

5. Visit `http://localhost:5500`.

A local server is recommended rather than opening the file directly because the project uses `fetch()` to request remote JSON data.

## Data source

The project uses the public sample endpoint:

`https://jsonplaceholder.typicode.com/users`

To change the source, update `API_URL` at the top of `script.js`. If the new API has a different response structure, update `normalizeUsers()` to map its fields.

## GitHub upload

Create a public repository named something like `PKview-Dashboard` or `PKview-Dynamic-User-Directory`.

From this project folder, run:

```bash
git init
git add .
git commit -m "Complete Growfinix Task 3 dynamic data display grid"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

Replace the remote URL with your own GitHub repository URL. Do not include private tokens or passwords in the repository.

## Deploy on Vercel

### Option A — Import from GitHub

1. Push the project to a GitHub repository.
2. Sign in to Vercel.
3. Select **Add New → Project**.
4. Import the repository.
5. For a plain HTML/CSS/JS project, leave the framework preset as **Other**.
6. Set the root directory to the project folder (or `./` if this repository contains only these files).
7. Leave Build Command and Output Directory empty; no build step is required.
8. Click **Deploy**.

### Option B — Vercel CLI

Install the Vercel CLI, sign in, then run this inside the project folder:

```bash
npm install -g vercel
vercel
```

Follow the prompts. For production deployment, run:

```bash
vercel --prod
```

## Screenshots for submission

Capture at least:
1. Full dashboard with summary cards and user table.
2. Search/filter result.
3. Light mode.
4. Mobile responsive view.
5. CSV file opened after export (optional).

Add screenshots to a folder named `screenshots/` in the GitHub repository if your internship submission asks for them.

## Suggested submission description

**PKview Dashboard — Dynamic User Directory**

Developed a responsive dynamic data display dashboard using HTML, CSS and JavaScript. Integrated a public JSON API and implemented live search, department/status filters, sorting, pagination, dark/light theme switching, CSV export, loading states and API error handling. Designed the interface to work across desktop, tablet and mobile screens.

## Notes

- Requires an internet connection to fetch the sample API and Google Fonts.
- No framework, package installation or build process is required.
- This is a frontend demonstration project; it does not include authentication or a backend database.
