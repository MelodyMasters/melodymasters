import assert from 'node:assert/strict';
import test from 'node:test';
import { isExcludedAlbumTitle } from '../catalog-album.js';

test('excludes remastered, essentials, and best-of album titles case-insensitively', () => {
	assert.equal(isExcludedAlbumTitle('Album Remastered 2021'), true);
	assert.equal(isExcludedAlbumTitle('THE ESSENTIALS'), true);
	assert.equal(isExcludedAlbumTitle('Best-Of 90s'), true);
});

test('keeps ordinary album titles', () => {
	assert.equal(isExcludedAlbumTitle('Greatest Hits'), false);
	assert.equal(isExcludedAlbumTitle('The Essential Collection'), false);
});
