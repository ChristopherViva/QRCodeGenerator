# QR Code Generator

A simple client-side QR code generator. Enter a URL and download a PNG image of the QR code — everything runs in your browser (no server required).

## Files

- `index.html` — main page
- `styles.css` — basic styles
- `script.js` — QR generation and download logic

## Run locally

Open `index.html` in your browser. No build tools are required.

## Publish to GitHub (static site / GitHub Pages)

1. Create a new GitHub repository (for example `qr-code-generator`).
2. From your project folder, run these commands (replace `<your-repo-url>`):

```bash
cd "c:/christopher-special-codes/qr-code-generator"
git init
git add .
git commit -m "Initial commit: QR code generator"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```

3. On GitHub, go to the repository Settings → Pages and select the `main` branch and `/ (root)` folder as the source, then Save. Your site will be published at `https://<your-username>.github.io/<repo-name>/`.

## Notes

- The app uses `qrcodejs` from a CDN to generate the image in-browser.
- If you want me to push the repo and set up GitHub Pages for you, I can run the `git` commands here — but I'll need your permission and a way to authenticate (or you can run the commands locally).
