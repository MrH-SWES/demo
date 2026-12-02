# Maisy's birthday invitation — GitHub Pages

**Page:** https://mrh-swes.github.io/demo/maisie-five/invitation/

This directory contains the GitHub Pages frontend. The previous date poll at `maisie-five/index.html` is unchanged.

## To complete video hosting
Upload these three binary files to **this directory's `media/` folder** on GitHub:

- `intro.mp4` — copy `maisy_intro.mp4` (about 5.3 MB)
- `loop.mp4` — copy `maisy_loop.mp4` (about 4.2 MB)
- `poster.jpg` — supplied in the earlier preview ZIP

GitHub Pages will serve them at `.../maisie-five/invitation/media/`. Do not upload the ZIP unchanged: unzip it first.

## RSVP submission
GitHub Pages cannot write privately to Google Sheets. Until the collector is deployed, the on-page RSVP is a **non-submitting preview** with a clear warning.

The deployable backend lives in `collector/Code.gs` and `collector/Index.html`. In a *personal* Google account:
1. Create a Google Apps Script project at https://script.google.com/home/projects/create.
2. Paste Code.gs; create HTML file called `Index`, paste Index.html.
3. Run `setup()` once and retain the private spreadsheet link from its log.
4. Deploy as **Web app**, execute as **Me**, access **Anyone**.
5. Copy the public `/exec` URL and edit `RSVP_FORM_URL` in this invitation's `index.html`.
6. Confirm from an incognito mobile session that a sample response appears in the private spreadsheet and that resubmitting the same pair of names updates the row; delete the test row.

Currently the static RSVP popup directs users to the separate Apps Script form on submission once configured; it does not silently mark a static-preview response successful. The invitation should **not be sent** before both video assets and collector are verified.

Note: The public repository includes the party location embedded in the video and HTML. A noindex directive is not access control.
