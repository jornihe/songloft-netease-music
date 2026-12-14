import assert from 'node:assert/strict';
import test from 'node:test';
import { playlistPreferences, shouldSyncPlaylist } from '../src/playlist-preferences.mjs';

test('only selected playlists sync and their customized names are normalized', () => {
  const settings = playlistPreferences({ mode: 'selected', ids: [22, 22], names: { 22: ' 晚上听 ', 42: ' ' } });
  assert.deepEqual(settings, { mode: 'selected', ids: [22], names: { 22: '晚上听' } });
  assert.equal(shouldSyncPlaylist(settings, 22), true);
  assert.equal(shouldSyncPlaylist(settings, 42), false);
  assert.equal(shouldSyncPlaylist({ ...settings, mode: 'all' }, 42), true);
  assert.equal(shouldSyncPlaylist({ ...settings, mode: 'off' }, 22), false);
});

test('invalid modes, IDs, and sync names are rejected instead of enabling full sync', () => {
  assert.equal(playlistPreferences({ mode: 'not-a-mode', ids: [], names: {} }), undefined);
  assert.equal(playlistPreferences({ mode: 'selected', ids: [-2], names: {} }), undefined);
  assert.equal(playlistPreferences({ mode: 'selected', ids: [3], names: { 3: 'x'.repeat(101) } }), undefined);
  assert.equal(playlistPreferences({ mode: 'selected', ids: [3], names: JSON.parse('{"__proto__":"bad"}') }), undefined);
});
