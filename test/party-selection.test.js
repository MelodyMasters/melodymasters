import assert from 'node:assert/strict';
import test from 'node:test';
import { composeParty, takeReplacement } from '../party-selection.js';

function entry(id, albumId, artist = `artist-${id}`) {
	return {
		track: {
			id,
			album: { id: albumId },
			artist: { name: artist },
			contributors: [],
		},
	};
}

const artistsFor = (track) => [track.artist.name];

test('party composition never selects two tracks from one album', () => {
	const entries = [
		entry(1, 'a', 'shared'),
		entry(2, 'a'),
		entry(3, 'b', 'shared'),
		entry(4, 'c'),
	];
	const { selected } = composeParty(entries, 3, artistsFor);

	assert.equal(selected.length, 3);
	assert.equal(new Set(selected.map(({ track }) => track.album.id)).size, 3);
});

test('replacement skips albums already in use and reserves the replacement album', () => {
	const party = {
		tracks: [
			{ id: 1, albumId: 'old' },
			{ id: 2, albumId: 'used' },
		],
		reserves: [
			{ id: 3, albumId: 'used' },
			{ id: 4, albumId: 'new' },
			{ id: 5, albumId: 'new' },
		],
	};

	const replacement = takeReplacement(party, 0);

	assert.equal(replacement.id, 4);
	assert.equal(party.tracks[0].albumId, 'new');
	assert.equal(
		party.reserves.some(({ albumId }) => albumId === 'new'),
		false,
	);
	assert.equal(takeReplacement(party, 1).id, 3);
	assert.equal(new Set(party.tracks.map(({ albumId }) => albumId)).size, 2);
});
