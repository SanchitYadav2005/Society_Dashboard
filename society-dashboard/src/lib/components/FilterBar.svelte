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
					? 'border-highlight bg-highlight font-medium text-ink'
					: 'border-line bg-surface text-ink hover:border-accent hover:bg-hover'}"
				onclick={() => onPeriodChange(option)}
			>
				{formatPeriod(option)}
			</button>
		{/each}
	</div>

	<div class="flex rounded-full border border-line bg-surface p-1">
		{#each types as option (option)}
			<button
				type="button"
				aria-pressed={type === option}
				class="cursor-pointer rounded-full px-5 py-2.5 text-base capitalize transition {type === option
					? 'bg-highlight font-medium text-ink'
					: 'text-ink hover:bg-hover'}"
				onclick={() => (type = option)}
			>
				{option}
			</button>
		{/each}
	</div>
</div>