<script lang="ts">
	import ArtworkFigure from '../lib/components/site/ArtworkFigure.svelte';
	import ArrowRightIcon from 'phosphor-svelte/lib/ArrowRightIcon';
	import { resolve } from '$app/paths';
	import { Button, Typography } from '@memorycore/design';
	import PageMetadata from '../lib/components/site/PageMetadata.svelte';
	import { libraries, tools } from '../lib/content/catalogue';
	import { communityInvite } from '../lib/content/external-destinations';
	import { site } from '../lib/content/site';

	const descriptions: Record<string, string> = {
		dithertool: 'Image effects',
		aetheltool: 'Text generation',
		ditherlib: 'Image processing in Rust',
		aethellib: 'Rule-based text generation in Rust'
	};
	const structuredData = {
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'WebSite',
				'@id': `${site.canonicalOrigin}/#website`,
				url: `${site.canonicalOrigin}/`,
				name: site.name,
				description: site.metadata.description,
				publisher: { '@id': `${site.canonicalOrigin}/#organization` }
			},
			{
				'@type': 'Organization',
				'@id': `${site.canonicalOrigin}/#organization`,
				name: site.name,
				url: `${site.canonicalOrigin}/`,
				sameAs: [
					'https://github.com/Downmoto',
					'https://www.youtube.com/@MemoryCoreDev'
				]
			}
		]
	};
</script>

<PageMetadata metadata={site.metadata} {structuredData} />

<div class="page-shell">
	<section class="hero" aria-labelledby="headline">
		<div class="intro">
			<h1 id="headline">
				<Typography variant="display" class="headline"
					>Creative tools<br />for unusual work</Typography
				>
			</h1>
			<Typography variant="lead" class="dek"
				>MemoryCore builds software for image effects and text generation, along
				with the open-source libraries behind it.</Typography
			>
			<div class="actions">
				<Button href={resolve('/tools')} size="large"
					>Explore tools
					{#snippet trailingIcon()}<ArrowRightIcon
							aria-hidden="true"
						/>{/snippet}
				</Button>
				<Button href={resolve('/libraries')} appearance="link"
					>View libraries</Button
				>
			</div>
		</div>
		<ArtworkFigure page="home" />
	</section>
	{#each [{ title: 'Tools', entries: tools }, { title: 'Libraries', entries: libraries }] as group, i (group.title)}
		<section class="index">
			<h2><span class="number">0{i + 1}</span>{group.title}</h2>
			<div>
				{#each group.entries as entry (entry.id)}
					<a class="entry" href={resolve(entry.metadata.canonicalPath)}>
						<h3>{entry.name}</h3>
						<span>{descriptions[entry.id] ?? entry.summary}</span><small
							>{'status' in entry
								? entry.status === 'planned'
									? 'Planned'
									: 'In development'
								: entry.maturity === 'stable'
									? 'Stable'
									: 'Pre-release'}</small
						>
						<ArrowRightIcon size={22} aria-hidden="true" />
					</a>
				{/each}
			</div>
		</section>
	{/each}
	<section class="index">
		<h2><span class="number">03</span>Studio</h2>
		<div class="studio">
			<Typography variant="lead"
				>Arad Fadaei leads MemoryCore, an independent creative software studio.</Typography
			>
			<div class="actions">
				<Button appearance="secondary" href={resolve('/about')}
					>About MemoryCore</Button
				>
				<Button appearance="secondary" href={resolve('/community')}
					>Community</Button
				>
				<Button appearance="primary" href={communityInvite.url} rel="external"
					>Join Discord</Button
				>
			</div>
		</div>
	</section>
</div>

<style>
	.hero {
		display: grid;
		grid-template-columns: 53% 47%;
		align-items: center;
		padding-block: clamp(var(--mc-space-7), 5vw, var(--mc-space-9));
	}
	h1,
	h2,
	h3 {
		margin: 0;
	}
	.intro :global(.mc-typography.headline) {
		display: block;
		font-size: clamp(2rem, 6vw, 5.25rem);
		line-height: 1;
		letter-spacing: -0.068em;
	}
	.intro :global(.mc-typography.dek),
	.studio :global(.mc-typography) {
		max-width: 43ch;
		color: var(--mc-colour-text-secondary);
		font-size: clamp(1rem, 1.42vw, 1.25rem);
		line-height: var(--mc-line-height-5);
	}
	.intro :global(.mc-typography.dek) {
		margin-block: var(--mc-space-5) var(--mc-space-6);
	}
	.actions {
		display: flex;
		gap: var(--mc-space-5);
		flex-wrap: wrap;
		align-items: center;
		font-size: var(--mc-font-size-2);
		font-weight: var(--mc-font-weight-medium);
	}
	.number,
	small {
		font: var(--mc-font-size-1) var(--mc-font-family-space-mono);
		letter-spacing: 0.045em;
		text-transform: uppercase;
	}
	.index {
		display: grid;
		grid-template-columns: 1fr 3fr;
		padding-block: var(--mc-space-4);
	}
	h2,
	h3 {
		line-height: var(--mc-line-height-2);
		font-weight: var(--mc-font-weight-medium);
		letter-spacing: -0.04em;
	}
	h2 {
		font-size: var(--mc-font-size-section);
		padding-top: var(--mc-space-3);
	}
	.number {
		color: var(--accent);
		margin-right: var(--mc-space-4);
		vertical-align: top;
	}
	.entry {
		display: grid;
		grid-template-columns: 1fr 1.3fr 8rem auto;
		align-items: center;
		gap: var(--mc-space-5);
		padding-block: var(--mc-space-3);
		text-decoration: none;
	}
	h3 {
		font-size: clamp(1.5rem, 2.65vw, 2.5rem);
	}
	.entry span,
	small {
		color: var(--mc-colour-text-secondary);
	}
	.entry:hover,
	.entry:focus-visible {
		color: var(--accent);
	}
	.studio .actions {
		gap: var(--mc-space-3);
	}
	.studio {
		display: grid;
		gap: var(--mc-space-5);
		padding-top: var(--mc-space-3);
	}
	@media (max-width: 32rem) {
		.studio .actions {
			display: grid;
			grid-template-columns: 1fr;
		}
	}
	@media (max-width: 60rem) {
		.index {
			grid-template-columns: 1fr;
			gap: var(--mc-space-2);
		}
		h2 {
			padding-top: 0;
		}
	}
	@media (max-width: 46rem) {
		.hero {
			grid-template-columns: 100%;
			gap: var(--mc-space-7);
		}
		.intro :global(.mc-typography.headline) {
			font-size: 11vw;
		}
		.actions {
			gap: var(--mc-space-4);
		}
		.entry {
			grid-template-columns: 1fr auto;
			gap: var(--mc-space-2);
		}
		.entry :global(svg) {
			grid-column: 2;
			grid-row: 1;
		}
		.entry span,
		small {
			grid-column: 1/-1;
		}
	}
</style>
