# Carter Davis AATQB

A one-page CV for GitHub Pages. HTML keeps the profile and results available to readers and search engines. CSS handles layout and printing. A small JavaScript file connects the three contact controls and displays the awards set in HTML. The site has no build step, package manager, third-party requests or server-side code.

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
- The Level 4 Diploma row links back to `#progress`. The End-Point Assessment and Level 3 rows open the `#aat-level-4-epa` and `#aat-level-3` dialogs respectively.
- Set the displayed mark and the award separately. Changing the percentage alone leaves the award unchanged.

### AAT assessments

In the relevant `class="assessments"` list, put the percentage in the assessment's `<p>` and set `data-award` on its `<li>`. Use `<li data-award="silver">` for a merit, for example. Omit the attribute for a result without a trophy. For an assessment without a mark, omit the award and use `Pending` or `Awaiting result` in the paragraph.

For a planned sitting, set `data-status="pending"` on the assessment and keep the visible date and the `<time datetime="YYYY-MM-DD">` value in sync. After sitting the assessment, remove `data-status` and replace the paragraph contents with `Awaiting result`.

To show a countdown in place of `Awaiting result`, keep that paragraph and add a `class="countdown"` block after it, as in the AMAC entry, and set `data-until` to the date and time in UTC. It shows whole days, rounded up so the day before reads `1 Day`, then changes to `Results Due` when the time passes. The paragraph is hidden on screen while the countdown runs, but still appears in print and without JavaScript. Once you have the mark, delete the countdown block and set the percentage and award.

### Applied Computing

In the `#applied-computing` dialog, add one row to the relevant year's `<tbody>` per module. Replace the bracketed text and set the award on the last cell.

```html
<tr>
  <th scope="row">[Module name]</th>
  <td>[Mark]</td>
  <td data-award="[award]"></td>
</tr>
```

Each year has its own expandable guide, all using the same `#degree-guide` template.

| `data-award` | Icon | AAT | Applied Computing |
| --- | --- | --- | --- |
| `medal` | Bronze medal | — | Third |
| `bronze` | Bronze trophy | Pass | 2:2 |
| `silver` | Silver trophy | Merit | 2:1 |
| `gold` | Gold trophy | Distinction | First |

### Layout and assets

The Level 4 Diploma grid uses five columns on desktop and three on tablets. On phones (up to 40rem wide), each assessment has its own row with the award or status icon on the left and the result on the right. Colours, spacing, breakpoints and print rules live in `styles.css`. The SVG monogram doubles as the site icon. The social sharing image and fonts are local files in `assets/`. DM Sans and Newsreader are distributed under the SIL Open Font License. Keep the licence files in `assets/fonts/` when redistributing.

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
