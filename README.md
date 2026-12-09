# BELLEFOOD: proof-of-concept website

Static site (HTML, CSS, JS, Bootstrap 5.3). No build step.

## Deploy to Netlify
- Drag the whole folder (or the zip) onto https://app.netlify.com/drop, or connect a repo.
- Publish directory: the folder root. `netlify.toml` is included.

## Edit the business details
`js/config.js` holds the WhatsApp number, phone, Instagram, delivery fee and the whole menu (names, prices, descriptions, images).
Also search the pages for `2348000000000` (static WhatsApp links on page content) and replace with the real number.

## Food photos
Photos are the remote URLs from the supplied design export. They may expire, so download them and put the files in
`assets/img/food/`, then update the paths in `js/config.js` (BELLEFOOD_IMAGES). If an image fails, a branded placeholder shows.

## Sample content to confirm with the client
Testimonials, the About story copy, FAQ answers, delivery areas, the ₦2,500 delivery fee, opening hours and the phone number are sample text.

## Notes
- Bootstrap, Bootstrap Icons and fonts are self-hosted in /vendor and /fonts, so the demo works offline.
- Orders hand off to WhatsApp (no payments). The contact form is front-end only; Netlify Forms can be added later.
- 3D scroll effects respect the visitor's "reduce motion" setting.
