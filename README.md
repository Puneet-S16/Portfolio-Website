# Puneet Singh — Personal Portfolio

Static personal portfolio built with semantic HTML, CSS, and vanilla JavaScript following `DESIGN.md`.

## Run Locally

```bash
# Option 1: Python built-in server
python3 -m http.server 8080
# Open http://localhost:8080

# Option 2: Node static server
npx serve .
```

## Optional Local `Brier` Font

`styles.css` includes a `@font-face` rule for `Brier` (`./assets/fonts/Brier-Bold.woff2`) with `Playfair Display` (700) as fallback. If you have a licensed copy of `Brier-Bold.woff2`, place it in `assets/fonts/Brier-Bold.woff2`.

## Free Deployment

- **GitHub Pages**: Push this folder to a repository, go to **Settings → Pages → Deploy from a branch (`main`, `/ (root)`)**.
- **Netlify Drop**: Drag and drop this folder onto [app.netlify.com/drop](https://app.netlify.com/drop).
- **Vercel**: Run `npx vercel` inside this folder or import the GitHub repository in Vercel.
