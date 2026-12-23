# Audio Troubleshooter

A free tool from [Audio University](https://www.youtube.com/@AudioUniversity) that finds and fixes sound problems one question at a time, for home studios and live sound. It also covers connecting gear, setting up a sound system, livestream sound and what the words mean.

It is a plain web page with no build step. It loads nothing from other sites, and it works on phones and computers.

## Files

- `index.html`, `style.css` and `page.js` are the page itself.
- `find.js` holds the list of problems on the first screen and the search words for each one.
- `words.js` holds the word meanings and the photos that go with them.
- The steps are in `flow.js`, `setup.js`, `more.js`, `phone.js`, `home.js`, `stage.js`, `both.js`, `now.js`, `system.js` and `stream.js`. The comment at the top of `flow.js` explains the format.
- `fonts/` holds Jost (SIL Open Font License, see `fonts/OFL-Jost.txt`).

## Hosting

Served by GitHub Pages from `main`. A commit to `main` goes live within a few minutes.

Base URL: `https://audiouniversityonline-sketch.github.io/audio-troubleshooter/`

The Circle page `/audio-troubleshooter` shows it with the block in `circle-embed-snippet.html`.

## Updating

Edit the files and push to `main`. Then raise every `?v=N` in `index.html`, and the `?v=N` in the iframe on the Circle page, so visitors load the new version instead of a saved copy.

## Saved on the visitor's device

The page remembers the visitor's place and their setup in `localStorage` (`guide-place` and `guide-kind`). Nothing is sent anywhere.
