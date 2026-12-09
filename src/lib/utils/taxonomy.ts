import type { WP_REST_API_Embedded, WP_REST_API_Embedded_Term } from '#lib/models/wordpress.js';

export const getEmbeddedTaxonomyTerms = (
	embedded: WP_REST_API_Embedded | undefined,
	taxonomy: WP_REST_API_Embedded_Term['taxonomy'],
): WP_REST_API_Embedded_Term[] => embedded?.['wp:term']?.flat().filter((term) => term.taxonomy === taxonomy) ?? [];
