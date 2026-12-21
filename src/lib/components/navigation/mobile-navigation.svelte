<script lang="ts">
	import BaycivIcon from '#lib/components/images/bayciv-icon.svelte';
	import * as Accordion from '#lib/components/ui/accordion/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Sheet from '#lib/components/ui/sheet/index.js';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { Menu, X } from '@lucide/svelte';
	import { getMainNavigation, getNavigationLinkState, type NavigationItem } from './navigation.js';

	let open = $state(false);
	const items = getMainNavigation('mobile');
</script>

{#snippet navigationLink(item: NavigationItem)}
	{#if item.path}
		{const href = $derived(resolve(item.path))}
		{const { current } = $derived(getNavigationLinkState(href, page.url))}
		<a
			{href}
			aria-current={current ? 'page' : undefined}
			onclick={() => (open = false)}
			class="flex min-h-11 items-center gap-3 rounded-md px-3 py-2 font-medium hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring aria-[current=page]:bg-accent"
		>
			{#if item.icon}
				<item.icon class="size-5 shrink-0" aria-hidden="true" />
			{/if}
			{item.title}
		</a>
	{/if}
{/snippet}

<Sheet.Root bind:open>
	<div class="relative flex items-center gap-2 px-4 text-white">
		<Sheet.Trigger>
			{#snippet child({ props })}
				<Button
					{...props}
					variant="ghost"
					size="icon"
					class="size-11 hover:bg-white/15 hover:text-white focus-visible:ring-white aria-expanded:bg-white/15"
					aria-label="Menü öffnen"
				>
					<Menu class="size-6" aria-hidden="true" />
				</Button>
			{/snippet}
		</Sheet.Trigger>
		<a
			href={resolve('/')}
			aria-label="BayCIV - Startseite"
			class="flex min-h-11 items-center gap-2 rounded-lg px-2 text-xl font-bold hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-white"
		>
			<BaycivIcon size={24} color="currentColor" />
			BayCIV
		</a>
	</div>

	<Sheet.Content
		side="left"
		showCloseButton={false}
		class="z-60 gap-0 outline-none data-[side=left]:w-[min(22rem,calc(100%-2rem))] data-[side=left]:data-[state=closed]:slide-out-to-left-full data-[side=left]:data-[state=open]:slide-in-from-left-full"
	>
		<Sheet.Header class="flex-row items-center justify-between border-b px-4 py-2">
			<Sheet.Title class="text-lg font-semibold">Menü</Sheet.Title>
			<Sheet.Close>
				{#snippet child({ props })}
					<Button {...props} variant="ghost" size="icon" class="size-11" aria-label="Menü schließen">
						<X class="size-6" aria-hidden="true" />
					</Button>
				{/snippet}
			</Sheet.Close>
		</Sheet.Header>

		<nav aria-label="Hauptnavigation" class="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4">
			<Accordion.Root type="multiple">
				<ul class="space-y-1">
					{#each items as item (item.title)}
						<li>
							{#if item.children}
								<Accordion.Item value={item.title}>
									<Accordion.Trigger
										class="min-h-11 cursor-pointer items-center gap-3 rounded-md px-3 py-2 text-base hover:bg-accent hover:text-accent-foreground hover:no-underline"
									>
										{#if item.icon}
											<item.icon class="size-5 shrink-0" aria-hidden="true" />
										{/if}
										<span class="flex-1">{item.title}</span>
									</Accordion.Trigger>
									<Accordion.Content class="pb-0 [&_a]:no-underline">
										<ul class="mt-1 ml-5 space-y-1 border-l pl-2">
											{#each item.children as child (child.title)}
												<li>{@render navigationLink(child)}</li>
											{/each}
										</ul>
									</Accordion.Content>
								</Accordion.Item>
							{:else}
								{@render navigationLink(item)}
							{/if}
						</li>
					{/each}
				</ul>
			</Accordion.Root>
		</nav>
	</Sheet.Content>
</Sheet.Root>
