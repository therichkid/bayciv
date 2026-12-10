<script lang="ts">
	import { Button } from '#lib/components/ui/button/index.js';
	import { RefreshCw } from '@lucide/svelte';

	let {
		message,
		onretry,
		retryLabel = 'Erneut versuchen',
	}: { message: string; onretry: () => void; retryLabel?: string } = $props();
</script>

<div class="flex flex-wrap items-center gap-3">
	<p class="text-sm text-muted-foreground" role="alert">{message}</p>
	<Button type="button" variant="outline" size="sm" onclick={onretry}>
		<RefreshCw aria-hidden="true" />
		{retryLabel}
	</Button>
</div>
