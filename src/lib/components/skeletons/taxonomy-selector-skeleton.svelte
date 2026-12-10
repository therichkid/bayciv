<script lang="ts">
	import { Skeleton } from '#lib/components/ui/skeleton/index.js';
</script>

<div class="flex w-full flex-wrap gap-2" aria-hidden="true">
	{#each ['w-24', 'w-20', 'w-28'] as width (width)}
		<Skeleton class={`h-5 rounded-full ${width}`} />
	{/each}
</div>
