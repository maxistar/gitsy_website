# Publishing Android release information on the website

After the Android release is published, import its localized notes from the public immutable tag:

```bash
npm run release:import -- v0.2.9 --play-status submitted-alpha
```

Use the exact published tag. The importer reads the app version and EN/RU/DE changelogs from that tag, checks that a matching public GitHub Release exists, and updates `src/data/release.json`. Omit `--play-status` when Google Play submission has not been independently verified; the site will show that Play status is unverified.

Review the data diff and generated pages locally. Importing does not publish the site. Commit and push the reviewed website changes using the normal `main` publication path when ready. If the import is wrong, correct or revert `src/data/release.json` before pushing; after publication, revert the website commit and push again. Never edit or move a published Android tag.
