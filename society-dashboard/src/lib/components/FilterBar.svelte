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
	<div role="group" aria-label="Month" class="flex w-full gap-2 overflow-x-auto sm:w-auto">
		{#each periods as option (option)}
			<button
				type="button"
				aria-pressed={period === option}
				class="flex-1 cursor-pointer rounded-2xl border px-5 py-3 text-base whitespace-nowrap transition {period ===
				option
					? 'border-cyan-400 bg-cyan-400/15 font-medium text-cyan-300'
					: 'border-white/10 text-slate-400 hover:border-cyan-400/50 hover:text-white'}"
				onclick={() => onPeriodChange(option)}
			>
				{formatPeriod(option)}
			</button>
		{/each}
	</div>

	<div class="flex rounded-full border border-white/10 p-1">
		{#each types as option (option)}
			<button
				type="button"
				aria-pressed={type === option}
				class="cursor-pointer rounded-full px-5 py-2.5 text-base capitalize {type === option
					? 'bg-cyan-400 font-medium text-slate-950'
					: 'text-slate-400 hover:text-white'}"
				onclick={() => (type = option)}
			>
				{option}
			</button>
		{/each}
	</div>
</div>