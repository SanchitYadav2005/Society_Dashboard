import type { Period, Summary, Transaction, TypeFilter } from '#lib/types.ts';

export function getPeriod(date: string): Period {
	return date.slice(0, 7) as Period;
}

// Unique months, newest first
export function getPeriods(transactions: Transaction[]): Period[] {
	const unique = new Set(transactions.map((t) => getPeriod(t.date)));
	return [...unique].sort().reverse();
}

export function filterByPeriod(transactions: Transaction[], period: Period): Transaction[] {
	return transactions.filter((t) => getPeriod(t.date) === period);
}

export function filterByType(transactions: Transaction[], filter: TypeFilter): Transaction[] {
	if (filter === 'all') return transactions;
	return transactions.filter((t) => t.type === filter);
}

export function calculateSummary(transactions: Transaction[], expected: number): Summary {
	let collected = 0;
	let spent = 0;
	let maintenance = 0;

	for (const t of transactions) {
		if (t.type === 'debit') {
			spent += t.amount;
		} else {
			collected += t.amount;
			if (t.category === 'maintenance') maintenance += t.amount;
		}
	}

	return {
		collected,
		spent,
		balance: collected - spent,
		collectionRate: expected > 0 ? (maintenance / expected) * 100 : 0
	};
}

export function formatCurrency(amount: number): string {
	return new Intl.NumberFormat('en-IN', {
		style: 'currency',
		currency: 'INR',
		maximumFractionDigits: 0
	}).format(amount);
}

export function formatPeriod(period: Period): string {
	return new Intl.DateTimeFormat('en-IN', {
		month: 'short',
		year: 'numeric',
		timeZone: 'UTC'
	}).format(new Date(`${period}-01`));
}