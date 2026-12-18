<script lang="ts">
	import { Button, Typography } from '@memorycore/design';
	import PageIntro from '../../lib/components/site/PageIntro.svelte';
	import ResourceSection from '../../lib/components/resources/ResourceSection.svelte';
	import ResourceSurface from '../../lib/components/resources/ResourceSurface.svelte';
	import PageMetadata from '../../lib/components/site/PageMetadata.svelte';
	import { pages } from '../../lib/content/pages';
	import { resources } from '../../lib/content/resources';

	const publishedResources = resources.filter(
		({ publicationState }) => publicationState === 'published'
	);
	const previewResource = resources.find(
		({ publicationState }) => publicationState === 'preview'
	);

	const packetParts = [
		{
			index: '01',
			name: 'Files',
			description: 'Scripts and original production assets'
		},
		{
			index: '02',
			name: 'Citations',
			description: 'Direct citations for claims and definitions'
		},
		{
			index: '03',
			name: 'Research',
			description: 'Research that shaped the finished work'
		},
		{
			index: '04',
			name: 'Rights',
			description: 'Item-level licences and attribution'
		}
	] as const;
</script>

<PageMetadata metadata={pages.resources.metadata} />

<div class="page-shell resources-page">
	<ResourceSurface>
		<PageIntro
			title={pages.resources.name}
			summary={pages.resources.summary}
			eyebrow={String(publishedResources.length).padStart(2, '0') +
				' available resources'}
			displayTitle
		/>
		<ResourceSection
			id="archive-status"
			label="Archive / 000"
			title={previewResource
				? 'Preview the Resource system'
				: 'The archive is empty'}
		>
			<div class="empty-copy">
				{#if previewResource}
					<Typography variant="p"
						>This catalogue item demonstrates the full Resource page before the
						first video packet is ready for release.</Typography
					>
					<Button
						appearance="primary"
						size="large"
						href={previewResource.metadata.canonicalPath}
						>Open {previewResource.title}</Button
					>
				{:else}
					<Typography variant="p"
						>Resources will appear here when a MemoryCore video has a complete
						reviewed source packet, cleared assets, and dependable downloads.</Typography
					>
				{/if}
				<Typography variant="p">
					Each published Resource will identify its files, sources, rights,
					revisions, and genuine relationships to MemoryCore work.
				</Typography>
			</div>

			<div class="packet-grid" aria-label="Contents of a Resource packet">
				{#each packetParts as part (part.index)}
					<article class="packet-part">
						<Typography class="packet-index" variant="small"
							>{part.index} · {part.name}</Typography
						>
						<Typography variant="p">{part.description}</Typography>
					</article>
				{/each}
			</div>
		</ResourceSection>
	</ResourceSurface>
</div>

<style>
	.empty-copy {
		display: grid;
		min-width: 0;
		font-size: clamp(1rem, 1.4vw, 1.25rem);
		gap: var(--mc-space-4);
		line-height: 1.5;
		max-inline-size: 44rem;
	}

	.packet-grid {
		background: var(--resource-line);
		border: var(--mc-border-width-default) solid var(--resource-line);
		display: grid;
		min-width: 0;
		gap: var(--mc-border-width-default);
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 11rem), 1fr));
	}

	.packet-part {
		background: var(--resource-cream);
		display: flex;
		flex-direction: column;
		gap: var(--mc-space-4);
		justify-content: space-between;
		padding: var(--mc-space-4);
	}

	.packet-part :global(.mc-typography.packet-index) {
		font: var(--mc-font-size-1) var(--mc-font-family-space-mono);
		color: var(--accent);
		text-transform: uppercase;
	}
	.empty-copy :global(.mc-button) {
		justify-self: start;
		max-width: 100%;
		white-space: normal;
	}
</style>
