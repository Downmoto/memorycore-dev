<script lang="ts">
	import { Typography } from '@memorycore/design';
	import type { Snippet } from 'svelte';

	let {
		id,
		label,
		title,

		children
	}: {
		id: string;
		label: string;
		title: string;

		children: Snippet;
	} = $props();
</script>

<section class="resource-section" {id} aria-labelledby={`${id}-heading`}>
	<div class="resource-rail">
		<Typography variant="small">{label}</Typography>
	</div>
	<div class="resource-section-body">
		<Typography variant="h2" id={`${id}-heading`}>{title}</Typography>
		{@render children()}
	</div>
</section>

<style>
	.resource-section {
		display: grid;
		grid-template-columns: 1fr 3fr;
		border-top: var(--rule);
		padding-block: var(--mc-space-7);
		gap: var(--mc-space-5);
	}
	.resource-rail :global(.mc-typography[data-variant]) {
		font: var(--mc-font-size-1) var(--mc-font-family-space-mono);
		color: var(--accent);
		text-transform: uppercase;
	}
	.resource-section-body {
		display: grid;
		min-width: 0;
		gap: var(--mc-space-5);
	}
	.resource-section-body :global(h2.mc-typography) {
		font-size: clamp(1.65rem, 3vw, 2.75rem);
	}
	@media (max-width: 44rem) {
		.resource-section {
			grid-template-columns: 100%;
		}
	}
</style>
