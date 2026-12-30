export const MAX_PLAYED_TRACK_IDS = 100_000;

export function isValidPlayedTrackIds(ids) {
	return (
		Array.isArray(ids) &&
		ids.length <= MAX_PLAYED_TRACK_IDS &&
		ids.every((id) => typeof id === 'string' && /^\d+$/.test(id))
	);
}

export function excludePlayedTracks(entries, playedTrackIds) {
	const excluded = new Set(playedTrackIds);
	return entries.filter(({ track }) => !excluded.has(String(track.id)));
}
