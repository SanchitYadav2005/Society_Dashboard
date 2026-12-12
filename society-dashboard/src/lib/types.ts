export type TransactionType = 'credit' | 'debit';

export type Period = `${number}-${number}`;

export type Category =
	| 'maintenance'
	| 'interest'
	| 'water'
	| 'electricity'
	| 'security'
	| 'repairs';

export interface Transaction {
	id: string;
	date: string; // YYYY-MM-DD
	description: string;
	category: Category;
	type: TransactionType;
	amount: number; // whole rupees, always positive
}

export interface Society {
	id: string;
	name: string;
	expectedMonthlyMaintenance: number;
}

export interface TransactionsResponse {
	society: Society;
	transactions: Transaction[];
}


export type TypeFilter = 'all' | TransactionType;

export interface Summary {
	collected: number;
	spent: number;
	balance: number;
	collectionRate: number; // percentage
}