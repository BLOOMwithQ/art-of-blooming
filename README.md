# The Art of BLOOM-ing — free guide site

A two-page site for Netlify:

| Page | What it does |
|---|---|
| `/` (index.html) | Landing page: cover, what's inside, and the sign-up form |
| `/read/` | The full guide, laid out for phones and desktop, ending on the book |

Live at **https://bloom-freeguide.netlify.app**. Short links: `/guide` → the guide, `/book` → the Amazon listing.

```
index.html               landing page + sign-up
read/index.html          the guide
assets/css/bloom.css     all styles (colors and fonts at the top)
assets/js/signup.js      MailerLite connection (2 values to fill in)
assets/img/              photos, book cover, favicon
netlify.toml             Netlify settings (no build step)
```

---

## Before launch: 4 things to do

1. **MailerLite is connected** (group *Art of BLOOM-ing*, form *Art of BLOOM-ing (site)*). Open the form once in MailerLite (below) to finish it.
2. **Add the PDF.** Export the designed pages from the Claude canvas as a PDF, name it `the-art-of-blooming.pdf`, and put it in `assets/`. The "Keep a copy" link at the end of the guide appears by itself once the file is there.
3. **Check the privacy link.** The form links to `https://bloomwithquadia.com/privacy`. If that page doesn't exist yet, change the link in `index.html` or create the page.
4. **Confirm the book price** ($14.99) in `read/index.html`.

---

## Connecting MailerLite

### In MailerLite
1. **Subscribers → Groups:** create a group called `Art of BLOOM-ing`.
2. **Forms → Embedded forms → Create:** name it `Art of BLOOM-ing (site)` and assign it to that group. Email only, no other fields. The design doesn't matter, because the site uses its own form.
3. Turn **double opt-in off** for this form, so women aren't asked to confirm before getting the guide. Leave it on if you prefer; the guide still opens instantly either way.
4. Open the form's **Embed → HTML code** and find the form's `action` address:
   `https://assets.mailerlite.com/jsonp/1234567/forms/987654321098765432/subscribe`
   The first number is your **ACCOUNT_ID**; the long number after `/forms/` is your **FORM_ID**.

### In this folder
Open `assets/js/signup.js` and replace the two values at the top:

```js
var MAILERLITE = {
  ACCOUNT_ID: '1234567',
  FORM_ID: '987654321098765432'
};
```

### The welcome automation (in MailerLite)
**Automations → Create → Trigger: "When subscriber joins group" → Art of BLOOM-ing**

| When | Email |
|---|---|
| Immediately | Your guide is here: link to `/read/` plus the PDF |
| Day 2 | "Did you keep your ten minutes?" (celebrate the first Little BLOOM) |
| Day 4 | *You've Been Strong Enough, Long Enough*: link to `/book` |

### Test it
Sign up on the live site with your own email. You should land on the guide, appear in the group within a minute, and get the first email.

---

## Putting it on GitHub and Netlify

### GitHub
1. Create a new repository, for example `art-of-blooming`.
2. Upload everything in this folder (keep the folder structure), or from a terminal:
   ```bash
   git init
   git add .
   git commit -m "The Art of BLOOM-ing free guide site"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/art-of-blooming.git
   git push -u origin main
   ```

### Netlify
1. **Add new site → Import an existing project → GitHub →** pick `art-of-blooming`.
2. Build command: *leave empty*. Publish directory: `.` (netlify.toml already sets both.)
3. **Deploy.** Every push to `main` redeploys automatically.
4. **Domain:** under *Domain management*, add a subdomain such as `bloom.bloomwithquadia.com` or `guide.bloomwithquadia.com`, then add the DNS record Netlify shows you wherever your domain is managed.

### Instagram
Put the landing page address (or `/` on your subdomain) in your Carrd link-in-bio and on your Highlight's link sticker.
