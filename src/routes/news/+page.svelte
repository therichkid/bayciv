<script lang="ts">
	import PostArchivePage from '#lib/components/post-archive-page.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<PostArchivePage {data} />
