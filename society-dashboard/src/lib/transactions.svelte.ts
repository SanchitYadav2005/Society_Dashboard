import type { TransactionsResponse } from '#lib/types.ts';

export type LoadState =
	| { status: 'loading' }
	| { status: 'error'; message: string }
	| { status: 'success'; data: TransactionsResponse };

export class TransactionsStore {
	state = $state.raw<LoadState>({ status: 'loading' });

	async load(url: string): Promise<void> {
		this.state = { status: 'loading' };

		try {
			const response = await fetch(url);
			if (!response.ok) throw new Error(`Request failed (${response.status})`);

			const data = (await response.json()) as TransactionsResponse;
			this.state = { status: 'success', data };
		} catch (error) {
			const message = error instanceof Error ? error.message : 'Something went wrong';
			this.state = { status: 'error', message };
		}
	}
}