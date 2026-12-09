<script lang="ts">
	import { cn } from '#lib/utils.js';
	import type { HTMLAnchorAttributes } from 'svelte/elements';

	interface Props extends Omit<HTMLAnchorAttributes, 'href' | 'children'> {
		phone: string;
	}

	let { phone, class: className, ...restProps }: Props = $props();
	let number = $derived(
		phone
			.trim()
			.replace(/^(\+[\d\s-]+)\(0\)/, '$1')
			.replace(/[^+\d]/g, ''),
	);
</script>

<a {...restProps} href={`tel:${number}`} class={cn('underline', className)}>{phone}</a>
