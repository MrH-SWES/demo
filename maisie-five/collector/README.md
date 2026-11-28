# Maisy's fifth birthday — working response collector

This folder contains a **standalone Google Apps Script web app**. It serves the same mobile-friendly birthday poll and privately saves answers in a Google Sheet. The public GitHub copy is a visual preview and does **not** collect answers.

## Publish (requires the Google account that will own the responses)

1. Visit https://script.google.com/home/projects/create while signed into the intended **personal** Google account (not a school account).
2. Replace the initial code with the full contents of `Code.gs`. Create an HTML file named **Index** (Apps Script adds .html automatically) and paste the entire contents of `Index.html`.
3. Save the project as `Maisy birthday date poll`.
4. Choose the `setup` function from the editor's function dropdown and click **Run** once. Approve the Google Sheets permissions. In the execution log, copy the **PRIVATE RESPONSE SHEET** link. Do not publish or share that link with parents.
5. Choose **Deploy → New deployment → Web app**. Set **Execute as: Me**, **Who has access: Anyone**. Click **Deploy** and copy the public URL ending in `/exec`.
6. Open the web app URL in an incognito window. Submit a synthetic test response, verify it appears in the private Sheet, then delete the test row. Verify that a second submission for the same pair of names updates the existing row.
7. Share only the `/exec` web app URL with parents. No Google sign-in should be required. If code changes, deploy a **new version** using Manage deployments.

## Data collected and behavior

The private sheet records the response timestamp, classmate's name, parent/caregiver's name and one selection for each date (Dec 19 and 20, Jan 2 and 3). All four selections must be filled, with exactly one marked Preferred. Choosing a new Preferred date moves the prior Preferred to Can make it. Submitting again with the exact same two names (case-insensitive) replaces that family's earlier row. Responses can be inspected directly in the private Google Sheet.

The app validates input again on the server and prevents spreadsheet formulas being injected through names. All anonymous public web apps can be spammed; this is suitable for a small, privately shared class invitation, not an authentication-secured system. The endpoint must never expose the spreadsheet ID or contents. Google account privacy and sharing settings govern access to the private response sheet.

## Why Apps Script instead of GitHub Pages + an API?

GitHub Pages is static and cannot privately store submissions. Hosting the poll itself on Apps Script allows `google.script.run` to confirm a successful write to the private Sheet, without cross-origin POST/CORS or fragile third-party iframe handling. The HTML and server code are source-controlled here; deployment remains in the owning Google account.

