<script lang="ts">
	import PostList from '#lib/components/post-list.svelte';
	import * as Pagination from '#lib/components/ui/pagination/index.js';
	import type { PostArchiveData } from '#lib/post-archives.js';
	import { goto } from '$app/navigation';
	import { navigating, page } from '$app/state';
	import { ChevronLeft, ChevronRight } from '@lucide/svelte';
	import type { Snippet } from 'svelte';
	import { SvelteURL } from 'svelte/reactivity';

	let { data, filters }: { data: PostArchiveData; filters?: Snippet } = $props();
	let loading = $derived(navigating.to?.route.id === page.route.id && navigating.to.url.search !== page.url.search);

	function changePage(value: number) {
		if (value === data.page) return;
		const url = new SvelteURL(page.url.href);
		if (value === 1) url.searchParams.delete('page');
		else url.searchParams.set('page', String(value));
		// The current URL already includes the base path.
		// eslint-disable-next-line svelte/no-navigation-without-resolve
		void goto(url);
	}
</script>

<svelte:head>
	<title>{data.title} - BayCIV</title>
</svelte:head>

<div class="w-full max-w-6xl min-w-0">
	<h1 class="mt-6 mb-4 text-2xl font-semibold sm:mt-12 sm:mb-8 sm:text-3xl">{data.title}</h1>
	{@render filters?.()}
	<PostList posts={data.posts} {loading} skeletonCount={data.posts.length || data.perPage} />

	{#if data.totalPages > 1}
		<Pagination.Root
			count={data.totalPosts}
			perPage={data.perPage}
			page={data.page}
			siblingCount={0}
			onPageChange={changePage}
			aria-label="Beitragsseiten"
			class="mt-8"
		>
			{#snippet children({ pages, currentPage })}
				<Pagination.Content>
					<Pagination.Item>
						<Pagination.PrevButton aria-label="Vorherige Seite">
							<ChevronLeft aria-hidden="true" />
							<span class="hidden sm:inline">Zurück</span>
						</Pagination.PrevButton>
					</Pagination.Item>
					{#each pages as item (item.key)}
						<Pagination.Item>
							{#if item.type === 'ellipsis'}
								<Pagination.Ellipsis />
							{:else}
								<Pagination.Link page={item} isActive={currentPage === item.value}>
									{#snippet child({ props })}
										<button {...props} aria-label={`Seite ${item.value}`}>{item.value}</button>
									{/snippet}
								</Pagination.Link>
							{/if}
						</Pagination.Item>
					{/each}
					<Pagination.Item>
						<Pagination.NextButton aria-label="Nächste Seite">
							<span class="hidden sm:inline">Weiter</span>
							<ChevronRight aria-hidden="true" />
						</Pagination.NextButton>
					</Pagination.Item>
				</Pagination.Content>
			{/snippet}
		</Pagination.Root>
	{/if}
</div>
