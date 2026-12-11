import type { WP_REST_API_Embedded_FeaturedMedia } from '#lib/models/wordpress.js';

export function getImageSrcset(media: WP_REST_API_Embedded_FeaturedMedia | undefined): string | undefined {
	const details = media?.media_details;
	if (!media?.source_url || !details?.width) return;

	const candidates = new Map<number, string>([[details.width, media.source_url]]);
	for (const [name, size] of Object.entries(details.sizes ?? {})) {
		if (name !== 'medium' && name !== 'medium_large' && name !== 'large') continue;
		if (!size?.source_url || size.width <= 0 || candidates.has(size.width)) continue;
		candidates.set(size.width, size.source_url);
	}

	if (candidates.size < 2) return;
	return [...candidates]
		.sort(([a], [b]) => a - b)
		.map(([width, url]) => `${url} ${width}w`)
		.join(', ');
}
