import { error } from '@sveltejs/kit';
import { society, transactions } from '#lib/server/data.ts';
import type { TransactionsResponse } from '#lib/types.ts';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ params, url }) => {
	// Fake network delay so the loading state is visible
	await new Promise((resolve) => setTimeout(resolve, 800));

	// Lets us test the error state on purpose
	if (url.searchParams.has('fail')) error(500, 'Could not load transactions');
	if (params.id !== society.id) error(404, 'Society not found');

	const body: TransactionsResponse = { society, transactions };
	return Response.json(body);
};