# Mirror Studio V12 — GitHub Pages

Static website based on V11 Unified Wiki. The design, GIF relic icons, interactive constellation cards, Russian/English docs and shared navigation are unchanged.

## Publish
1. Upload the contents of this directory (not the enclosing directory or ZIP) to the root of `neocodder-mine/mirror-studio`, branch `main`.
2. Ensure `.github/workflows/pages.yml` exists. If browser upload skips hidden directories, create the file using GitHub's Add file / Create new file and paste the supplied YAML.
3. Open Settings → Pages → Build and deployment → Source → GitHub Actions.
4. Open Actions → Publish Mirror Studio → Run workflow → main. After successful deployment, the expected address is https://neocodder-mine.github.io/mirror-studio/.
5. Optional: Settings → Secrets and variables → Actions → New repository secret, name `CURSEFORGE_API_KEY`. Never put an API key in public files. Run the workflow again.

Every push to main and the hourly schedule (minute 17 UTC, subject to GitHub scheduling delays) deploy the static site. The CurseForge script refreshes the snapshot in the deployed artifact when a key is supplied. Without a key, the bundled snapshot is used. On scheduled API failure the deployment stops, preserving the live website; a manual or push deployment can fall back to the bundled snapshot. No database or backend needed. Modrinth is fetched directly by the browser as before.

The workflow stages only public website files, not source automation or repository metadata. Paths are relative to support the repository subpath. GitHub Pages and external services must still be tested after publishing.

## Local preview
`python -m http.server 8000` from this directory. Open `http://localhost:8000/`.

## Credits
Relic item artwork: https://github.com/neocodder-mine/reliquified-goety. Research artwork: https://github.com/Octo-Studios/relics. These repositories were not modified.
