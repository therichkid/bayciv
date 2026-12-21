<script lang="ts">
	import BaycivIcon from '#lib/components/images/bayciv-icon.svelte';
	import * as NavigationMenu from '#lib/components/ui/navigation-menu/index.js';
	import { navigationMenuTriggerStyle } from '#lib/components/ui/navigation-menu/navigation-menu-trigger.svelte';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { getMainNavigation, getNavigationLinkState, type NavigationItem } from './navigation.js';

	const items = getMainNavigation('desktop');
</script>

{#snippet label({ title, icon: Icon }: NavigationItem)}
	<span class="flex items-center gap-2">
		{#if Icon}
			<Icon size={18} aria-hidden="true" />
		{/if}
		{title}
	</span>
{/snippet}

{#snippet navigationLink(item: NavigationItem, dropdown = false)}
	{#if item.path}
		{@const href = resolve(item.path)}
		{@const { current, active } = getNavigationLinkState(href, page.url)}
		<NavigationMenu.Link>
			{#snippet child()}
				<a
					{href}
					aria-current={current ? 'page' : undefined}
					class={dropdown
						? `block space-y-1 rounded-md p-3 no-underline outline-none hover:bg-accent focus-visible:bg-accent ${active ? 'bg-accent' : ''}`
						: navigationMenuTriggerStyle({ class: active ? 'bg-accent text-accent-foreground' : '' })}
				>
					{@render label(item)}
					{#if dropdown && item.description}
						<p class="line-clamp-2 text-sm leading-snug text-muted-foreground">{item.description}</p>
					{/if}
				</a>
			{/snippet}
		</NavigationMenu.Link>
	{/if}
{/snippet}

<NavigationMenu.Root viewport={false} class="min-w-0 py-4 pl-6" aria-label="Hauptnavigation">
	<NavigationMenu.List class="flex-wrap justify-start">
		<NavigationMenu.Item>
			<NavigationMenu.Link>
				{#snippet child()}
					<a href={resolve('/')} class={navigationMenuTriggerStyle()} aria-label="BayCIV - Startseite">
						<BaycivIcon size={24} />
					</a>
				{/snippet}
			</NavigationMenu.Link>
		</NavigationMenu.Item>

		{#each items as item, index (item.title)}
			<NavigationMenu.Item>
				{#if item.children}
					{@const twoColumns = item.children.length > 3}
					<NavigationMenu.Trigger>{@render label(item)}</NavigationMenu.Trigger>
					<NavigationMenu.Content class={index >= items.length - 2 ? 'max-xl:right-0 max-xl:left-auto' : undefined}>
						<ul
							class="grid gap-2 p-2 {twoColumns ? 'w-140 grid-flow-col grid-cols-2 xl:w-150' : 'w-100'}"
							style:grid-template-rows={twoColumns ? `repeat(${Math.ceil(item.children.length / 2)}, auto)` : undefined}
						>
							{#each item.children as child (child.title)}
								<li>{@render navigationLink(child, true)}</li>
							{/each}
						</ul>
					</NavigationMenu.Content>
				{:else}
					{@render navigationLink(item)}
				{/if}
			</NavigationMenu.Item>
		{/each}
	</NavigationMenu.List>
</NavigationMenu.Root>
