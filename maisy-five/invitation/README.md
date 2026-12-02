# Maisy's fifth birthday invitation — publishing and RSVP

**Live invitation:** https://mrh-swes.github.io/demo/maisy-five/invitation/

The webpage and all three video assets are in `maisy-five/invitation/`. The old misspelled path redirects here. The earlier date poll is retained independently.

## RSVP design

The Poké Ball opens a dialog over the playing video. When `RSVP_FORM_URL` in `index.html` contains a deployed Google Apps Script **/exec** URL, the dialog embeds that collector's actual form. That form calls `google.script.run.submitRSVP`, and **only a successful server response** displays "You're on the guest list". An "Open RSVP separately" link provides a fallback if the browser blocks embedded Apps Script.

Until an actual endpoint is configured, the dialog stays in clearly marked **preview mode** and cannot claim submissions were saved.

The collector records: submitted at, parent/caregiver name, classmate name, number of adults, number of children, favorite Pokémon. Re-submitting the same pair of names updates the existing row. The original date-poll collector is not modified.

## Deploy the RSVP collector

This must be done while signed in to the **personal Google account that should own the private RSVP spreadsheet**:

1. Open https://script.google.com/home/projects/create
2. Paste `collector/Code.gs` into `Code.gs`.
3. Add a new **HTML** file called `Index`; paste the contents of `collector/Index.html`.
4. Save the project as `Maisy — birthday RSVP`.
5. Select and run `setup` once. Authorize access. The execution log prints a **private spreadsheet link**; keep that link private.
6. Deploy → New deployment → **Web app**. Choose **Execute as: Me** and **Who has access: Anyone**, then deploy. Copy the public URL ending in `/exec`.
7. Open that `/exec` URL in a signed-out/incognito browser and make a synthetic RSVP. Verify the spreadsheet contains the correct data; submit again with the same names and changed count and verify the existing row updates. Delete the test response.
8. Set `RSVP_FORM_URL` in `maisy-five/invitation/index.html` to that exact URL. Commit the change and check the live invitation on your phone: tap the ball, submit again with synthetic data, verify the Sheet, delete the test row.
9. Test a phone browser that blocks third-party embeds; the dialog includes **Open RSVP separately** to use the same collector independently.

**No spreadsheet ID, private spreadsheet link, or personal data belongs in this public repository.** The `/exec` web app URL is public by design.

## Safety and operational notes

GitHub Pages cannot directly write to a private Google Sheet. Its public frontend deliberately does not use an unverified client-side success message. Only the Apps Script collector has permission to save data.

The party address is visible in the public video and HTML. `noindex` reduces indexing but is not access control. Share the invitation only with intended families.

A code change to the Apps Script project generally requires deploying a **new version** of the web app via Manage deployments.
