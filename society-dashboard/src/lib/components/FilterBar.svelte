<script lang="ts">
	import type { Period, TypeFilter } from '#lib/types.ts';
	import { formatPeriod } from '#lib/utils.ts';

	interface Props {
		periods: Period[];
		period: Period;
		type: TypeFilter;
		onPeriodChange: (period: Period) => void;
	}

	let { periods, period, type = $bindable(), onPeriodChange }: Props = $props();

	const types: TypeFilter[] = ['all', 'credit', 'debit'];
</script>

<div class="flex flex-wrap items-center justify-between gap-3">
<div role="group" aria-label="Month" class="flex w-full gap-2 overflow-x-auto sm:hidden">
	{#each periods as option (option)}
		<button
			type="button"
			aria-pressed={period === option}
			class="flex-1 cursor-pointer rounded-2xl border px-4 py-3 text-base whitespace-nowrap transition {period ===
			option
				? 'border-cyan-400 bg-cyan-400/15 font-medium text-cyan-300'
				: 'border-white/10 text-slate-400'}"
			onclick={() => onPeriodChange(option)}
		>
			{formatPeriod(option)}
		</button>
	{/each}
</div>
	<label class="group relative block w-full sm:w-64">
	<span class="sr-only">Month</span>
	<select
		class="w-full cursor-pointer appearance-none rounded-2xl border border-cyan-400/30 bg-slate-900 bg-none py-3.5 pr-12 pl-5 text-lg font-medium text-white shadow-lg shadow-cyan-500/10 transition hover:border-cyan-400 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-400/20 focus:outline-none"
		value={period}
		onchange={(e) => onPeriodChange(e.currentTarget.value as Period)}
	>
		{#each periods as option (option)}
			<option value={option}>{formatPeriod(option)}</option>
		{/each}
	</select>

	<svg
		aria-hidden="true"
		viewBox="0 0 20 20"
		fill="none"
		stroke="currentColor"
		stroke-width="2"
		class="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-cyan-400 transition-transform group-focus-within:rotate-180"
	>
		<path d="M5 7.5l5 5 5-5" stroke-linecap="round" stroke-linejoin="round" />
	</svg>
</label>

	<div class="flex rounded-full border border-white/10 p-1">
		{#each types as option (option)}
			<button
				type="button"
				aria-pressed={type === option}
				class="cursor-pointer rounded-full px-4 py-1.5 text-sm capitalize {type === option
					? 'bg-cyan-400 font-medium text-slate-950'
					: 'text-slate-400 hover:text-white'}"
				onclick={() => (type = option)}
			>
				{option}
			</button>
		{/each}
	</div>
</div>