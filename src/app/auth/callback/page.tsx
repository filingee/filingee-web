import type { Metadata } from 'next';
import { SITE } from '@/config/site';

// ログイン後の戻り先（filingee-docs の ADR 0025）。
//
// **通常、この画面は表示されない。** アプリがインストールされていれば、
// Android の App Link / iOS の Universal Link が URL を横取りして
// アプリが直接受け取る。ここに来るのは次のどれか。
//
//   - アプリを入れていない端末で開いた
//   - PC のブラウザで開いた
//   - リンクの検証が済んでいない（インストール直後など）
//
// つまりこのページは**行き止まりの説明**であって、認証の処理はしない。
// 認可コードをここで扱わないのは、コードを JavaScript に渡した時点で
// PKCE の意味が薄れるため。コードはアプリだけが受け取る。

export const metadata: Metadata = {
  title: 'ログインの完了',
  description: 'filingee アプリでのログインを完了します。',
  alternates: { canonical: `${SITE.url}/auth/callback/` },
  // 検索結果に出す意味がない。認可コード付きの URL が拾われるのも避ける。
  robots: { index: false, follow: false },
};

export default function AuthCallbackPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col justify-center gap-6 px-6 py-16">
      <h1 className="text-2xl font-bold">アプリに戻ってください</h1>

      <p className="leading-relaxed">
        ログインの手続きはここまでです。filingee アプリに切り替えると、続きが表示されます。
      </p>

      <section className="rounded border border-current/15 p-5">
        <h2 className="mb-2 font-bold">アプリに戻らないとき</h2>
        <p className="text-sm leading-relaxed">
          この画面がスマートフォン以外で開いている場合、アプリは受け取れません。 filingee
          をインストールした端末で、もう一度ログインからやり直してください。
        </p>
      </section>

      <p className="text-sm leading-relaxed opacity-70">
        インストール直後は、この画面が出ることがあります。
        一度アプリを開いてから、もう一度お試しください。
      </p>
    </main>
  );
}
