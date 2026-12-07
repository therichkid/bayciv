<script lang="ts">
	import { MediaQuery } from 'svelte/reactivity';
	import DesktopNavigation from './desktop-navigation.svelte';
	import MobileNavigation from './mobile-navigation.svelte';

	const desktop = new MediaQuery('(min-width: 64rem)', false);
</script>

{#if desktop.current}
	<DesktopNavigation />
{:else}
	<MobileNavigation />
{/if}
