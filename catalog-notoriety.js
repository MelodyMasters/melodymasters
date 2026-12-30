export function trackNotoriety(rank) {
	const value = Number(rank) || 0;
	if (value >= 700_000) return 'very-known';
	if (value >= 350_000) return 'known';
	if (value >= 100_000) return 'less-known';
	return 'discovery';
}

export function artistNotoriety(fanCount) {
	if (fanCount === null || fanCount === undefined || fanCount === '')
		return null;
	const value = Number(fanCount);
	if (!Number.isFinite(value) || value < 0) return null;
	if (value >= 5_000_000) return 'very-known';
	if (value >= 1_000_000) return 'known';
	if (value >= 100_000) return 'less-known';
	return 'discovery';
}

export function matchesNotoriety(track, artistFanCount, selectedReputations) {
	const selected = new Set(selectedReputations);
	return (
		selected.has(trackNotoriety(track.rank)) ||
		selected.has(artistNotoriety(artistFanCount))
	);
}
