# The Prospect Hunter — OpenStreetMap Prospecting Prototype

This is an original, independent mobile-friendly prospecting web application (not associated with ClientFox). It uses OpenStreetMap public business records to help identify, research, and organize possible client leads.

## Try it

1. Upload all files in this folder to an HTTPS static host such as GitHub Pages, keeping the files together. No build step is required.
2. Open the deployed `index.html` in a browser on Android, iPhone, Linux, Windows, or macOS.
3. Search a city and country, choose a business type and a radius, then review the business listings and map.
4. Save and categorize potential leads in **My pipeline**. Data is stored in that browser's localStorage.
5. Use **Export CSV** for a spreadsheet or **Backup JSON** to retain a copy of your notes. JSON import is not implemented yet.
6. On Android Chrome, use the browser's **Install app** or **Add to Home screen** menu. Installation availability depends on the browser and HTTPS hosting.

For the updated **v4 industries and contacts**: replace `index.html` **and** `sw.js` on GitHub, then commit both together. If you already uploaded the icons and manifest, leave them as they are. Refresh the website once the commit is deployed. The service worker still uses network-first navigation so future HTML changes should load more reliably.

The PWA manifest is named **`manifest.json`**, and `index.html` and `sw.js` reference this name. Upload `manifest.json`, `sw.js`, both icons, and `index.html` together.

## What it actually does

- City lookup: Photon public demo geocoder, **only when you submit a search**.
- Business search: Overpass API, on-demand searches of OpenStreetMap nodes/ways/relations in the selected radius. Tries the current Private.coffee global endpoint, with a region-specific public fallback when available. XML/HTML error pages and Overpass `remark` errors are handled explicitly, instead of being interpreted as JSON.
- Map: Leaflet + OpenStreetMap standard map tiles.
- Research-ready heuristic (0–100): website recorded in OSM (+45; otherwise +12), phone (+18), email (+15), social profile (+8), postal address (+9), baseline (+5). This **does not measure site quality or predict conversion**.
- Website status signals refer to data recorded in OpenStreetMap, not the full internet.
- Custom lead classifications: To review, Rebuild, In-between, Courtesy, Exclude.
- Sales tracking: Not contacted, Contacted, Follow up, Won, Lost; next follow-up date; private notes.
- External shortcuts: Website, Google Search, Google PageSpeed Insights, telephone.
- Download CSV and JSON locally. No account, no cloud sync, no auto outreach.

## Important limitations

- The public Photon, Overpass and OpenStreetMap tile servers are community-operated resources intended for reasonable/light testing. They can rate-limit, timeout, or become unavailable. **Before launching to many users or using the app commercially at scale**, implement a server-backed search cache, reliable paid/self-hosted providers, and a responsible usage policy. Public Overpass instances are not a scalable business backend.
- A business absent from OSM is not proof it does not exist. A website absent from an OSM record is not proof the business lacks a website. Verify each prospect independently.
- Browser-local saved leads do not automatically sync across devices. Export a backup before clearing browser data or changing devices.
- Base map and live search require an internet connection. The app shell is cached when served by HTTPS, but external Leaflet JavaScript and map tiles are not cached by this service worker.
- Respect OpenStreetMap's ODbL licence and attribution requirements, local outreach/privacy laws, and the API operators' terms. Do not scrape businesses in bulk or use automated mass messaging.
- Do not copy ClientFox branding, screens or proprietary code; this implementation is an independent design with similar generic product features.

## Next iteration ideas

- Remote Postgres/Supabase sync, user accounts, and backup restore.
- Site-quality automated audits via a backend: HTTP availability, valid HTTPS, performance, responsive design, accessibility; prospect classification after verification.
- User-added custom OSM POI category rules, business deduplication, and territory heatmaps.
- Personalized outreach drafts that cite real observations; a follow-up calendar and business pricing fields.
- Self-hosted/contracted geocoder + Overpass data provider to serve production traffic responsibly.

OpenStreetMap licence/attribution: https://www.openstreetmap.org/copyright
Photon: https://github.com/komoot/photon
Overpass: https://wiki.openstreetmap.org/wiki/Overpass_API
Leaflet: https://leafletjs.com/

## Version 4 additions

- 314 named business-type choices plus 17 sector-wide searches and an all-business search. Start typing in the **Quickly find a business type** field to narrow the dropdown. Select a broad sector or an individual type; tags follow OpenStreetMap conventions and are not exhaustive across every country. Some user-facing specialties share OSM tags and will return overlapping results.
- **Potential connections** can be filtered by phone, email, social profile, WhatsApp, address, hours, or online booking. Filters combine with AND; website filters still work independently.
- New contact actions on a prospect card when recorded: direct phone, email, Instagram/Facebook/LinkedIn/TikTok/YouTube/X/Pinterest/Bluesky, WhatsApp, booking page, map directions, OpenStreetMap source, and website audit. Buttons only appear when an appropriate contact detail exists.
- CSV now exports the additional contact fields; existing locally saved leads and workflow remain in place.
- Broad searches return at most 450 OSM records, and public servers can still limit heavy searches; select a specific type or a smaller radius when results reach the cap. Presence of an OSM tag is not proof the business is active or contact info is current.

## Version 5 — Website research and OpenStreetMap contributions

Replace `index.html` and `sw.js` together, then wait for GitHub Pages to deploy. The footer shows V5.0. A new version notice can ask you to reload once a later service worker takes control. The cache uses fresh network navigation and retains an offline shell; local lead data is untouched.

- On a prospect card, choose **Website found? Add to OSM** (or **Check / update OSM** if a website is listed).
- Paste the business's official website, verify that it belongs to that specific business/location, and choose **Save found website**. This saves only in your browser, separately from the OSM data. Your existing saved pipeline is preserved; new searches retain manually found URLs on this device. The JSON backup includes these discoveries, and saved-lead CSV exports include `foundWebsite`.
- Copy the URL and open the official OpenStreetMap editor through the exact node, way or relation ID. Sign in to OSM, check the object and current tags, and paste the URL into its Website field (or the `website` tag), then review and publish the edit yourself. Prefer your own verification using the business's own public website; do not import contact details from incompatible map directories. If editing on mobile is difficult, use desktop iD or another suitable OSM editor.
- **Check published website** performs a read-only GET for the current exact OSM element; if the request succeeds, it updates the displayed OSM website field to the value actually returned. Overpass search may lag behind new edits. The local URL is never treated as an OSM update unless OSM itself lists it.
- Filter by **No known website** to exclude records with a locally found URL as well as records that have a website in OSM; **Found manually** shows local discoveries. Neither label confirms the real-world absence of a website.
- No OAuth credentials, write API access or automated publication. OSM account and manual confirmation are handled on openstreetmap.org. Each edit is reviewed individually. For a future direct writing integration, OAuth 2.0, explicit individual confirmation, current-element version conflict handling and OSM community editing requirements would be needed.
