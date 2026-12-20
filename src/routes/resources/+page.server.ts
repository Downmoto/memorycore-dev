import { visibleResources } from '../../lib/content/resources.server';

export function load() {
	return {
		resources: visibleResources.map(
			({ title, metadata, publicationState }) => ({
				title,
				href: metadata.canonicalPath,
				publicationState
			})
		)
	};
}
