 
# Running the website and editing content

## Run locally

From the project folder:

```powershell
npm install
npm run dev
```

Open the URL Vite prints, usually `http://localhost:8080/`.

## Set up the Sanity admin page

1. Create a project at [sanity.io/manage](https://www.sanity.io/manage) and use a public `production` dataset for published website content.
2. Copy `.env.example` to `.env.local` and replace `your-project-id` with the project ID from Sanity.
3. In the Sanity project settings, allow the local origin `http://localhost:8080` and the deployed website origin in CORS settings. Enable credentials for the Studio.
4. Restart Vite and open `http://localhost:8080/admin`. Sign in with your Sanity account, select **Website content**, then create and publish the document.

The Studio uses Sanity login; the website does not need an API token. Never put a write token in a `VITE_` environment variable or commit `.env.local`.

The admin document manages the hero, home page, principal investigator, publications, research areas, projects, courses, members, gallery, and schedule. The admin route is available to the public, but editing requires an authorized Sanity account.

For the deployed site, set `VITE_SANITY_PROJECT_ID` and `VITE_SANITY_DATASET` in the build environment before building. The project ID and dataset name are public configuration values; do not add an API token.

GitHub Pages does not natively serve client-side routes such as `/admin` on a direct visit. The included `public/404.html` forwards supported app routes to the SPA so those URLs work when deployed under `/AmanSinhaClient/`.
