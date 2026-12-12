<script lang="ts">
	import type { Transaction } from '#lib/types.ts';
	import { formatCurrency } from '#lib/utils.ts';

	let { transactions }: { transactions: Transaction[] } = $props();
</script>

{#if transactions.length === 0}
	<p class="rounded-2xl border border-white/10 p-8 text-center text-slate-400">
		No transactions match these filters.
	</p>
{:else}
	<div class="overflow-x-auto rounded-2xl border border-white/10">
		<table class="w-full min-w-xl text-left text-sm">
			<thead class="bg-white/5 text-xs uppercase tracking-widest text-slate-400">
				<tr>
					<th class="px-4 py-3">Date</th>
					<th class="px-4 py-3">Description</th>
					<th class="px-4 py-3">Category</th>
					<th class="px-4 py-3">Type</th>
					<th class="px-4 py-3 text-right">Amount</th>
				</tr>
			</thead>
			<tbody class="divide-y divide-white/5">
				{#each transactions as t (t.id)}
					<tr class="hover:bg-white/5">
						<td class="px-4 py-3 font-mono whitespace-nowrap text-slate-400">{t.date}</td>
						<td class="px-4 py-3">{t.description}</td>
						<td class="px-4 py-3 capitalize">{t.category}</td>
						<td class="px-4 py-3 capitalize {t.type === 'credit' ? 'text-emerald-400' : 'text-rose-400'}">
							{t.type}
						</td>
						<td class="px-4 py-3 text-right font-mono">{formatCurrency(t.amount)}</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
{/if}