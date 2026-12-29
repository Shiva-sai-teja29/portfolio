# Portfolio

## Run
    npm install
    cp .env.example .env    # add your key from web3forms.com
    npm run dev

## Deploy
Build command `npm run build`, output folder `dist` (Render Static Site, Vercel, Netlify).
Set VITE_WEB3FORMS_KEY in the host's environment settings. For GitHub Pages, publish `dist` with an Action.

## Structure
    index.html, vite.config.js, tailwind.config.js, postcss.config.js
    public/resume.pdf
    public/profile.jpg           your photo (path set by profile.photo)
    src/main.jsx, App.jsx, index.css
    src/data/resumeData.js      all personal text
    src/components/             Navbar, Hero, Projects, Experience, Skills, Contact, ui

## Why
- Data is separate from components, so text edits cannot break layout.
- `base: './'` makes asset paths work under a subfolder.
- Native <dialog> gives focus handling and Escape to close.

## Troubleshooting
- Form says it is not set up: the key is missing. Restart dev or rebuild after adding it.
- Old resume downloads: replace public/resume.pdf and redeploy.
