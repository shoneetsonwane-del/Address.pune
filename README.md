# ADDRESS, The Bunglow: website

Plain HTML, CSS and JavaScript. No build step.

## Files
- index.html: page structure, text, reviews, contact details
- style.css: colours (top of file), fonts, layout
- menu.js: the whole menu (items and prices)
- main.js: menu tabs, mobile menu, photo viewer
- images/: all photos (WebP, all the same 5:8 ratio)

## Edit
- Menu: open menu.js, change a name or price, save.
- Phone: search index.html for 9272786800 and +919272786800 (all places).
- Instagram: search index.html for address.pune.
- Hours: search index.html for "8 AM to 11 PM" (also in the JSON-LD block at the top).
- Reviews: edit the <article class="card"> blocks in index.html.
- Photos: replace a file in images/ with the same name. Keep it 750x1200 px (5:8) so nothing gets bars.
  To add more gallery photos, copy one <button><img ...></button> line in the gallery section.
- Colours: the :root block at the top of style.css.

## Run locally
Double-click index.html, or run `python3 -m http.server` in this folder and open http://localhost:8000

## Deploy on GitHub Pages
1. Create a GitHub repository, upload everything in this folder (index.html at the top level).
2. Repository Settings > Pages > Source: "Deploy from a branch", branch main, folder / (root). Save.
3. After a minute the site is live at https://YOURNAME.github.io/REPONAME/
