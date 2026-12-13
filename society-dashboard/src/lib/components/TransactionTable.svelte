<script lang="ts">
	import type { Transaction } from '#lib/types.ts';
	import { formatCurrency } from '#lib/utils.ts';

	let { transactions }: { transactions: Transaction[] } = $props();
</script>

{#if transactions.length === 0}
	<p class="rounded-2xl border border-line bg-surface p-8 text-center text-primary">
		No transactions match these filters.
	</p>
{:else}
	<div class="overflow-x-auto rounded-2xl border border-line bg-surface shadow-sm">
		<table class="w-full min-w-xl text-left text-base">
			<thead class="bg-tint text-xs uppercase tracking-widest text-ink">
				<tr>
					<th class="px-4 py-4">Date</th>
					<th class="px-4 py-4">Description</th>
					<th class="px-4 py-4">Category</th>
					<th class="px-4 py-4">Type</th>
					<th class="px-4 py-4 text-right">Amount</th>
				</tr>
			</thead>
			<tbody class="divide-y divide-tint">
				{#each transactions as t (t.id)}
					<tr class="transition-colors hover:bg-hover">
						<td class="px-4 py-4 font-mono whitespace-nowrap text-primary">{t.date}</td>
						<td class="px-4 py-4">{t.description}</td>
						<td class="px-4 py-4 capitalize">{t.category}</td>
						<td class="px-4 py-4 capitalize {t.type === 'credit' ? 'text-primary' : 'text-rose-700'}">
							{t.type}
						</td>
						<td class="px-4 py-4 text-right font-mono">{formatCurrency(t.amount)}</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
{/if}