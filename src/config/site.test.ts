import assert from 'node:assert/strict';
import test from 'node:test';
import { SITE } from './site';

test('サイト設定に必須の公開情報がある', () => {
  assert.equal(SITE.name, 'filingee');
  assert.match(SITE.url, /^https:\/\//);
});
