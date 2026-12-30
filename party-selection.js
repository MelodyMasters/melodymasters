function albumIdFor(entry) {
	return String(entry.track.album.id);
}

export function composeParty(entries, count, artistsFor) {
	const candidates = [...entries];
	for (let index = candidates.length - 1; index > 0; index -= 1) {
		const other = Math.floor(Math.random() * (index + 1));
		[candidates[index], candidates[other]] = [
			candidates[other],
			candidates[index],
		];
	}
	const selected = [];
	const usedArtists = new Set();
	const usedAlbums = new Set();
	for (const entry of candidates) {
		const artists = artistsFor(entry.track);
		const albumId = albumIdFor(entry);
		if (
			artists.some((artist) => usedArtists.has(artist)) ||
			usedAlbums.has(albumId)
		)
			continue;
		selected.push(entry);
		artists.forEach((artist) => usedArtists.add(artist));
		usedAlbums.add(albumId);
		if (selected.length === count) break;
	}
	if (selected.length < count) {
		const selectedIds = new Set(selected.map(({ track }) => track.id));
		for (const entry of candidates) {
			const albumId = albumIdFor(entry);
			if (selected.length === count) break;
			if (selectedIds.has(entry.track.id) || usedAlbums.has(albumId)) continue;
			selected.push(entry);
			selectedIds.add(entry.track.id);
			usedAlbums.add(albumId);
		}
	}
	const selectedIds = new Set(selected.map(({ track }) => track.id));
	const selectedArtists = new Set(
		selected.flatMap(({ track }) => artistsFor(track)),
	);
	const reserves = candidates.filter(
		({ track }) =>
			!selectedIds.has(track.id) &&
			!usedAlbums.has(albumIdFor({ track })) &&
			!artistsFor(track).some((artist) => selectedArtists.has(artist)),
	);
	return { selected, reserves };
}

export function takeReplacement(party, index) {
	if (!Number.isInteger(index) || index < 0 || index >= party.tracks.length)
		return null;
	const usedAlbums = new Set(
		party.tracks
			.filter((_, trackIndex) => trackIndex !== index)
			.map((track) => String(track.albumId)),
	);
	const reserveIndex = party.reserves.findIndex(
		(track) => !usedAlbums.has(String(track.albumId)),
	);
	if (reserveIndex < 0) return null;
	const [replacement] = party.reserves.splice(reserveIndex, 1);
	party.reserves = party.reserves.filter(
		(track) => String(track.albumId) !== String(replacement.albumId),
	);
	party.tracks[index] = replacement;
	return replacement;
}
