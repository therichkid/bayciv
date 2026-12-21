<script lang="ts">
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Tooltip from '#lib/components/ui/tooltip/index.js';
	import { ALargeSmall } from '@lucide/svelte';
	import { onMount } from 'svelte';

	const storageKey = 'large-text';
	let largeText = $state(false);
	let tooltip = $derived(largeText ? 'Schrift zurücksetzen' : 'Schrift vergrößern');

	$effect(() => {
		document.documentElement.toggleAttribute('data-large-text', largeText);
	});

	onMount(() => {
		try {
			largeText = localStorage.getItem(storageKey) === 'true';
		} catch {
			// The toggle still works when storage is unavailable.
		}
	});

	function setTextSize(checked: boolean) {
		largeText = checked;
		try {
			localStorage.setItem(storageKey, String(largeText));
		} catch {
			// The toggle still works when storage is unavailable.
		}
	}
</script>

<Tooltip.Provider>
	<Tooltip.Root>
		<Tooltip.Trigger>
			{#snippet child({ props })}
				<Button
					{...props}
					type="button"
					variant="ghost"
					size="icon"
					class="aria-pressed:bg-muted aria-pressed:text-foreground"
					aria-label="Große Schrift"
					aria-pressed={largeText}
					onclick={() => setTextSize(!largeText)}
				>
					<ALargeSmall aria-hidden="true" />
				</Button>
			{/snippet}
		</Tooltip.Trigger>
		<Tooltip.Content side="bottom">{tooltip}</Tooltip.Content>
	</Tooltip.Root>
</Tooltip.Provider>
