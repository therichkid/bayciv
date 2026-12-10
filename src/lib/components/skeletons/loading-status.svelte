<script lang="ts">
	let { loading, message }: { loading: boolean; message: string } = $props();
</script>

<span class="sr-only" role="status">{loading ? message : ''}</span>
