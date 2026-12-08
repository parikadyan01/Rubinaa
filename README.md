# Label Rubani — website

A finished, ready-to-publish website. You do **not** need to edit any code.
Your only jobs: **(1) upload this folder to GitHub, (2) switch on GitHub Pages, (3) add your photographs.**

---

## PART 1 — Publish the website

### 1. Download and extract
1. Download the ZIP file and save it somewhere easy (e.g. Desktop).
2. **Windows:** right‑click the ZIP → *Extract All* → *Extract*. **Mac:** double‑click the ZIP.
3. Open the new folder `label-rubani-website`. You should see `index.html`, and folders `pages`, `css`, `js`, `assets`. **Do not rename or move anything.**

### 2. Create your GitHub repository
1. Go to https://github.com and sign in (or *Sign up* — it is free).
2. Click the **+** at the top right → **New repository**.
3. Repository name: anything without spaces, e.g. `labelrubani`. Choose **Public**. Tick **Add a README file** (this lets you upload through the web page). Click **Create repository**.

### 3. Upload the website
1. In your new repository click **Add file → Upload files**.
2. Open the extracted `label-rubani-website` folder on your computer, press **Ctrl+A** (Mac: **Cmd+A**) to select **everything inside it**, and drag it all into the GitHub page. (Drag the *contents* — `index.html`, `pages`, `css`, `js`, `assets`, `README.md` — not the outer folder.)
3. Wait until every file has finished uploading. If GitHub says a folder is missing, repeat step 2 for that folder.
4. Scroll down, click **Commit changes**.
5. Check: the repository's front page must list `index.html` directly, next to the folders `assets`, `css`, `js`, `pages`. If instead you only see one folder `label-rubani-website`, the files went one level too deep — upload again, this time dragging the *contents*.

### 4. Switch on GitHub Pages
1. In the repository click **Settings** (top row).
2. In the left list click **Pages**.
3. Under *Build and deployment* → *Source* choose **Deploy from a branch**.
4. Under *Branch* choose **main** and the folder **/ (root)**, then click **Save**.

### 5. Open your website
1. Wait 1–3 minutes, then refresh the Pages settings page. A box appears: *"Your site is live at …"*.
2. The address looks like `https://YOURNAME.github.io/labelrubani/`. Click **Visit site**.
3. Opening the first time shows the opening animation once; use **Skip** to bypass it.

---

## PART 2 — Add your photographs

Photographs appear **automatically** in their places. Until you add one, its space stays blank.

### How to upload a photograph
1. In your repository open the right folder (for example `assets` → `images` → `collections` → `fusion`).
2. Click **Add file → Upload files**, drag your photograph in.
3. **Before uploading, rename the photo on your computer to the exact name from the table below** (lowercase, no spaces).
4. Click **Commit changes**. Wait 1–3 minutes, then open your website and refresh.

### Rules
- Exact names, all lowercase, no spaces: `fusion1.jpg`, not `Fusion 1.JPG`.
- Number from **1** upwards with **no gaps** (1, 2, 3 …). If `fusion3.jpg` is missing, `fusion4.jpg` will not show.
- `.jpg` is the standard. `.jpeg`, `.png` and `.webp` also work.
- Suggested size: about 1600 pixels on the longest side, under about 400 KB each (free tool: squoosh.app) so the site loads fast on phones.
- Portrait (upright) photographs suit the Collection, Testimonials and founder spaces best; landscape suits the Hero and Founders banner.

### Every photograph: folder, filename, and where it appears

| Folder (inside `assets/images/`) | File names | Appears on |
|---|---|---|
| `hero/` | `hero1.jpg` (optional `hero2.jpg` … `hero5.jpg`; two or more fade one into the next) | Homepage — large photo beside the opening headline |
| `about/` | `about1.jpg` | About Us — photo beside the introduction |
| `about/` | `story1.jpg`, `story2.jpg`, `story3.jpg` | About Us — Our Story photo strip |
| `founders/` | `founder1.jpg` | About Us — first founder portrait |
| `founders/` | `founder2.jpg` | About Us — second founder portrait |
| `founders/` | `founders-banner.jpg` | Homepage — wide photo behind "Woman Owned & Operated" |
| `collections/suits-stitched/` | `suit-stitched1.jpg`, `suit-stitched2.jpg` … | Collection — Suits › Stitched (also the homepage Suits tile) |
| `collections/fusion/` | `fusion1.jpg` … | Collection — Fusion (first photo = homepage tile) |
| `collections/co-ords/` | `co-ord1.jpg` … | Collection — Co-ords (first photo = homepage tile) |
| `collections/dresses/` | `dress1.jpg` … | Collection — Dresses (first photo = homepage tile) |
| `collections/drape-sarees/` | `saree1.jpg` … | Collection — Drape Sarees (first photo = homepage tile) |
| `collections/kaftans/` | `kaftan1.jpg` … | Collection — Kaftans |
| `collections/accessories/` | `accessory1.jpg` … | Collection — Accessories (Bags and Potlis) |
| `testimonials/` | `testimonial1.jpg` … | Testimonials — Happy Customers |
| `exhibitions/` | `exhibition1.jpg` … | Exhibitions — gallery |

Each category takes up to 24 photographs; Hero up to 5. The same list is inside every image folder in a small `_ADD-PHOTOS-HERE.txt` note — please leave those notes in place.

### Replace or remove a photograph later
- **Replace:** open the folder, click the file name → the **…** menu (top right) → **Delete file** → *Commit changes*. Then upload the new photo with the same file name. (Or just upload the new file with the identical name and GitHub will ask to replace it.)
- **Remove:** same, **Delete file** → *Commit changes*. If photos after it are numbered higher, rename them to close the gap.

### Check that a change is live
1. Wait 1–3 minutes after *Commit changes*. (Repository → **Actions** tab shows a "pages build and deployment" run; a green tick means it is live.)
2. Open your website and **hard‑refresh** so the browser forgets the old photo: Windows **Ctrl+F5**, Mac **Cmd+Shift+R**; on a phone, close the tab and open the link again.

---

## What each folder is (for reference — nothing to edit)
- `index.html` – the home page. `pages/` – About Us, Collection, Testimonials, Exhibitions, Contact Us, Shipping, Refund and Privacy policies.
- `css/`, `js/` – design and behaviour. `assets/fonts`, `assets/icons`, `assets/images/logo` – fonts, favicon and logo (already included).
- Phone numbers, WhatsApp, Instagram, address and the menu are defined once at the top of `js/main.js`. Page wording is written in the HTML files.

## Good to know
- The site works from the repository address (`…github.io/labelrubani/`) because every link inside it is relative.
- Browsers may show grey "404" notes in their developer console for photographs not uploaded yet. Visitors never see these, and they stop as photographs are added.
- Fonts: Italiana, Jost and Tiro Devanagari Hindi (SIL Open Font License), included in `assets/fonts`.
