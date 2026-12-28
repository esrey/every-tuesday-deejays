# EVERY TUESDAY DEEJAY COLLECTIVE

Three-page static GitHub-compatible website. Designed for mobile and desktop using the original purple/chrome branding.

## Pages

- `index.html` — landing page, DJ roster, links to bookings and music
- `booking.html` — original booking inquiry form, with shared navigation
- `mixes.html` — embedded SoundCloud listening page
- `styles.css`, `collective.css` — shared visual design
- `script.js` — booking form handling and DJ selection
- `soundcloud-config.js`, `mixes.js` — listening page configuration and rendering

## Updating the existing Windows project

1. Download the new ZIP and extract it in Downloads. The ZIP contains a folder named `every-tuesday-complete`, with website files inside `website`.
2. Open CMD and navigate to the existing repo:

```cmd
cd /d "C:\Users\dasik\projekts\every-tuesday-deejays"
git status
```

If there are uncommitted changes, review and commit your existing changes first. Keep the original form configuration by checking its current endpoint:

```cmd
findstr /i "formspree.io/f/" index.html
```

Keep a note of the existing endpoint if already configured. The new booking form starts with the original placeholder rather than inventing a Formspree account.

3. Copy the new site files from the extracted folder into the repo (adjust the Downloads path if your browser extracted the archive into another folder):

```cmd
xcopy "%USERPROFILE%\Downloads\every-tuesday-complete\website\*" "C:\Users\dasik\projekts\every-tuesday-deejays\" /E /H /I /Y
```

This replaces the old homepage with the landing page, creates the two subpages, and updates the scripts/styles. It does not remove other files or change your Git remote. Do not copy the ZIP itself into the repo.

4. If you previously configured Formspree, restore your real endpoint in **booking.html** (not index.html). See the next section.
5. Preview all pages:

```cmd
start "" index.html
```

6. Once you have reviewed the changes (including any configured player links), publish using:

```cmd
git status
git add index.html booking.html mixes.html styles.css collective.css script.js mixes.js soundcloud-config.js README.md .nojekyll
git commit -m "Launch Every Tuesday Deejay Collective landing page"
git push
```

If the first push has no upstream, run `git push -u origin main`.

Your repo remote should be `https://github.com/esrey/every-tuesday-deejays.git`. If it has successfully published through Pages, the URLs will typically be:

- Home: https://esrey.github.io/every-tuesday-deejays/
- Booking: https://esrey.github.io/every-tuesday-deejays/booking.html
- Listen: https://esrey.github.io/every-tuesday-deejays/mixes.html

If you use Pages, GitHub's terms restrict sites primarily facilitating commercial transactions or running an online business. Review the terms for paid DJ inquiries; the same static source can be used on commercial-friendly hosting instead.

## Booking form setup

In Formspree, create or reuse your existing form and copy its endpoint. Open `booking.html` and replace `YOUR_FORM_ID` in this line with the exact form ID:

```html
<form id="booking-form" action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
```

If moving your existing form, do not create a duplicate endpoint. If no valid ID is present, the form stays in preview mode and never sends the entered details. Test on the published site with your own fictitious example information and verify the submission arrives at your intended booking email. The code handles success and error responses; nothing in it confirms a booking or collects payment.

## SoundCloud embeds

The music page features the supplied profile https://soundcloud.com/sikroyesrey-everytuesday using SoundCloud’s official profile widget and a direct profile link. Individual roster sections appear only once mix links are added.

For each public track or playlist, open it on SoundCloud, select Share, then Embed, and make sure the artist has enabled embedding. Copy the public song/mix/playlist URL and add it to `soundcloud-config.js`, or copy the exact iframe `src` value from the official embed code into an `embedUrl` field. The page uses official SoundCloud players and does not download or store audio. Autoplay is off.

Example syntax (not a live track):

```js
{ id: "sikroy", name: "SIKROY", mixes: [
  { title: "My live set", url: "PASTE_PUBLIC_TRACK_OR_PLAYLIST_LINK_HERE" }
] }
```

For the most reliable playback, use an official iframe source from the Share > Embed tab:

```js
{ title: "My live set",
  url: "PASTE_PUBLIC_TRACK_OR_PLAYLIST_LINK_HERE",
  embedUrl: "PASTE_OFFICIAL_IFRAME_SRC_HERE" }
```

Add additional mix objects separated by commas. Track and playlist URLs work here. For public profiles, use the profile URL and add `profile: true` so the page can resolve the official profile widget through SoundCloud oEmbed. Short share links may need to be expanded to their official track permalink or official iframe source. Only embed tracks or mixes you have authorization to share. Check the rendered page and playability after publishing; availability and playback are controlled by SoundCloud.

SoundCloud help: https://help.soundcloud.com/hc/en-us/articles/115003453587-Embedding-a-track-or-playlist

## Review before publishing

- Test navigation between all three pages on mobile and desktop.
- Test roster links on the homepage; clicking Book preselects the corresponding DJ.
- Test first available versus specific DJ selection; selecting one clears the other.
- Configure Formspree and test real delivery.
- Test the collective profile embed on your published website and add individual artists when ready.
- Review your booking/privacy terms and avoid storing client submissions in public GitHub repositories.
