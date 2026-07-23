# Cloudflare Pages Deployment

This project is a static site and can be deployed from the `site/` directory.

## Recommended Flow

1. Push this repository to GitHub.
2. In Cloudflare, open `Workers & Pages`.
3. Select `Create application`.
4. Select `Pages`.
5. Select `Import an existing Git repository`.
6. Choose this repository.
7. Use these build settings:

```text
Production branch: main
Framework preset: None
Build command: exit 0
Build output directory: site
Root directory: /
```

8. Deploy.
9. Open the generated `*.pages.dev` URL on desktop and phone.

## Updates

After the first setup, updates should be:

```sh
git add .
git commit -m "Describe the change"
git push
```

Cloudflare Pages will deploy the new version automatically after the push.

## Notes

- The site does not require a build step.
- `site/index.html` is the production entry point.
- `site/content.js` contains the bilingual viewer content.
- `site/_headers` contains basic browser security headers for production.
