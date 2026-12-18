<script lang="ts">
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
		<figure aria-hidden="true">
			<img
				src="/images/home/phaethon.webp"
				width="1328"
				height="1184"
				alt=""
				fetchpriority="high"
			/>
			<svg viewBox="0 0 500 450" fill="none" stroke="currentColor">
				<path
					d="M0 7h14M7 0v14M486 7h14M493 0v14M0 443h14M7 436v14M486 443h14M493 436v14"
				/>
				<circle cx="250" cy="225" r="189" stroke-opacity=".32" />
				<path d="M7 225h486" />
				<path d="M250 7v436" stroke-dasharray="2 5" stroke-opacity=".55" />
				<rect x="245" y="220" width="10" height="10" fill="currentColor" />
			</svg>
			<figcaption>Fig. 01 / Phaethon</figcaption>
		</figure>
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
				<Button appearance="link" href={resolve('/about')}
					>About MemoryCore</Button
				>
				<Button appearance="link" href={resolve('/community')}>Community</Button
				>
				<Button appearance="link" href={communityInvite.url} rel="external"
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
	h3,
	figure {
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
	figure {
		position: relative;
		aspect-ratio: 10/9;
		color: var(--accent);
	}
	figure img,
	figure svg {
		position: absolute;
		width: 100%;
		height: 100%;
		object-fit: contain;
	}
	figure img {
		filter: grayscale(1) contrast(1.15);
	}
	figcaption,
	.number,
	small {
		font: var(--mc-font-size-1) var(--mc-font-family-space-mono);
		letter-spacing: 0.045em;
		text-transform: uppercase;
	}
	figcaption {
		position: absolute;
		bottom: 0;
		left: var(--mc-space-6);
	}
	.index {
		border-top: var(--rule);
		display: grid;
		grid-template-columns: 1fr 3fr;
		padding-block: var(--mc-space-5) var(--mc-space-7);
	}
	h2,
	h3 {
		line-height: var(--mc-line-height-2);
		font-weight: var(--mc-font-weight-medium);
		letter-spacing: -0.04em;
	}
	h2 {
		font-size: var(--mc-font-size-section);
		padding-top: var(--mc-space-5);
	}
	.number {
		color: var(--accent);
		margin-right: var(--mc-space-4);
		vertical-align: top;
	}
	.entry {
		display: grid;
		grid-template-columns: 1fr 1.2fr auto auto;
		align-items: center;
		gap: var(--mc-space-5);
		padding-block: var(--mc-space-5);
		text-decoration: none;
	}
	.entry + .entry {
		border-top: var(--rule);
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
	.studio {
		display: grid;
		gap: var(--mc-space-5);
		padding-top: var(--mc-space-5);
	}
	@media (max-width: 60rem) {
		.index {
			grid-template-columns: 1fr;
			gap: var(--mc-space-4);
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
		figure {
			width: min(100%, 26rem);
			justify-self: center;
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
		.index {
			padding-bottom: var(--mc-space-5);
		}
	}
</style>
