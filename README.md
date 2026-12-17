# Archive Index

A visual reference for students exploring garment construction. Twelve original SVG studies cover Raf Simons, Helmut Lang and Maison Margiela from 1994 to 2014.

## Live site

https://archive-index-mjg5904.vercel.app

## Features

- Open the featured jacket or browse the full collection.
- Search several words together and combine designer, year and category filters. Sort by year or restore index order.
- Inspect a design and follow its reference. Close with Escape or the close button.
- Use + to save pieces and the check mark to remove them. Saved IDs stay in localStorage on the same browser and origin. When storage is blocked, changes last only in memory.

## Run locally

Open index.html directly for a quick preview. For consistent browser storage, start a local server from this folder with Python 3.

```sh
python -m http.server 8000
```

Open http://localhost:8000 in a browser. No build step, packages, environment variables or database are required.

## Test the main flow

Search for cargo. Expect two results. Choose 2004 to see the strapped trousers. Open the detail, save, close, reset, then save the 1999 shorts. Reload and check Saved for both. Remove both. Select Raf Simons and search cargo to test the empty state and reset.

## Structure and deployment

index.html contains Home, Index, Saved and About. style.css defines the responsive grid. catalog.js holds the data, script.js handles interaction and art/ contains the drawings. The site was deployed by uploading the static folder to Vercel. Changes to this repository do not automatically update the live site.

## References

The drawings and notes are interpretations for study. Designer indexes are resale references and listings may rotate. Colors and proportions are illustrative.

- [Raf Simons](https://variousarchives.com/designers/raf-simons) — 01, 05, 08, 10
- [Helmut Lang](https://variousarchives.com/designers/helmut-lang) — 03, 04, 07, 11
- [Maison Margiela](https://variousarchives.com/designers/maison-margiela) — 06, 09, 12
- [The Metropolitan Museum of Art, 2019.587](https://www.metmuseum.org/art/collection/search/834971) — 02