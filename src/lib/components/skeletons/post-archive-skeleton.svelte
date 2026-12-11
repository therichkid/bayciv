<script lang="ts">
	import PostList from '#lib/components/post-list.svelte';
	import { Skeleton } from '#lib/components/ui/skeleton/index.js';
</script>

<div class="w-full max-w-6xl min-w-0" aria-hidden="true">
	<Skeleton class="mt-6 mb-4 h-8 w-48" />
	<PostList posts={[]} loading />
</div>
