export function isExcludedAlbumTitle(title = '') {
	return /\bremaster(?:ed)?\b|\bthe\s+essentials\b|\bbest[\s-]+of\b/i.test(
		title,
	);
}
