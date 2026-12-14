# AsaiTech ホームページ

個人事業 **AsaiTech**（京都府木津川市）のホームページ。<https://asai.work/>

Astro で書いた 1 ページの静的サイトを、GitHub Actions でビルドして GitHub Pages に公開しています。

## 技術構成

| 用途           | 採用技術                                                                                                  |
| -------------- | --------------------------------------------------------------------------------------------------------- |
| サイト         | Astro（静的出力）・TypeScript                                                                             |
| スタイル       | Tailwind CSS（`@tailwindcss/vite`）＋ コンポーネント単位の scoped style                                   |
| 画像・フォント | `astro:assets`（AVIF / WebP・レスポンシブ画像）、Astro Fonts（Google Fonts をビルド時に取得して自前配信） |
| 開発環境       | mise（Node.js・pnpm のバージョンとタスク）、pnpm                                                          |
| 静的解析       | Prettier、ESLint、`astro check`                                                                           |
| E2E テスト     | Playwright                                                                                                |
| CI / 公開      | GitHub Actions、GitHub Pages                                                                              |

正確なバージョンは `mise.toml`（Node.js・pnpm）と `package.json` / `pnpm-lock.yaml`（npm パッケージ）を参照してください。

## 開発

### セットアップ

1. [mise](https://mise.jdx.dev/getting-started.html) をインストールし、シェルで有効にする
2. リポジトリを取得して、ツールと依存パッケージを入れる

```sh
git clone https://github.com/kra8/jp.asaitech.git
cd jp.asaitech
mise trust       # 初回のみ。mise.toml を信頼する
mise install     # mise.toml に書かれた Node.js と pnpm を入れる
mise run install # pnpm-lock.yaml どおりに依存パッケージを入れる
```

### よく使うコマンド

| コマンド             | 内容                                                                                     |
| -------------------- | ---------------------------------------------------------------------------------------- |
| `mise run dev`       | 開発サーバー（<http://localhost:4321/>）                                                 |
| `mise run build`     | `dist/` に本番ビルド                                                                     |
| `mise run preview`   | ビルド結果を配信                                                                         |
| `mise run format`    | Prettier で整形                                                                          |
| `mise run lint`      | ESLint                                                                                   |
| `mise run typecheck` | `astro check`                                                                            |
| `mise run check`     | 整形の確認・Lint・型チェック・ビルドをまとめて実行（CI と同じ）                          |
| `mise run test:e2e`  | ビルドして Playwright で E2E テスト（初回は `mise exec -- playwright install chromium`） |
| `mise tasks`         | タスクの一覧                                                                             |

タスクは `mise.toml` だけで定義しています（`package.json` に scripts はありません）。
`node_modules/.bin` は mise が PATH に追加するので、`mise exec -- astro --help` のように各ツールを直接呼べます。

依存パッケージを更新するときは `pnpm update --latest` のあとに `mise run check` と `mise run test:e2e` で確認し、`pnpm-lock.yaml` もコミットしてください。

### 環境変数

| 変数                       | 用途                                                                                   |
| -------------------------- | -------------------------------------------------------------------------------------- |
| `PUBLIC_GA_MEASUREMENT_ID` | GA4 の測定 ID。未設定ならタグを出力しない。本番は GitHub の Repository variable で設定 |
| `SITE_URL` / `BASE_PATH`   | 公開 URL の上書き（既定は `https://asai.work` と `/`）。通常は設定不要                 |

ローカルで GA4 を確認するときは `.env.example` を `.env` にコピーして値を入れます。

## ディレクトリ

```text
src/
├── assets/
│   ├── images/          # 掲載用に加工済みの写真（ビルド時に AVIF / WebP へ変換）
│   ├── illustrations/   # サービス欄の SVG イラスト
│   └── paw.svg          # 肉球のロゴ
├── components/          # セクション単位の Astro コンポーネント
├── content/site.ts      # 文言・事業情報・制作実績・写真・外部リンクの正本
├── layouts/Layout.astro # <head>（メタデータ・OGP・JSON-LD・フォント）
├── lib/                 # 共有の定数（メディアクエリ・GA4 イベント名）
├── pages/               # index.astro と robots.txt・sitemap.xml
├── scripts/motion.ts    # スクロールに応じた表示アニメーション
└── styles/global.css    # Tailwind の読み込みとデザイントークン
e2e/                     # Playwright の E2E テスト
public/                  # favicon・apple-touch-icon・OGP 画像
```

- 文言を変えるときは `src/content/site.ts` を編集します。
- 色・書体・ブレークポイントなどの共通値は `src/styles/global.css` の `@theme` にあります。コンポーネントの `<style>` からは `var(--color-blue)` のように参照し、レスポンシブは `@media (width < theme(--breakpoint-pc))` で書きます。
- 写真を差し替えるときは、掲載用に切り抜き・補正した画像を `src/assets/images/` に置きます（位置情報などの EXIF は削除しておく）。

## デプロイ

- PR では `.github/workflows/ci.yml` が整形・Lint・型チェック・ビルド・E2E を確認します。
- `main` に push すると `.github/workflows/deploy-github-pages.yml` がビルドして GitHub Pages に公開します。
- リポジトリの **Settings → Pages → Build and deployment** のソースは **GitHub Actions** にします。
- 独自ドメイン `asai.work` は **Settings → Pages → Custom domain** で設定します（Actions で公開する場合、`CNAME` ファイルは不要です）。
