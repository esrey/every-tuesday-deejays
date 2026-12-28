# EVERY TUESDAY DEEJAYS — Booking Inquiry

A static, responsive DJ collective booking inquiry page. It uses HTML, CSS, and JavaScript with a configurable Formspree endpoint. No server or package installation is required to use its files.

## Files

- `index.html` — complete booking form, roster, and page content
- `styles.css` — black, chrome and electric-purple styling
- `script.js` — mutually exclusive DJ preferences, form validation and asynchronous submission
- `.nojekyll` — serves the static files directly on GitHub Pages
- `README.md` — this setup guide

## 1. Preview on Windows

Extract the ZIP to a folder such as `C:\Users\YOUR_NAME\Downloads\every-tuesday-deejays`. Open the extracted folder in File Explorer and double-click `index.html`. The site is in preview mode until an endpoint is configured. Alternatively, if Python is installed, open PowerShell in the extracted folder and run:

```powershell
python -m http.server 8000
```

Open http://localhost:8000 and press Ctrl+C in the terminal when finished.

## 2. Configure Formspree

1. Go to https://formspree.io/ and create an account using your intended booking email. Verify your email address.
2. In the dashboard, create a new form named **Every Tuesday Deejays — Booking Inquiry**.
3. Open the form's Integration section and copy the unique endpoint provided, e.g. `https://formspree.io/f/abcdwxyz` (example only).
4. Open `index.html` in VS Code or Notepad. Find:

   ```html
   <form id="booking-form" action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
   ```

   Replace only `YOUR_FORM_ID` with the actual ID. Save. No change is required in `script.js`.
5. In Formspree, configure/verify the intended notification recipients. Check your plan's submission limits, spam protection and available privacy/data handling settings.
6. After deploying the site, send a test inquiry using fictitious event information and your own email/phone test details. Verify that the submission appears in the Formspree dashboard and arrives at your booking email address. Test the reply-to address as well.

The endpoint is a public form identifier, not an API secret. Never add passwords, personal credentials or actual client submissions to the repository. Formspree receives submitted client details; review its privacy terms and publish your own appropriate privacy notice, retention practices, and booking terms before collecting real inquiries.

The code deliberately refuses to send a preview submission without a real endpoint. Once configured, it reports success only after Formspree acknowledges the submission. If delivery fails or cannot be confirmed, the answers are retained on-screen.

Formspree setup reference: https://help.formspree.io/articles/building-your-form/building-an-html-form

## 3. Publish a new GitHub Pages project (Windows PowerShell)

GitHub Pages is intended for personal and organizational project showcases and is not permitted as free hosting for an online business or a site primarily facilitating commercial transactions. This template is an inquiry-only form with no checkout, payment, or confirmed reservation. Review the terms before deploying for paid DJ services; when commercial lead generation is the site's main purpose, use a commercial-friendly static host with the same GitHub repository instead. You can still store the code in GitHub.

- Terms: https://docs.github.com/en/site-policy/github-terms/github-terms-for-additional-products-and-features
- Pages publishing guide: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

If Pages is suitable for your use:

1. Install Git for Windows (https://git-scm.com/download/win) if it is not already installed.
2. Sign into GitHub. Create an **empty public** repository called `every-tuesday-deejays` (do not initialize with a README, license or .gitignore). No client submission data should be committed.
3. Open PowerShell in the folder containing the extracted `index.html`. Run the following; replace the example username with your GitHub username.

```powershell
git init -b main
git add index.html styles.css script.js README.md .nojekyll
git commit -m "Launch Every Tuesday Deejays booking inquiry"
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/every-tuesday-deejays.git
git push -u origin main
```

If Git requests your commit identity, set it locally with your own details and rerun the commit:

```powershell
git config user.name "YOUR NAME"
git config user.email "YOUR GITHUB EMAIL"
```

Authenticate using the Git for Windows credential prompt if prompted. If the push fails because the repository is not empty, stop rather than using force-push.

4. In GitHub, open the repository's **Settings → Pages**. Under Build and deployment, choose **Deploy from a branch**, select **main** and **/(root)**, then Save.
5. Check the deployment in the repository's Actions tab. When successful, the Pages settings show the actual public URL, typically:

   `https://YOUR_GITHUB_USERNAME.github.io/every-tuesday-deejays/`

6. Open the URL on your phone and computer, and run a Formspree test.

## 4. Add it to your existing GitHub Pages website instead

Use this route if your existing repository already publishes a site from a branch root. Do not overwrite the main homepage.

From PowerShell, change into your existing repository's local checkout. Confirm the checked-out branch, inspect status, and pull the latest changes:

```powershell
git status
git branch --show-current
git pull --ff-only
```

Proceed only if there are no unexpected changes and the current branch is your intended publishing branch. If Pages publishes `/docs`, use `docs\booking` for the destination instead of `booking`.

```powershell
$source = "$HOME\Downloads\every-tuesday-deejays"
if (Test-Path .\booking) { throw "Booking folder already exists. Choose a different folder or review its files first." }
New-Item -ItemType Directory -Path .\booking
Copy-Item "$source\index.html", "$source\styles.css", "$source\script.js" -Destination .\booking
git add booking
git commit -m "Add Every Tuesday Deejays booking inquiry page"
git push
```

Change `$source` to your actual extracted folder. Add a booking link to your existing homepage if desired:

```html
<a href="./booking/">Book a DJ</a>
```

The booking page will typically be available at your existing Pages URL followed by `booking/` once the deployment completes.

## 5. Customize

- Roster: edit the DJ checkboxes in `index.html`. New specific-DJ checkboxes must have the same `name="Preferred DJs"` and the `data-dj` attribute.
- Branding: adjust CSS custom properties at the top of `styles.css`, and replace the CSS artwork with your own logo/photos if desired.
- Fields: keep meaningful `name` attributes so all data appears in Formspree. Repeated checkbox groups are combined for readable email delivery by `script.js`.
- Setup: the site includes no payment collection, price commitments, or automatic booking confirmations.
- To update a published site, edit the files, run `git status`, stage only intended files, commit and push.

## Test checklist

- Check all required fields and try an invalid email or past date.
- Select multiple specific DJs; select First available and confirm those selections clear. Select a specific DJ and confirm First available clears.
- Select Other DJ and verify a DJ name is required while selected.
- Check the layout at desktop and phone widths.
- Verify successful submissions and error messages using your actual endpoint.
- Never treat a successful inquiry as a confirmed booking.
