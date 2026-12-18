# Carter Davis AATQB

A one-page CV for GitHub Pages. HTML keeps the profile and results available to readers and search engines. CSS handles layout and printing. A small JavaScript file connects the three contact controls and assigns trophies. The site has no build step, package manager, third-party requests or server-side code.

## Run locally

Extract the ZIP first. Open `index.html` in a browser, or run this command from the folder containing `index.html` to test over HTTP with Python 3.

```sh
python3 -m http.server 3000 --bind 127.0.0.1
```

Visit <http://127.0.0.1:3000/> and refresh after saving changes. On Windows you can use `py -m http.server 3000 --bind 127.0.0.1`. Press Ctrl+C in the terminal to stop the server.

## Before publishing

1. Edit the `contact` object at the top of `profile.js`. Keep the quotation marks.
2. Set `linkedin` to the full HTTPS address of your LinkedIn profile.
3. Put the public copy of your CV in `assets/`. For a file named `Carter-Davis-CV.pdf`, set `cv` to `"assets/Carter-Davis-CV.pdf"`. Match the filename exactly, including capitalisation. Keep it on the same site for the download attribute to work.
4. Set `email` to your plain email address. The script adds `mailto:` for you.
5. Save and reload. Test the profile link, PDF download and email action. A blank setting leaves the corresponding button in place and shows an availability message when pressed.

All published files and contact details will be public. Check the PDF for information you prefer to keep private.

## Update the profile

- In `index.html`, edit the profile header, qualifications and footer. Update the title, description and sharing text in the document head if your details change.
- In `index.html`, the Level 4 results are in the `#progress` section. The Level 3 results are in the `#aat-level-3` dialog, which opens when you select the Certificate in Bookkeeping row.
- In the relevant `class="assessments"` list, find the assessment abbreviation. To add a mark, replace the status inside the adjacent paragraph with a percentage. For example, change `<p>Awaiting result</p>` to `<p>85%</p>`. That example would display a silver trophy. Use `Pending` for a future assessment and `Awaiting result` after sitting it.
- The mark is entered only once. `profile.js` selects the icon, colour and screen-reader description. Each AAT results table has a collapsible trophy guide. Trophies are personal milestones.

| AAT milestone or status | Indicator |
| --- | --- |
| Distinction | Gold trophy |
| Merit | Silver trophy |
| Pass | Bronze trophy |
| Below pass | Neutral result icon |
| Awaiting result | Clock |
| Pending | Dashed circle |

The design uses six columns on desktop, three on tablets and two on phones. Colours, spacing, breakpoints and print rules live in `styles.css`. The SVG monogram doubles as the site icon. The social sharing image and fonts are local files in `assets/`. DM Sans and Newsreader are distributed under the SIL Open Font License. Keep the licence files in `assets/fonts/` when redistributing.

## Deploy with GitHub Pages

1. Create a public repository on GitHub. For a personal site at the root of your GitHub Pages domain, name the repository `USERNAME.github.io`, replacing `USERNAME` with your GitHub username. For a project site, choose another repository name.
2. Commit the **contents** of the extracted folder to the root of the `main` branch. Keep `index.html` at the top level, alongside `styles.css`, `profile.js`, `.nojekyll` and the entire `assets` directory. The README may stay in the repository. Do not upload the ZIP as the website.
3. Open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select **main** and **/(root)**, then save.
4. When GitHub finishes deploying, open **Visit site**. All local paths are relative so a project site at `https://USERNAME.github.io/REPOSITORY/` works too.
5. Update the sharing metadata below. Later commits to the publishing branch update the site automatically.

## Social previews and search

The site includes Open Graph and X card metadata and a 1200 × 630 sharing image at `assets/social.png`. Some platforms require absolute addresses. Once you know the public URL, replace the existing relative `og:image` tag and add the canonical and `og:url` tags in the head of `index.html`. Substitute the actual published address for `BASE_URL` without a trailing slash. Include the repository name for a project site.

```html
<link rel="canonical" href="BASE_URL/">
<meta property="og:url" content="BASE_URL/">
<meta property="og:image" content="BASE_URL/assets/social.png">
```

Replace the sharing image and its `og:image:alt` text if your name, designation, role or location changes. Check the public image URL directly before sharing the page.
