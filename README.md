# SOFTVISIONXR Website

Static multi-page website built with HTML, CSS, and vanilla JavaScript. It can be hosted on GitHub Pages without a build step.

## Run locally

Open `index.html` in a browser, or serve this folder with any static file server. No package installation is required.

## Publish with GitHub Pages

1. Create a GitHub repository and push this project to its `main` branch.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch **main** and folder **/(root)**, then save.
5. Wait for the deployment to finish. GitHub Pages will show the published URL in the Pages settings.

For an existing local copy that is not yet a Git repository, run these commands from this folder after creating an empty repository on GitHub:

```powershell
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/USERNAME/REPOSITORY.git
git push -u origin main
```

Replace `USERNAME` and `REPOSITORY` with the GitHub account and repository name. For later updates, run `git add .`, `git commit -m "Describe your update"`, and `git push`.

## Forms and third-party services

- Project inquiries and newsletter signups are submitted to `info@softvisionxr.com` through FormSubmit.co. The first submission requires confirming the activation email sent to that inbox. FormSubmit.co processes the submitted contact, project, and subscriber details; see its [Privacy Policy](https://formsubmit.co/privacy.pdf).
- Newsletter signups arrive as email notifications and must be added to a subscriber list and managed manually. This setup does not send campaigns or provide automatic unsubscribe management. Blog comments are presentation-only and need a backend before they can be stored.
- Bootstrap, Bootstrap Icons, Google Fonts, and Unsplash images load from external services and therefore require an internet connection.

## Project files

- `index.html` — home page
- `css/custom.css` — site styles
- `js/main.js` — interactive behavior and inquiry form handling
- `assets/images/softvisionxr-logo.png` — SOFTVISIONXR header, footer, and browser-tab logo
- Other root-level HTML files — additional website pages
