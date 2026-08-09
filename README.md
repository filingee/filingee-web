# filingee Web

filingee の静的ランディングサイトです。Next.js の静的書き出しを使用し、実行時サーバーやアクセス解析を持ちません。

## 公開 URL

<https://www.filingee.services.gekal.cn>

独自ドメインのルートで配信するため、`basePath` は使用しません。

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

| パス                     | 内容                                               |
| ------------------------ | -------------------------------------------------- |
| `src/app/`               | App Router のページとメタデータ                    |
| `src/app/auth/callback/` | ログイン後の戻り先。**通常は表示されない**（下記） |
| `src/config/`            | サイト全体の設定                                   |
| `public/`                | 静的アセット                                       |
| `public/.well-known/`    | アプリとの関連付け（下記）                         |

仕様は `filingee-docs` リポジトリを参照してください。

## アプリのログインを受ける

filingee アプリは外部ブラウザでログインし、`/auth/callback` に戻る
（[ADR 0025](https://github.com/filingee/filingee-docs/blob/main/docs/adr/0025-hosted-ui-auth-with-custom-domain.md)）。
このサイトは 2 つの役割を持つ。

**`/.well-known/assetlinks.json`** — Android の App Link の関連付け。
このファイルがあって初めて、OS が URL をブラウザではなくアプリへ渡す。

**`/auth/callback/`** — 行き止まりの説明ページ。
アプリが入っていれば OS が横取りするので**通常は表示されない**。
PC で開いた場合や、インストール直後で検証が済んでいない場合にだけ出る。

**認可コードをこのページで扱わない。** JavaScript に渡した時点で
PKCE で守っている意味が薄れる。コードはアプリだけが受け取る。

### 署名証明書の指紋

`assetlinks.json` に載せる SHA-256 は**アプリの署名証明書のもの**。
いまは開発用（debug keystore）だけが入っている。

```bash
keytool -list -v -keystore ~/.android/debug.keystore \
  -alias androiddebugkey -storepass android | grep SHA256
```

**公開前に、配信に使う証明書の指紋へ差し替える。** Play App Signing を使う場合は
Play Console が表示する指紋を載せる。差し替えを忘れると、
**製品版アプリでログインの戻りが効かない**（ブラウザに取り残される）。
