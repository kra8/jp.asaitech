#!/usr/bin/env bash
# 一時的なスクリプト（PR 作成前に削除する）
set -uo pipefail
cd "$GITHUB_WORKSPACE"
OUT="$RUNNER_TEMP/artifacts"
mkdir -p "$OUT"
REPORT="$OUT/report.md"
step() { echo "::group::$1"; echo "## $1" >> "$REPORT"; }
endstep() { echo "::endgroup::"; }
log() { echo "$*" | tee -a "$REPORT"; }

git config user.name "github-actions[bot]"
git config user.email "41898282+github-actions[bot]@users.noreply.github.com"

step "Install mise"
curl -fsSL https://mise.run | sh
export PATH="$HOME/.local/bin:$PATH"
log "mise: $(mise --version)"
endstep

step "Resolve tool versions"
if grep -q '__NODE__' mise.toml; then
  NODE=$(curl -fsSL https://nodejs.org/dist/index.json | jq -r '[.[] | select(.lts != false)][0].version' | sed 's/^v//')
  PNPM=$(npm view pnpm version)
  sed -i "s/__NODE__/$NODE/; s/__PNPM__/$PNPM/" mise.toml
fi
log "node(lts): $(grep '^node' mise.toml)"
log "pnpm: $(grep '^pnpm' mise.toml)"
mise trust --yes . && mise install
eval "$(mise env -s bash)"
log "node -v: $(node -v) / pnpm -v: $(pnpm -v)"
endstep

step "Dependencies"
if ! grep -q '"globals"' package.json; then
  pnpm add astro@latest @tailwindcss/vite@latest tailwindcss@latest sharp@latest 2>&1 | tail -30
  pnpm add -D @astrojs/check@latest typescript@^6 prettier@latest prettier-plugin-astro@latest \
    @types/node@latest globals@latest eslint@latest @eslint/js@latest typescript-eslint@latest eslint-plugin-astro@latest @playwright/test@latest 2>&1 | tail -30
fi
pnpm install 2>&1 | tail -30
pnpm ls --depth 0 | tee -a "$REPORT"
pnpm outdated 2>&1 | tee -a "$REPORT" || true
pnpm view astro peerDependencies engines --json 2>/dev/null | head -20
log "typescript latest: $(pnpm view typescript version)"
pnpm view @astrojs/check peerDependencies --json | tee -a "$REPORT"
pnpm view typescript-eslint peerDependencies --json | tee -a "$REPORT"
pnpm view eslint-plugin-astro peerDependencies --json | tee -a "$REPORT"
endstep

step "Format (write)"
mise run format > "$OUT/format.log" 2>&1; log "format exit: $?"
endstep

step "Commit generated files"
git add -A mise.toml package.json pnpm-lock.yaml pnpm-workspace.yaml src e2e README.md astro.config.mjs eslint.config.js playwright.config.ts .prettierrc.json 2>/dev/null
git add -A . ':!artifacts' 2>/dev/null
if ! git diff --cached --quiet; then
  git commit -m "chore: bootstrap lockfile and formatting [skip ci]" && git push origin HEAD
fi
endstep

STATUS=0
for task in "format:check" lint typecheck build; do
  step "mise run $task"
  mise run "$task" > "$OUT/$task.log" 2>&1; rc=$?
  log "$task exit: $rc"; tail -60 "$OUT/$task.log"
  [ $rc -ne 0 ] && STATUS=1
  endstep
done

step "Build output"
ls -la dist dist/_astro 2>&1 | head -80 | tee "$OUT/dist-ls.txt"
log "font files: $(find dist -name '*.woff2' | wc -l)"
find dist -name '*.woff2' -exec ls -la {} \; | sort -k5 -n | tail -12 | tee -a "$REPORT"
log "html bytes: $(wc -c < dist/index.html) gzip: $(gzip -c dist/index.html | wc -c)"
find dist -name '*.woff2' | head -5
du -sh dist/_astro 2>/dev/null | tee -a "$REPORT"
cat dist/robots.txt dist/sitemap.xml 2>&1 | tee -a "$REPORT"
find dist -type f \( -name '*.css' -o -name '*.js' \) -exec ls -la {} \; | tee -a "$REPORT"
grep -o '<head>.*</head>' dist/index.html | head -c 6000 > "$OUT/head.html"
cp dist/index.html "$OUT/index.html" 2>/dev/null
endstep

step "E2E"
mise exec -- playwright install --with-deps chromium > "$OUT/pw-install.log" 2>&1
mise exec -- playwright test > "$OUT/e2e.log" 2>&1; rc=$?
log "e2e exit: $rc"; tail -80 "$OUT/e2e.log"
endstep

step "Screenshots & Lighthouse"
(mise exec -- astro preview --port 4321 > "$OUT/preview.log" 2>&1 &)
sleep 6
mise exec -- node .github/bootstrap/shots.mjs "$OUT" 2>&1 | tee -a "$REPORT"
for preset in mobile desktop; do
  extra=""; [ "$preset" = desktop ] && extra="--preset=desktop"
  pnpm dlx lighthouse@latest http://localhost:4321/ $extra --quiet --chrome-flags="--headless=new --no-sandbox" \
    --output=json --output=html --output-path="$OUT/lighthouse-$preset" > "$OUT/lh-$preset.log" 2>&1
  jq -r '"'"$preset"': " + ([.categories[] | "\(.title)=\((.score // 0)*100|round)"] | join(" ")) + " LCP=" + .audits["largest-contentful-paint"].displayValue + " CLS=" + .audits["cumulative-layout-shift"].displayValue + " TBT=" + .audits["total-blocking-time"].displayValue' "$OUT/lighthouse-$preset.report.json" | tee -a "$REPORT"
  jq -r '.audits | to_entries[] | select(.value.score != null and .value.score < 0.9 and .value.scoreDisplayMode != "informative") | "  - \(.key): \(.value.score) \(.value.displayValue // "")"' "$OUT/lighthouse-$preset.report.json" | tee -a "$REPORT"
done
endstep

step "Latest action versions"
for r in actions/checkout jdx/mise-action actions/upload-pages-artifact actions/deploy-pages; do
  log "$r $(gh api repos/$r/releases/latest --jq .tag_name)"
done
log "mise latest: $(gh api repos/jdx/mise/releases/latest --jq .tag_name)"
endstep

step "Publish artifacts branch"
cp -r "$OUT" /tmp/out
git fetch origin bootstrap-artifacts 2>/dev/null
git checkout --orphan bootstrap-artifacts-tmp
git rm -rfq . > /dev/null
rm -rf ./* .github .vscode 2>/dev/null
cp -r /tmp/out/. .
rm -rf node_modules dist .astro playwright-report test-results
git add -A
git commit -qm "bootstrap artifacts $(date -u +%FT%TZ)"
git push -f origin HEAD:bootstrap-artifacts
endstep
exit $STATUS
