<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { prefersReducedMotion } from 'svelte/motion';
	import { fly } from 'svelte/transition';
	import FilterBar from '#lib/components/FilterBar.svelte';
	import SummaryCard from '#lib/components/SummaryCard.svelte';
	import TransactionTable from '#lib/components/TransactionTable.svelte';
	import { TransactionsStore } from '#lib/transactions.svelte.ts';
	import type { Period, TypeFilter } from '#lib/types.ts';
	import {
		calculateSummary,
		filterByPeriod,
		filterByType,
		formatCurrency,
		getPeriods
	} from '#lib/utils.ts';

	const store = new TransactionsStore();
	let failOnce = page.url.searchParams.has('fail');

	let selected = $state<Period>();
	let type = $state<TypeFilter>('all');

	const data = $derived(store.state.status === 'success' ? store.state.data : null);
	const periods = $derived(getPeriods(data?.transactions ?? []));
	const period = $derived(selected ?? periods[0]);
	const monthly = $derived(filterByPeriod(data?.transactions ?? [], period));
	const visible = $derived(filterByType(monthly, type));
	const summary = $derived(
		calculateSummary(monthly, data?.society.expectedMonthlyMaintenance ?? 0)
	);
	const cards = $derived([
		{ label: 'Collected', value: summary.collected, format: formatCurrency },
		{ label: 'Spent', value: summary.spent, format: formatCurrency },
		{ label: 'Balance', value: summary.balance, format: formatCurrency },
		{
			label: 'Collection rate',
			value: summary.collectionRate,
			format: (n: number) => `${n.toFixed(1)}%`
		}
	]);

	const duration = $derived(prefersReducedMotion.current ? 0 : 500);

	function load(): void {
		const query = failOnce ? '?fail=1' : '';
		failOnce = false;
		store.load(`/api/society/green-heights/transactions${query}`);
	}

	onMount(load);
</script>

<main class="min-h-screen bg-page text-ink scheme-light">
	<div class="mx-auto max-w-6xl space-y-8 px-4 py-14">
		<header>
			<p class="text-sm uppercase tracking-[0.3em] text-primary">Maintenance transparency</p>
			<h1 class="mt-3 pb-2 text-5xl font-bold tracking-tight text-ink sm:text-7xl">
				{data?.society.name ?? 'Dashboard'}
			</h1>
			<div class="h-1.5 w-24 rounded-full bg-highlight"></div>
		</header>

		{#if store.state.status === 'loading'}
			<div role="status" aria-label="Loading" class="animate-pulse space-y-8">
				<div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
					{#each [1, 2, 3, 4] as n (n)}
						<div class="h-36 rounded-3xl bg-tint"></div>
					{/each}
				</div>
				<div class="h-64 rounded-2xl bg-tint"></div>
			</div>
		{:else if store.state.status === 'error'}
			<div role="alert" class="rounded-2xl border border-rose-300 bg-surface p-8 text-center">
				<p>{store.state.message}</p>
				<button
					type="button"
					class="mt-4 cursor-pointer rounded-full bg-highlight px-5 py-2 font-medium text-ink hover:bg-highlight-strong"
					onclick={load}
				>
					Retry
				</button>
			</div>
		{:else}
			<FilterBar {periods} {period} bind:type onPeriodChange={(value) => (selected = value)} />

			<section class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
				{#each cards as card, i (card.label)}
					<div in:fly|global={{ y: 24, duration, delay: i * 100 }}>
						<SummaryCard {...card} />
					</div>
				{/each}
			</section>

			<div in:fly|global={{ y: 24, duration, delay: 400 }}>
				<TransactionTable transactions={visible} />
			</div>
		{/if}
	</div>
</main>