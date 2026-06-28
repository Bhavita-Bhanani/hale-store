# HALE — Considered Objects for Everyday Life

A full front-end build for a premium e-commerce storefront. Static HTML, CSS and JavaScript, no build tools or frameworks required. Open it and it works.

## What's inside

- Homepage with hero, categories, featured products, brand story and newsletter signup
- Shop page with filters, sorting and pagination
- Product detail page with gallery, variant selection, accordion details and reviews
- Cart page and a slide-out cart drawer available from every page
- Four-step checkout flow: shipping, payment, review, confirmation
- Login, register, forgot password and OTP verification screens
- Account pages: profile settings, order history with a tracking timeline, wishlist
- About and contact pages

14 pages total, sharing one stylesheet and one script file.

## Project structure

hale/
├── index.html
├── shop.html
├── product.html
├── cart.html
├── checkout.html
├── login.html
├── register.html
├── forgot-password.html
├── otp-verification.html
├── about.html
├── contact.html
├── orders.html
├── profile.html
├── wishlist.html
└── assets/
    ├── css/
    │   └── style.css
    └── js/
        └── main.js

## Running it locally

No installation needed. Either:

1. Download the folder and open index.html directly in a browser, or
2. Serve it locally so relative paths and fonts behave exactly as they would in production:

cd hale
python3 -m http.server 8000

Then visit http://localhost:8000 in your browser.

## Uploading to GitHub

If you don't already have a repository:

cd hale
git init
git add .
git commit -m "Initial commit"

Create a new, empty repository on GitHub (no README, no .gitignore, no license — keep it empty so there's nothing to merge). Then connect it and push:

git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git
git push -u origin main

## Deploying

### Option 1: GitHub Pages (free, easiest)

1. Push the repository to GitHub as described above.
2. On GitHub, go to the repository's Settings tab.
3. In the left sidebar, click Pages.
4. Under "Build and deployment," set Source to Deploy from a branch.
5. Set Branch to main and folder to / (root), then click Save.
6. Wait a minute or two, then refresh the page. GitHub will show your live URL.

### Option 2: Netlify

1. Go to netlify.com and sign in with GitHub.
2. Click Add new site → Import an existing project.
3. Select your repository, leave build command empty, set publish directory to your site folder.
4. Click Deploy.

### Option 3: Vercel

1. Go to vercel.com and sign in with GitHub.
2. Click Add New → Project, import your repository.
3. Leave framework preset as "Other."
4. Click Deploy.

## Making changes

- Colors, fonts, spacing and component styles all live in assets/css/style.css as CSS variables near the top of the file.
- Shared behavior (mobile menu, cart drawer, toasts, quantity steppers, checkout steps) lives in assets/js/main.js.
- Product photography is pulled from Unsplash and used under their free license. Replace the src attributes with your own product photos when you're ready to launch with real inventory.

## Notes

This is a front-end prototype. There is no backend, database, payment processor or authentication behind any of the forms. Connecting it to a real backend is the next step before taking this live as an actual store.
