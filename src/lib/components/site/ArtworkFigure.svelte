<script lang="ts">
	const plates = {
		home: { src: '/images/home/phaethon.webp', caption: 'Fig. 01 / Phaethon' },
		about: {
			src: '/images/about/reclining-figure.webp',
			caption: 'Fig. 02 / Icarus'
		},
		community: {
			src: '/images/community/falling-figure.webp',
			caption: 'Fig. 03 / Tantalus'
		}
	};
	let { page }: { page: keyof typeof plates } = $props();
</script>

<figure aria-hidden="true">
	<img
		class:mirrored={page === 'about'}
		class:inset={page === 'community'}
		src={plates[page].src}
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
	<figcaption>{plates[page].caption}</figcaption>
</figure>

<style>
	figure {
		margin: 0;
		align-self: center;
		width: 100%;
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
	figcaption {
		font: var(--mc-font-size-1) var(--mc-font-family-space-mono);
		letter-spacing: 0.045em;
		text-transform: uppercase;
		position: absolute;
		bottom: 0;
		left: var(--mc-space-6);
	}

	.mirrored {
		transform: scaleX(-1);
	}
	.inset {
		padding-block: var(--mc-space-5);
	}
	@media (max-width: 52rem) {
		figure {
			max-width: 26rem;
			justify-self: center;
		}
	}
</style>
