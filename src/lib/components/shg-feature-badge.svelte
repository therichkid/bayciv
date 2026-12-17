<script lang="ts">
	import { Badge } from '#lib/components/ui/badge/index.js';
	import { TAXONOMY_DISPLAY_MAP } from '#lib/constants/taxonomy.js';
	import type { WP_REST_API_Embedded_Term } from '#lib/models/wordpress.js';
	import { getRandomTailwindColor } from '#lib/utils/random.js';

	let { term }: { term: WP_REST_API_Embedded_Term } = $props();
	let display = $derived(TAXONOMY_DISPLAY_MAP.gruppenmerkmal[term.slug]);
	let color = $derived(display?.color || getRandomTailwindColor(term.slug));
	let Icon = $derived(display?.icon);
</script>

<Badge class="bg-{color}-100 h-auto max-w-full py-1 text-{color}-950 whitespace-normal">
	{#if Icon}
		<Icon />
	{/if}
	{term.name}
</Badge>
