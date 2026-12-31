# Contact your Montana legislators

Advocacy site: visitors enter their Montana address, see their state senator and representative (2027 session), and email them about HB 000. Every lookup and action is logged to a Google Sheet.

## Files
- `index.html`: the whole site. Edit the `EDIT THESE` block near the bottom for the bill number, wording, talking points, FAQ, organization name, "Paid for by" line and Sheet endpoint.
- `legislators.json`: 2027 roster (100 House, 50 Senate seats) from the Montana Legislature: name, party, email, phone, photo.
- `apps-script/Code.gs`: Google Apps Script bound to the Sheet. Receives submissions into the **Lookups** and **Actions** tabs.

## Hosting
Netlify serves this repository. Every commit to `main` goes live automatically. There is no build step: publish directory is the repository root.

## How the lookup works
The address goes to the U.S. Census Bureau geocoder, which returns the state legislative districts. The site matches those districts to `legislators.json`.

## Matching against L2 / the voter file
Download the Lookups tab as CSV. Match on last name + `matched_address` (Census-standardized), falling back to last name + ZIP + house number.
