import { error } from '@sveltejs/kit';
import { visibleResources } from '../../../lib/content/resources.server';
import type { EntryGenerator, PageServerLoad } from './$types';

export const entries: EntryGenerator = () =>
	visibleResources.map(({ reference }) => ({ reference }));

export const load: PageServerLoad = ({ params }) => {
	const resource = visibleResources.find(
		({ reference }) => reference === params.reference
	);
	if (!resource) error(404, 'Resource not found');
	return { resource };
};
