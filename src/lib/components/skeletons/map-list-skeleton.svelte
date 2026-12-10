<script lang="ts">
	import * as Card from '#lib/components/ui/card/index.js';
	import { Skeleton } from '#lib/components/ui/skeleton/index.js';
	import MapSkeleton from './map-skeleton.svelte';
	import TaxonomySelectorSkeleton from './taxonomy-selector-skeleton.svelte';
</script>

<div class="flex w-full flex-col gap-6 lg:h-[calc(100vh-256px)] lg:flex-row" aria-hidden="true">
	<div class="flex h-full w-full min-w-0 flex-col">
		<div class="mb-8 px-2">
			<Skeleton class="my-6 h-7 w-44" />
			<Skeleton class="mb-4 h-[50px] w-full" />
			<TaxonomySelectorSkeleton />
		</div>

		<div class="grid auto-rows-max grid-cols-1 gap-6 overflow-hidden p-2 xl:grid-cols-2 min-[128rem]:grid-cols-3">
			{#each Array(6) as _, i (i)}
				<Card.Root class="py-4">
					<Card.Header>
						<Skeleton class="h-5 w-4/5" />
					</Card.Header>
					<Card.Content class="space-y-3">
						<Skeleton class="h-5 w-24 rounded-full" />
						<Skeleton class="h-4 w-3/4" />
						<Skeleton class="h-4 w-1/2" />
					</Card.Content>
				</Card.Root>
			{/each}
		</div>
	</div>
	<MapSkeleton class="h-[calc(100vh-256px)] min-w-0 lg:w-2/3" />
</div>
