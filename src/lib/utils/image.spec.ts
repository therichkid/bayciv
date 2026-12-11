import type { WP_REST_API_Embedded_FeaturedMedia } from '#lib/models/wordpress.js';
import { expect, it } from 'vitest';
import { getImageSrcset } from './image';

const media = {
	source_url: '/cover.jpg',
	caption: { rendered: '' },
	alt_text: '',
	media_type: 'image',
	mime_type: 'image/jpeg',
	media_details: { width: 754, height: 1066, file: 'cover.jpg' },
} satisfies WP_REST_API_Embedded_FeaturedMedia;

it('uses standard sizes and skips thumbnails even for square originals', () => {
	const size = (source_url: string, width: number, height: number) => ({
		source_url,
		width,
		height,
		mime_type: 'image/jpeg',
	});
	const featuredMedia = {
		...media,
		media_details: {
			...media.media_details,
			height: 754,
			sizes: {
				large: size('/large.jpg', 640, 640),
				medium: size('/medium.jpg', 300, 300),
				thumbnail: size('/thumbnail.jpg', 150, 150),
				cptm_icon: size('/icon.jpg', 16, 16),
				full: size('/cover.jpg', 754, 754),
			},
		},
	};

	expect(getImageSrcset(featuredMedia)).toBe('/medium.jpg 300w, /large.jpg 640w, /cover.jpg 754w');
	expect(getImageSrcset(media)).toBeUndefined();
});
