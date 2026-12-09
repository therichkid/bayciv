<script lang="ts">
	import { badgeVariants } from '#lib/components/ui/badge/index.js';
	import { TAXONOMY_DISPLAY_MAP } from '#lib/constants/taxonomy.js';
	import { getTaxonomyTerms } from '#lib/taxonomy.svelte.js';
	import { cn } from '#lib/utils.js';
	import { getRandomTailwindColor } from '#lib/utils/random.js';
	import { Check } from '@lucide/svelte';
	import { onMount } from 'svelte';
	import type { WP_REST_API_Term } from 'wp-types';

	interface Props {
		slug: string;
		selectedTermIds?: number[];
		onTermIdChange?: (selectedTermIds: number[]) => void;
	}

	let { slug, selectedTermIds = $bindable([]), onTermIdChange = () => {} }: Props = $props();

	let taxonomyTerms = $state<WP_REST_API_Term[]>([]);

	onMount(async () => {
		taxonomyTerms = (await getTaxonomyTerms(slug)).sort((a, b) => a.name.localeCompare(b.name));
	});

	const toggleTermId = (id: number) => {
		if (selectedTermIds.includes(id)) {
			selectedTermIds = selectedTermIds.filter((termId) => termId !== id);
		} else {
			selectedTermIds = [...selectedTermIds, id];
		}

		onTermIdChange(selectedTermIds);
	};
</script>

<div class="flex h-full w-full flex-wrap gap-2">
	{#each taxonomyTerms as term (term.id)}
		{@const termDisplay = TAXONOMY_DISPLAY_MAP[slug]?.[term.slug]}
		{@const color = termDisplay?.color || getRandomTailwindColor(term.slug)}
		{@const Icon = termDisplay?.icon}

		<button
			data-slot="badge"
			type="button"
			class={cn(badgeVariants(), `h-fit bg-${color}-100 py-1 text-${color}-950 hover:bg-${color}-200`)}
			aria-pressed={selectedTermIds.includes(term.id)}
			onclick={() => toggleTermId(term.id)}
		>
			{#if Icon}
				<Icon />
			{/if}
			{term.name}
			({term.count})
			{#if selectedTermIds.includes(term.id)}
				<Check class="ml-1" strokeWidth={3} />
			{/if}
		</button>
	{/each}
</div>
