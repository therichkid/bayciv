<script lang="ts">
	import FacebookIcon from '#lib/components/images/facebook-icon.svelte';
	import InstagramIcon from '#lib/components/images/instagram-icon.svelte';
	import TelephoneAnchor from '#lib/components/telephone-anchor.svelte';
	import * as NavigationMenu from '#lib/components/ui/navigation-menu/index.js';
	import { navigationMenuTriggerStyle } from '#lib/components/ui/navigation-menu/navigation-menu-trigger.svelte';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { Mail, MapPin, Phone, UserShield } from '@lucide/svelte';
	import { footerNavigation, getNavigationLinkState } from './navigation/navigation.js';
	import { Separator } from './ui/separator';

	const currentYear = new Date().getFullYear();
</script>

<footer class="mt-8 bg-linear-to-b from-secondary/0 to-secondary/90 px-4 text-secondary-foreground sm:px-8 lg:px-12">
	<div class="my-8 flex flex-col items-start gap-6 text-sm sm:flex-row sm:justify-center sm:gap-16">
		<div class="flex flex-col gap-4">
			<div class="flex items-center gap-2">
				<MapPin size={22} />
				<p>
					Bayerischer Cochlea Implantat Verband e.V.<br />
					Arberweg 28<br />
					85748 Garching
				</p>
			</div>

			<div class="flex items-center gap-2">
				<Phone size={22} aria-hidden="true" />
				<TelephoneAnchor phone="+49 (0) 89 215 48 528" />
			</div>

			<div class="flex items-center gap-2">
				<Mail size={22} />
				<span>info(at)bayciv.de</span>
			</div>
		</div>

		<div class="flex flex-col gap-4">
			<div class="flex items-center gap-2">
				<InstagramIcon size={22} />
				<a href="https://www.instagram.com/bayciv" target="_blank" rel="noopener noreferrer" class="underline">
					@bayciv
				</a>
			</div>
			<div class="flex items-center gap-2">
				<FacebookIcon size={22} />
				<a href="https://www.facebook.com/bayciv" target="_blank" rel="noopener noreferrer" class="underline">
					/bayciv
				</a>
			</div>
		</div>
	</div>

	<div class="mt-8 mb-4">
		<Separator />
	</div>

	<div class="mb-8 flex flex-col items-center gap-4">
		<NavigationMenu.Root>
			<NavigationMenu.List class="flex-wrap">
				{#each footerNavigation as item (item.path)}
					{@const href = resolve(item.path)}
					{@const { current, active } = getNavigationLinkState(href, page.url)}

					<NavigationMenu.Item>
						<NavigationMenu.Link {active}>
							{#snippet child()}
								<a
									{href}
									aria-current={current ? 'page' : undefined}
									class={navigationMenuTriggerStyle({ class: active ? 'bg-accent text-accent-foreground' : '' })}
								>
									{item.title}
								</a>
							{/snippet}
						</NavigationMenu.Link>
					</NavigationMenu.Item>
				{/each}
				<NavigationMenu.Item>
					<NavigationMenu.Link>
						{#snippet child()}
							<a
								href="https://admin.bayciv.de/wp-admin/"
								target="_blank"
								rel="noopener noreferrer"
								aria-label="WordPress-Administration"
								class={navigationMenuTriggerStyle()}
							>
								<UserShield size={18} aria-hidden="true" />
							</a>
						{/snippet}
					</NavigationMenu.Link>
				</NavigationMenu.Item>
			</NavigationMenu.List>
		</NavigationMenu.Root>

		<p class="text-center text-sm">
			© {currentYear} − Bayerischer Cochlea Implantat Verband e.V.
		</p>
	</div>
</footer>
