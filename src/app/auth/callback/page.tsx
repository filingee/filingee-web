import type { Metadata } from 'next';
import { SITE } from '@/config/site';
import { CallbackCode } from './callback-code';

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
// このページは認証の**処理はしない**。トークンへの交換はアプリだけが行う。
// ここでできるのは、アプリに渡すための URL を利用者に手渡すことだけ。
//
// URL を見せても PKCE の守りは弱くならない。コードを引き換えるには
// アプリだけが持つ verifier が要る。むしろ**戻れないほうが実害が大きい**。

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

      <CallbackCode />

      <section className="rounded border border-current/15 p-5">
        <h2 className="mb-2 font-bold">スマートフォン以外で開いたとき</h2>
        <p className="text-sm leading-relaxed">
          アプリは受け取れません。filingee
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
