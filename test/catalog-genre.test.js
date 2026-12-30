import assert from 'node:assert/strict';
import test from 'node:test';
import { matchesAlbumGenres } from '../catalog-genre.js';

const rockGenreIds = [152, 85];

test('rock accepts Deezer rock and alternative albums', () => {
	assert.equal(
		matchesAlbumGenres({ genres: { data: [{ id: 152 }] } }, rockGenreIds),
		true,
	);
	assert.equal(matchesAlbumGenres({ genre_id: 85 }, rockGenreIds), true);
});

test('rock rejects pop albums and albums without genre metadata', () => {
	assert.equal(
		matchesAlbumGenres({ genres: { data: [{ id: 132 }] } }, rockGenreIds),
		false,
	);
	assert.equal(matchesAlbumGenres({}, rockGenreIds), false);
});

test('all styles may keep albums without a specific genre restriction', () => {
	assert.equal(matchesAlbumGenres({}, []), true);
});
