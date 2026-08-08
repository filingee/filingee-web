# filingee Web

filingee の静的ランディングサイトです。Next.js の静的書き出しを使用し、実行時サーバーやアクセス解析を持ちません。

## 公開 URL

公開ドメイン確定までは `https://filingee.github.io/filingee-web` を既定値とします。

## 前提条件

- Node.js 24 以降

## セットアップ

```bash
npm ci
npm run dev
```

## 開発・検証

```bash
npm run typecheck
npm run lint
npm test
npm run build
npm run preview
```

## ディレクトリ構成

| パス          | 内容                            |
| ------------- | ------------------------------- |
| `src/app/`    | App Router のページとメタデータ |
| `src/config/` | サイト全体の設定                |
| `public/`     | 静的アセット                    |

仕様は `filingee-docs` リポジトリを参照してください。
