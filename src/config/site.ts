/** サイト全体で共有する公開情報。 */
export const SITE = {
  name: 'filingee',
  description: 'レシートを、撮ったら終わりに。',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://filingee.github.io/filingee-web',
  locale: 'ja_JP',
  author: 'filingee',
} as const;
