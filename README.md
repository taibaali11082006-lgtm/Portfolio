# Taiba Ali - Portfolio

Single page portfolio built with React + Vite. Sections: Home, About, Skills, Projects, Contact, Footer.

## 1. Change your details

Open `src/data/portfolio.js` and edit:

- `github` and `linkedin` links (navbar, contact section and footer)
- `email`, `phone`, `location`
- `about`, `skills` and `projects`
  (add `tech: ['HTML', 'CSS']` for technology tags, `link:` for a live demo and `code:` for a GitHub link)

**Your picture:** copy it into the `public` folder (for example `public/profile.jpg`) and change
`` photo: `${BASE}profile.svg` `` to `` photo: `${BASE}profile.jpg` ``.
It is used in the navbar circle, the Home section and the About section.

Colors can be changed at the top of `src/index.css` (`--accent`, `--accent2`).

## 2. Run on your computer

```bash
npm install
npm run dev        # http://localhost:5173
```

## 3. Put it live on GitHub Pages

1. Create a new **public** repository on GitHub (any name, for example `portfolio`).
2. Open a terminal **inside this folder** (the one that contains `package.json`) and run:
   ```bash
   git init
   git add .
   git commit -m "Portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repository-name>.git
   git push -u origin main
   ```
   `package.json`, `vite.config.js`, `src` and `.github` must be at the top level of the repository
   (not inside another folder), otherwise the workflow does not run.
3. On GitHub: **Settings -> Pages -> Build and deployment -> Source: GitHub Actions**.
4. Open the **Actions** tab. When "Deploy to GitHub Pages" is green, your site is live at
   `https://<your-username>.github.io/<repository-name>/`.

The workflow passes the repository name to the build automatically, so any repository name works.

## If Windows blocks Rollup / esbuild

If you see "An Application Control policy has blocked this file", this project already avoids it:
`package.json` uses the WebAssembly versions of Rollup and esbuild (`overrides`), so no blocked
`.node` / `.exe` files are installed.

## Notes

- The contact form opens the visitor's email app with the message filled in (GitHub Pages has no server).
  For a form that sends email directly you can connect a service such as Formspree or EmailJS.
- Animations respect the "reduce motion" setting of the visitor's device.
