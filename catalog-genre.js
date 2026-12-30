export function matchesAlbumGenres(album, acceptedGenreIds) {
	if (!Array.isArray(acceptedGenreIds) || acceptedGenreIds.length === 0) {
		return true;
	}
	const genres = Array.isArray(album?.genres?.data) ? album.genres.data : [];
	const genreIds = new Set(
		[
			...genres.map((genre) => Number(genre.id)),
			Number(album?.genre_id),
		].filter(Number.isInteger),
	);
	return acceptedGenreIds.some((genreId) => genreIds.has(Number(genreId)));
}
