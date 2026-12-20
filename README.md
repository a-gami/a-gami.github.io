# Engineering portfolio

A simple static site: no build step and no frameworks. Free to host on GitHub Pages.

## Editing

Edit **`projects.js`**. It's the only file you need to change.

- `PROFILE`: your name, title, intro, email, links, and skills.
- `PUBLICATIONS`, `ORCID`: the Research tab.
- `COURSES`: the Coursework tab, grouped by subject.
- `PROJECTS`: everything on the Experience tab, one `{ ... }` block each.
  Copy a block to add a new one. `category` decides which filters show it
  (Work Experience, Projects, Technical, Leadership).
- Photos: each project's gallery is listed in `photos.js` (files in
  `images/<project id>/`). Set a project's `image` to any of them for its thumbnail.
  The order of lines in `photos.js` is the order in the gallery (kept in build
  order: schematic → layout → render → real board → testing → people); move a
  line to move a photo. File names don't change, so thumbnails stay put.
- Resume: put `resume.pdf` next to `index.html`.

## Publishing to GitHub Pages (free)

1. Create a GitHub account if you don't have one.
2. Create a new **public** repository named exactly `YOURUSERNAME.github.io`.
3. Upload these files (`index.html`, `style.css`, `main.js`, `projects.js`, plus any
   `images/` and `resume.pdf`). Use **Add file → Upload files** on the repo page and
   drag them in, then click **Commit changes**.
4. Wait 1–2 minutes and visit `https://YOURUSERNAME.github.io`.
   (If it doesn't appear, go to **Settings → Pages** and set Source to
   "Deploy from a branch", Branch `main`, folder `/ (root)`.)

To update later, edit `projects.js` on GitHub (click the file, then the pencil icon)
and commit. The site refreshes within a minute or two.

### Optional: custom domain
Buy a domain (~$10–15/yr), then add it under **Settings → Pages → Custom domain**
and follow GitHub's DNS instructions.

## Previewing locally

Run this from this folder, then open http://localhost:8000:

```
python3 -m http.server 8000
```

## Editing wording on the page

`edit-server.py` (in the folder above this one) serves the site and lets you
click text to edit it. Run it from that folder, then open http://localhost:8765:

```
python3 edit-server.py
```

Dashed outlines mark editable text in the header, an open project, an open
photo's caption, Coursework and Research. Click, type, press Enter to save (Esc cancels). Each save writes
straight into `projects.js` (or `photos.js` for photo captions) and keeps a backup copy in `edit-backups/`. Use the
"Editing: on/off" button in the corner to turn it off when you want to click
around normally.

Edit mode only appears when the page is served by `edit-server.py`, so the
published site never shows it. Don't upload `edit-server.py` or `edit-backups/`.
Text that appears more than once in those files (for example an organization
name shared by several projects) has to be changed in the file itself.
