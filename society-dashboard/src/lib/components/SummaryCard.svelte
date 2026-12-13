<script lang="ts">
	import { prefersReducedMotion, Tween } from 'svelte/motion';
	import { cubicOut } from 'svelte/easing';

	interface Props {
		label: string;
		value: number;
		format: (value: number) => string;
	}

	let { label, value, format }: Props = $props();

	const shown = new Tween(0, { easing: cubicOut });

	$effect(() => {
		shown.set(value, { duration: prefersReducedMotion.current ? 0 : 800 });
	});
</script>

<div
	class="h-full rounded-3xl border border-line bg-surface p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-lg motion-reduce:transform-none"
>
	<p class="text-sm uppercase tracking-widest text-primary">{label}</p>
	<p class="mt-3 font-mono text-3xl font-semibold text-ink">{format(shown.current)}</p>
</div>