# Lumbar Review — Clinical Evidence Workspace

An interactive evidence-review dashboard built from the supplied lumbar-spine review. It includes MRI comparison, clinical interpretation, 18 study cards, treatment tables, four rehabilitation phases, medication and surgery evidence, patient anecdotes, evidence limitations, and all 57 references.

## Use the website

Open the repository’s GitHub Pages address. Search, filters, sorting, expandable details, keyboard navigation, and light/dark mode work in the browser. No ChatGPT account or backend is required.

## Publish with GitHub Pages

1. Upload this folder’s contents to a GitHub repository.
2. Open **Settings → Pages**.
3. Choose **Deploy from a branch**, then **main** and **/ (root)**.
4. Save. GitHub displays the website address when deployment finishes.

Updates pushed to the publishing branch update the website automatically. GitHub Pages is public; the owner has chosen to publish this complete review, including its personal medical context.

## Preview locally

Run `python3 -m http.server 8000` in this folder, then open http://localhost:8000.

## Update the source

The site is already built. To regenerate it after editing `source.md`, install Node.js, then run:

```sh
npm ci
npm run build
npm run check
```

Commit `source.md`, `data.js`, and `review.md` together. The build preserves the original review text and extracts the reference library. `app.js` contains the interactions, and `style.css` contains the responsive styling.

## Evidence boundaries

Reported MRI findings, interpretation, research evidence, patient anecdotes, and uncertainty are distinguished throughout. The website reproduces the supplied review; it does not add new medical findings or replace clinical assessment. Reference pages remain controlled by their publishers and may require access.

This repository contains no ChatGPT hosting configuration or credentials. Google Fonts is used for typography; the dashboard also has system-font fallbacks.
