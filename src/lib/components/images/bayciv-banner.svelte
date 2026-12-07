<script lang="ts">
	const id = $props.id();
	const gradientId = id + '-gradient';
	const shapeId = id + '-shape';
	const clipId = id + '-clip';

	let { compact = false } = $props();
</script>

<div
	class={compact
		? 'pointer-events-none absolute inset-0 flex items-center overflow-hidden lg:hidden'
		: 'relative flex max-h-32 w-full items-center overflow-hidden'}
>
	<svg
		aria-hidden="true"
		class="h-auto min-h-full w-full"
		xmlns="http://www.w3.org/2000/svg"
		xml:space="preserve"
		width="728.31"
		height="117.93"
		preserveAspectRatio="none"
		viewBox="0 0 728.31 117.93"
	>
		<linearGradient id={gradientId} x1="-17.61" x2="750.93" y1="63.77" y2="63.77" gradientUnits="userSpaceOnUse">
			<stop offset="0" stop-color="#b81c1b" /><stop offset=".13" stop-color="#c2311a" /><stop
				offset=".38"
				stop-color="#d55215"
			/><stop offset=".62" stop-color="#e46b0c" /><stop offset=".83" stop-color="#ed7a01" /><stop
				offset="1"
				stop-color="#f07f00"
			/>
		</linearGradient><path fill={'url(#' + gradientId + ')'} d="M-17.61-20.13h768.54v167.79H-17.61z" /><defs>
			<path id={shapeId} d="M3.03-146.18h371.03v524.75H3.03z" />
		</defs><clipPath id={clipId}><use href={'#' + shapeId} overflow="visible" /></clipPath><g
			fill="#3a2e87"
			fill-rule="evenodd"
			clip-rule="evenodd"
		>
			<path
				d="M74.55 72.14h7.82v8.35h-7.82z"
				clip-path={'url(#' + clipId + ')'}
				transform="rotate(-42.5 78.47 76.32)"
			/><path d="m278.46-9.15-5.76 5.29-5.64-6.16 5.77-5.28z" clip-path={'url(#' + clipId + ')'} /><path
				d="M105.01 28.15h7.83v8.35h-7.83z"
				clip-path={'url(#' + clipId + ')'}
				transform="rotate(-42.5 108.93 32.32)"
			/><path
				d="M64.18 49.56H72v8.35h-7.82z"
				clip-path={'url(#' + clipId + ')'}
				transform="rotate(-42.52 68.09 53.73)"
			/><path
				d="M99.61 52.26h7.82v8.35h-7.82z"
				clip-path={'url(#' + clipId + ')'}
				transform="rotate(-42.5 103.51 56.43)"
			/><path
				d="M153.14 140.61h7.83v8.35h-7.83z"
				clip-path={'url(#' + clipId + ')'}
				transform="rotate(-42.5 157.06 144.78)"
			/><path
				d="M101.39 85.59h7.82v8.35h-7.82z"
				clip-path={'url(#' + clipId + ')'}
				transform="rotate(-42.5 105.3 89.77)"
			/><path d="m93.56 93.27-5.77 5.28-5.64-6.15 5.77-5.29z" clip-path={'url(#' + clipId + ')'} /><path
				d="M235.64 11.08c-7.21-15.34-19.21-27.97-34.8-32.41-16.07-4.87-29.38-.3-41.62 10.07-6.71 7.73-10.43 18.89-9.47 28.79 2.47 15.83 9.94 24.47 18.71 27.34 4.32 1.56 7.2.83 10.8-1.44 7.21-6.21-.97-16.07-2.88-17.99-11.12-14.23 3.67-31.41 19.6-24.4 22.56 8.9 28.52 34.51 16.12 58.73-6.51 12.73-18.33 21.3-33.9 23.26-11.37 1.44-24.82.14-39.24-9.37l-14.4 15.83c22.3 16.25 51.23 18.1 73.3 9.97 22.91-8.44 38-25.95 41.42-48.41 1.82-11.98 2.8-25.4-3.64-39.97m-22.95 69.53-5.64-6.15 5.77-5.28 5.63 6.15z"
				clip-path={'url(#' + clipId + ')'}
			/><path
				d="M255.48-17.19c-13.82-22.68-35.16-33.72-62.06-36.79-27.4-.57-51.48 11.5-64.89 31.5-12.51 18.7-17.24 43.32-4.03 68.08 12.36 25.47 38.17 33.66 64.29 25.17 15.45-8.92 22.13-21.48 20.58-36.94-1.6-9.2-5.66-22.79-17.33-25.92-5.41-1.74-13.01-.96-13.78 6.34-.6 3.34 1.8 5.94 3.8 8.67 3.06 4.2 4.09 8.24 5.11 11.32.33 6.74-2.94 13.01-6.54 15.37-13.43 8.75-30.19-5.25-34.05-15.29-9.94-18.54-6.03-37.2 4.6-49.27 14.55-16.54 41.7-22 63.1-9.6C232.01-11.63 239.85-.5 243.2 9.8c6.8 15.46 7.29 30.01 4.91 44.16-8 29.32-27.88 49.7-57.88 56.9-21.53 5.5-45.85 2.76-72.6-12.75l-13.25 15.2q24.03 19.87 57.89 22.08c13.15 0 35.04-1.68 48.97-7.89 33.25-14.87 59.75-45.08 60.91-83.35.62-20.52-2.57-40.89-16.68-61.33m-125.7 55.13-5.64-6.16 5.77-5.28 5.64 6.15zm70.52 8.93-5.77 5.3L188.9 46l5.77-5.3zm-13.86-22.45 5.77-5.28 5.64 6.15-5.77 5.28zM174.91-37.6l-5.64-6.16 5.77-5.28 5.64 6.15zm62.3 21.58-5.64-6.15 5.77-5.29 5.64 6.16zm-65.73 147.66-5.64-6.15 5.77-5.29 5.64 6.16zm72.8-137.09 5.77-5.28 5.64 6.15L249.92.7zm11.06 22.32-5.64-6.15 5.77-5.29 5.64 6.16z"
				clip-path={'url(#' + clipId + ')'}
			/>
		</g>
	</svg>
	{#if !compact}
		<div class="absolute inset-y-0 right-40 border-l-2 border-l-white pl-4 text-6xl font-bold text-white select-none">
			<p>Bayerischer Cochlea</p>
			<p>Implantat Verband e.V.</p>
		</div>
	{/if}
</div>
