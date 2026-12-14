# AGENTS.md

AsaiTech のホームページ（<https://asai.work/>）。Astro の静的サイトで、GitHub Pages に公開しています。

## 役割分担

役割・KPI・自律サイクルの正本は **asaitech-ai-company** リポジトリにあります。

- https://github.com/asaitech/asaitech-ai-company/tree/main/teams/asaitech-homepage

| やること       | 指定スキル（asaitech-ai-company 内） |
| -------------- | ------------------------------------ |
| 優先順位・実験 | `asaitech-homepage-lead`             |
| 実装           | `asaitech-homepage-engineer`         |
| デザイン       | `asaitech-homepage-designer`         |
| 文言           | `asaitech-homepage-copywriter`       |
| 計測・SEO      | `asaitech-homepage-growth`           |
| レビュー       | `asaitech-homepage-reviewer`         |

**1 ターン 1 役割。**

## 実装のきまり

- 文言・事業情報・制作実績・写真・外部リンクの正本は `src/content/site.ts`。推測で事実を書き足さない。
- 色・書体・ブレークポイントなどの共通値は `src/styles/global.css` の `@theme` で管理する。
- スタイルはコンポーネントの `<style>`（scoped）に書く。JavaScript は必要最小限にし、無効でも内容が読めるようにする。
- 環境構築とコマンドは mise に統一している（`mise run check` / `mise run test:e2e`）。詳しくは [README.md](./README.md)。
