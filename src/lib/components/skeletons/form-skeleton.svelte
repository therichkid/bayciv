<script lang="ts">
	import { Skeleton } from '#lib/components/ui/skeleton/index.js';
</script>

<div class="max-w-xl space-y-6" aria-hidden="true">
	{#each ['w-24', 'w-32', 'w-20'] as width (width)}
		<div class="space-y-2">
			<Skeleton class={`h-4 ${width}`} />
			<Skeleton class="h-9 w-full" />
		</div>
	{/each}
	<Skeleton class="h-10 w-28" />
</div>
