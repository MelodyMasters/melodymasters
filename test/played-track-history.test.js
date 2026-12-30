import test from 'node:test';
import assert from 'node:assert/strict';
import {
	excludePlayedTracks,
	isValidPlayedTrackIds,
	MAX_PLAYED_TRACK_IDS,
} from '../public/played-track-history.js';

test('excludes played Deezer IDs regardless of whether catalog IDs are numbers or strings', () => {
	const entries = [
		{ track: { id: 12 } },
		{ track: { id: '34' } },
		{ track: { id: 56 } },
	];

	assert.deepEqual(excludePlayedTracks(entries, ['12', '34']), [
		{ track: { id: 56 } },
	]);
});

test('validates the local played-ID list before sending it to the server', () => {
	assert.equal(isValidPlayedTrackIds(['12', '34']), true);
	assert.equal(isValidPlayedTrackIds(['12', 'invalid']), false);
	assert.equal(isValidPlayedTrackIds(Array(MAX_PLAYED_TRACK_IDS + 1).fill('1')), false);
	assert.equal(isValidPlayedTrackIds('12'), false);
});
