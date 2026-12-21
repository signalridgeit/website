# Publishing resources

Copy a Markdown file in `src/content/blog/` to a new lowercase, hyphenated filename. The filename becomes the public URL under `/blog/`. Keep it stable after publication.

Use the existing front matter fields. Set the publication date as YYYY-MM-DD. Use a licensed image and describe it in the alt field. Record new photo credits in `docs/PHOTO-CREDITS.md`.

Set `draft: true` to exclude a post from generated pages and listings. This does not hide files in the public GitHub repository. Dates control sorting only. Remove the draft flag when ready to publish. The Resources hub shows the three newest posts and the blog lists all published posts.

Edit printable checklist groups in `src/config/checklists.ts`. Use a unique slug. Check print preview after changing the length.

Run `npm run build` and `node --test tests/resources.test.js` before pushing. Cloudflare deploys from main.
