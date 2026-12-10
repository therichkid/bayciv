<script lang="ts">
	import { Skeleton } from '#lib/components/ui/skeleton/index.js';
	import { cn } from '#lib/utils.js';

	let { class: className }: { class?: string } = $props();
</script>

<Skeleton class={cn('h-full w-full rounded-lg bg-muted', className)} aria-hidden="true" />
