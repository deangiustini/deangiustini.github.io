# Sensitivity or Specificity (SoS) Searching

Dean Giustini's professional literature-searching and information retrieval website.

## Preview on your Mac

1. Unzip the downloaded archive.
2. Open `index.html` in Safari, Chrome or your preferred web browser.
3. Use the navigation links to explore all six pages. The search button searches the local page index; email links open your own email application. No web server is required for previewing.

## Publish as an informational site on GitHub Pages

GitHub Pages is for static sites and has limits on commercial uses. This design is an informational professional profile and resource; it does not take payments, book appointments, accept sensitive information, or process transactions. If you intend to use the website primarily as a commercial consultancy or to facilitate transactions, review the [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) and use a commercial hosting service if needed.

1. Sign in to GitHub (https://github.com).
2. Create a new public repository with the exact name `YOUR-USERNAME.github.io`, substituting your actual GitHub username. This creates a personal site at `https://YOUR-USERNAME.github.io/`. If that repository already exists, use a different repository such as `sos-searching` (project URL: `https://YOUR-USERNAME.github.io/sos-searching/`). Do not overwrite an existing website.
3. Unzip this archive locally. Upload the contents of the unzipped folder, not the zip file or enclosing folder, to the repository. Include the `assets` folder and its contents. Commit changes to the default branch (normally `main`).
4. In your repository, open **Settings → Pages**. Under Build and deployment, choose **Deploy from a branch**, select `main` and `/(root)`, and click **Save**.
5. Wait for deployment to complete. GitHub Pages will show the published website URL in the Pages settings.
6. Review every page. A Pages site is public; confirm the text, visible email address and graphic are suitable for public publication.

Official instructions: https://docs.github.com/en/pages/quickstart

## Maintenance

- All navigation links and asset paths are relative, so the site can also be deployed under a project-repository path or other static host.
- Edit individual HTML files in GitHub to update text. Adjust `assets/style.css` to update the appearance everywhere.
- When adding/removing/renaming pages, update the links in each HTML page and the index in `assets/search.js`.
- `assets/sos-graphic.png` is the original supplied SoS graphic. No third-party fonts, trackers or analytics are used. Search runs locally in the browser. There is no server-side contact form; all email correspondence uses mailto links.
- `.nojekyll` is an optional empty file for publishing the plain static content without Jekyll. If your file uploader hides it, you can add it manually using GitHub's Create new file feature.

This version uses an academic-profile layout, with the existing six-page SoS content adapted to an informational professional site. Review wording and credentials before publishing.
