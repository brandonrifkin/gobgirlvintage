# Gob Girl Vintage — gobgirlvintage.com

A static marketing site: plain HTML, CSS and JavaScript with no build step. It's hosted for free on Cloudflare Pages from this GitHub repository.

## Updating the site

**Everything you'd normally change is in `content.js`.**

- **Shop links:** set `depop`, `poshmark` and (optionally) `instagram` in `GGV_LINKS`.
- **Featured Finds:** add, remove or reorder the `{ ... }` blocks in `GGV_FINDS`.
  1. Upload the item photo to `images/finds/`. JPGs about 1200px wide work well.
  2. Copy an existing block and fill in `title`, `price`, `platform` (`"depop"` or `"poshmark"`), `url` (the listing link) and `image` (e.g. `"images/finds/floral-dress.jpg"`).
  3. Commit. The live site updates in about a minute.
- **About photo:** upload `images/about.jpg`, then in `index.html` replace the bow placeholder inside `.polaroid-img` with
  `<img src="images/about.jpg" alt="Katie of Gob Girl Vintage">`.

You can do all of this in GitHub's website: open a file, click the pencil icon to edit, then click **Commit changes**. Use **Add file → Upload files** for photos.

## One-time setup (free hosting + custom domain)

1. **GitHub:** create a free account and a new repository (e.g. `gobgirlvintage`). Upload all of these files to the top level of the repo.
2. **Cloudflare:** create a free account. Go to **Workers & Pages → Create → Pages → Connect to Git**, choose the repo, set the framework preset to **None**, leave the build command empty, set the output directory to `/`, then click **Deploy**. You'll get a `*.pages.dev` address to check the site.
3. **Domain:** in Cloudflare, **Add a domain** → `gobgirlvintage.com` → Free plan. Cloudflare shows you two nameservers.
4. **Porkbun:** Domain Management → gobgirlvintage.com → **Authoritative Nameservers** → replace Porkbun's nameservers with the two from Cloudflare. Also turn off Porkbun's URL forwarding or parking for the domain if it's on.
5. **Back in Cloudflare Pages:** your project → **Custom domains** → add `gobgirlvintage.com` and `www.gobgirlvintage.com`. HTTPS is set up automatically.

The nameserver change can take anywhere from a few minutes to a few hours to take effect.

## Files

| File | What it is |
|---|---|
| `index.html` | Page structure |
| `styles.css` | All styling (colors are defined at the top) |
| `script.js` | Builds the gallery and the filter buttons |
| `content.js` | Links + Featured Finds — **edit this one** |
| `images/` | Logos, bow icon, item photos |
