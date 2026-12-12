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
	class="h-full rounded-3xl border border-white/10 bg-white/5 p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/60 hover:shadow-lg hover:shadow-cyan-500/20 motion-reduce:transform-none"
>
	<p class="text-sm uppercase tracking-widest text-slate-400">{label}</p>
	<p class="mt-3 font-mono text-3xl font-semibold text-white">{format(shown.current)}</p>
</div>