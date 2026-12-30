# Publishing Android release information on the website

After the Android release is published, update the current release pointer in `src/data/release.json`:

```bash
npm run build
```

Set `currentTag` to the exact published tag. Set `playStatus` to `submitted-alpha` only after independently verifying the Google Play submission; otherwise leave it as `unverified`. The build fetches published release tags and their changelogs from the public Android repository and generates temporary data for Astro. Release-note text is not committed to the website repository. Releases without a changelog for a locale are omitted from that locale's history.

Review the pointer diff and generated pages locally. The build does not publish the site. Commit and push the reviewed website changes using the normal `main` publication path when ready. If the selected release is wrong, correct or revert `src/data/release.json` and publish again. Never edit or move a published Android tag.
