'use client';

import { useState, useSyncExternalStore } from 'react';

// freee の認可から戻ったときの受け皿（filingee-docs の 10 freee 連携）。
//
// App Link の検証は**インストール時**に走る。インストール直後や、
// 検証が済んでいない端末では、この画面がブラウザに残る。
// そのときに手で続けられる道を用意する。
//
// **URL を丸ごと渡す。** コードだけを渡すと、アプリ側で `state` を照合できない。
// 照合を捨てると、攻撃者が用意した認可コードを掴ませる余地ができる。

/** 変化しない値なので購読しない。解除だけ返す。 */
const subscribe = () => () => {};

/**
 * 現在の URL。**サーバ側では空**（静的書き出しのため `window` が無い）。
 *
 * `useEffect` + `setState` ではなくこちらを使う。
 * 描画の後に状態を書き換えると、React が余分な再描画を挟む。
 */
function useCurrentUrl(): string {
  return useSyncExternalStore(
    subscribe,
    () => window.location.href,
    () => ''
  );
}

export function CallbackCode() {
  const url = useCurrentUrl();
  const [copied, setCopied] = useState(false);

  // `code` が無い URL では出さない。ログイン以外で開かれることもある。
  if (url === '' || !new URL(url).searchParams.has('code')) return null;

  const copy = async () => {
    await navigator.clipboard.writeText(url);
    setCopied(true);
  };

  return (
    <section className="rounded border border-current/15 p-5">
      <h2 className="mb-2 font-bold">アプリが開かないとき</h2>
      <p className="mb-3 text-sm leading-relaxed">
        下の内容をコピーして、filingee の「freee 連携」画面で貼り付けてください。
      </p>
      <button
        type="button"
        onClick={copy}
        className="w-full rounded border border-current/25 px-4 py-3 text-sm"
      >
        {copied ? 'コピーしました' : 'この URL をコピー'}
      </button>
      <p className="mt-3 text-xs leading-relaxed opacity-70">
        この URL には 1 回だけ使える認可コードが入っています。他人に渡さないでください。
      </p>
    </section>
  );
}
