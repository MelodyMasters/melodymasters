import assert from 'node:assert/strict';
import test from 'node:test';
import {
	artistNotoriety,
	matchesNotoriety,
	trackNotoriety,
} from '../catalog-notoriety.js';

test('artist fan counts map to the proposed notoriety tiers', () => {
	assert.equal(artistNotoriety(5_000_000), 'very-known');
	assert.equal(artistNotoriety(1_000_000), 'known');
	assert.equal(artistNotoriety(100_000), 'less-known');
	assert.equal(artistNotoriety(99_999), 'discovery');
	assert.equal(artistNotoriety(null), null);
});

test('track rank keeps its existing notoriety tiers', () => {
	assert.equal(trackNotoriety(700_000), 'very-known');
	assert.equal(trackNotoriety(350_000), 'known');
	assert.equal(trackNotoriety(100_000), 'less-known');
	assert.equal(trackNotoriety(99_999), 'discovery');
});

test('a selected tier matches either the track rank or its artist fan count', () => {
	assert.equal(matchesNotoriety({ rank: 20_000 }, 1_800_000, ['known']), true);
	assert.equal(
		matchesNotoriety({ rank: 800_000 }, 12_000, ['very-known']),
		true,
	);
	assert.equal(matchesNotoriety({ rank: 20_000 }, 12_000, ['known']), false);
});
