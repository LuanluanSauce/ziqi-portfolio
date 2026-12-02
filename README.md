# Ziqi Xu - Creative Technologist Portfolio

A lightweight, responsive, interactive portfolio built with plain HTML, CSS and JavaScript. It is designed for GitHub Pages and has no build step, paid API, or runtime dependency.

## Portrait source

The persistent left-hand portrait comes from `ascii_photo.txt` in the site root. `ascii_photo_data.js` contains the same text for direct `file://` previews, while HTTP previews can also fall back to the text file. Rendering crops 30 characters from the left of every row, then scales the remaining 235-column portrait to the left third. Project colours are sampled from each main visual and accumulated through large feathered ripples; each advancing front briefly displaces the ASCII glyph blocks before they settle. Entering Contact crossfades the fully coloured ASCII portrait into the correspondingly cropped `photo.jpg`.

## Preview locally

You can open `index.html` directly or preview the site through a local web server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish with GitHub Pages

1. Create a new public repository under `LuanluanSauce`, for example `ziqi-portfolio`.
2. Upload the contents of this folder to the repository root (including the `.github` directory and `.nojekyll`).
3. In the repository, open **Settings -> Pages**.
4. Under **Build and deployment**, choose **GitHub Actions** as the source.
5. Push to the `main` branch. The included workflow deploys the static site automatically.

For a repository named `ziqi-portfolio`, the expected address is:

`https://luanluansauce.github.io/ziqi-portfolio/`

If you use a different repository name, the URL path changes accordingly. A repository named `LuanluanSauce.github.io` would instead publish at the account root.

## Included features

- Responsive editorial / digital-art-lab layout.
- Project filters and inline project details.
- Phone-framed Instagram profile screenshot plus a small image lightbox gallery.
- Scroll reveals and a restrained pointer response on the hero artwork.
- Reduced-motion support and keyboard focus states.
- Downloadable 12-page portfolio PDF.
- GitHub Pages Actions workflow.

## Notes

- Visuals marked as conceptual are original portfolio diagrams, not screenshots or measured research output.
- AuraTarot is a collaborative project. The project detail panel distinguishes the contributions documented in the two merged pull requests.
- The Instagram screenshot is reproduced as supplied. It is not a live Instagram embed.
- The site does not expose the phone number from the source CV. Contact is via email, GitHub and Instagram.
- The PDF is included in `assets/` as a separate application attachment.
