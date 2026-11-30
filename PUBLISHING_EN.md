# Publishing PuntoPunto on GitHub Pages

[Italiano](PUBBLICAZIONE_GITHUB.md)

## Public routes

The [English landing](https://sandbox1115.github.io/PuntoPunto/en/) and [Italian landing](https://sandbox1115.github.io/PuntoPunto/it/) provide static copy at separate canonical URLs. The root opens in English on a first visit. Both landing pages lead to the [editor](https://sandbox1115.github.io/PuntoPunto/editor.html). The [sitemap](https://sandbox1115.github.io/PuntoPunto/sitemap.xml) lists the two language URLs and can be submitted to Google Search Console after publication.

## Build and release

1. Update the bilingual copy and all three landing HTML files. Include new public assets in `qa/runtime-files.json`. Keep release notes and user guides in their respective languages.
2. From the repository root, run the commands below. The Python and Node suites cover the editor and landing. The build verifies the web and offline packages and produces both ZIP files.
3. The workflow `.github/workflows/quality-pages.yml` runs QA before deploying `dist/github-pages`. The source tree also contains the same public paths for a branch-based Pages configuration. The offline edition opens its editor at `index.html`.
4. After deployment, check the live English and Italian pages, editor, images, samples, legal links and sitemap. Confirm the canonical and language links. Search Console can report subsequent indexing and impressions.

```sh
python3 qa/quality.py manifest --root .
python3 qa/quality.py verify --root . --mode web
python3 -m unittest discover -s qa/tests -v
node --test qa/tests/*.test.cjs
python3 qa/build.py --source . --output dist
```

For a rollback, revert the release in a new commit and verify the resulting Pages deployment. Preserve the origin and independent project backups. See [release checks](RELEASE_CHECKS.md) and [security notes](SECURITY_NOTES.md).
