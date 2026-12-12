# Times Square Arcade Group — Website

React + TypeScript + Vite. Animations use GSAP and ScrollTrigger, and smooth scrolling uses Lenis.
The site builds to a static `dist/` folder. That folder includes a small PHP mailer, `api/enquiry.php`, for the enquiry forms.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
```

The dev server cannot run PHP. Submitting a form locally shows a success message, but nothing is sent; the browser console logs what would have been sent.

## Build for production

```bash
npm run build      # outputs dist/
npm run preview    # optional: preview the build at http://localhost:4173
```

## Deploy to BigRock (Linux shared hosting / cPanel)

1. Run `npm run build`.
2. Zip the **contents** of `dist/`: `index.html`, `.htaccess`, `assets/`, `media/`, `api/`, `robots.txt` and `sitemap.xml`.
   `.htaccess` is a hidden file, so make sure it is included in the zip.
3. In cPanel, open **File Manager → public_html**. Back up or remove the old WordPress files, upload the zip, then **Extract** it.
4. In cPanel, open **Email Accounts** and create `noreply@timessquarearcadegroup.com`. The mailer sends from this address.
   Mail from an address outside your domain is usually rejected or sent to spam.
5. In cPanel, open **SSL/TLS Status** and enable AutoSSL. Then uncomment the "Force HTTPS" lines at the top of `.htaccess`.
6. In cPanel, use **MultiPHP Manager** to make sure the domain uses PHP 7.4 or newer. PHP 8.x is recommended.
7. Test it: submit the form on the Contact page and check both inboxes.

### Where enquiries go

`public/api/enquiry.php`. The settings are at the top of the file:

| Setting | Default |
|---|---|
| `$RECIPIENTS` | `info@timessquarearcadegroup.com`, `sales@timessquarearcadegroup.com` |
| `$FROM_EMAIL` | `noreply@timessquarearcadegroup.com` (create this mailbox) |
| `$ALLOWED_ORIGINS` | your domain, with and without `www` |
| `$SEND_AUTOREPLY` | `true`: the visitor gets a thank-you email |
| `$LOG_LEADS` | `true`: every lead is also saved to `api/_leads/leads.csv` (blocked from the web; download it via File Manager) |

Spam protection: a hidden honeypot field, a minimum fill time, a per-IP rate limit (5 per 10 minutes) and an origin check.

If emails don't arrive, check the spam folder first. Then check that the `noreply@` mailbox exists. Leads are still saved in the CSV backup.

## Editing content

| What | File |
|---|---|
| Phone numbers, emails, address, WhatsApp number, stats, testimonials, FAQs | `src/data/company.ts` |
| Projects: names, facts, descriptions, amenities, plan labels | `src/data/projects.ts` |
| Project images, plans, brochures, RERA files | `scripts/optimize-media.py`, then re-run it |

### Images

The original WordPress uploads are kept in `media-source/uploads/`. This folder is **not deployed**.
`scripts/optimize-media.py` converts the images the site uses to WebP, in full and thumbnail sizes, under `public/media/`. It also writes `src/data/media.json`.

```bash
pip install pillow
python scripts/optimize-media.py
```

To add or replace an image, put the file in `media-source/uploads/` and list it in the script. Then run the script and `npm run build`.

## Animation reference

Animations are declared with `data-*` attributes. One hook (`useScrollAnimations` in `src/lib/motion.ts`) drives all of them:

| Attribute | Effect |
|---|---|
| `data-reveal="up\|fade\|left\|right\|scale"` | Fades or slides in on scroll |
| `data-stagger="0.1"` | Children animate in one after another |
| `data-split` / `<SplitText>` | Headline words rise from a mask |
| `<SplitText mode="scrub">` | Words brighten as you scroll |
| `data-parallax="10"` | Parallax drift |
| `data-clip` | Image wipes in from the bottom |
| `data-counter="1500"` | Number counts up |

Other effects:

- Splash intro, shown once per browser session
- Page-transition curtain
- Custom cursor on desktop
- Hero slider
- Pinned horizontal scroll for ongoing projects
- Expanding image band
- Magnetic buttons
- Mega menu with image preview
- Lightbox for galleries and floor plans

All of these respect the visitor's "reduce motion" setting.
