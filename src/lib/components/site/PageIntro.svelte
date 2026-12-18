<script lang="ts">
	import { Typography } from '@memorycore/design';

	let {
		eyebrow,
		title,
		summary,
		status,
		displayTitle = false,
		compact = false
	}: {
		eyebrow?: string;
		title: string;
		summary?: string;
		status?: string;
		displayTitle?: boolean;
		compact?: boolean;
	} = $props();
</script>

<header class="page-intro" class:compact>
	{#if eyebrow}<Typography class="eyebrow" variant="muted">{eyebrow}</Typography
		>{/if}
	{#if displayTitle}
		<h1 class="display-title">
			<Typography class="title" variant="display">{title}</Typography>
		</h1>
	{:else}
		<Typography class="title" variant="h1">{title}</Typography>
	{/if}
	{#if summary}<Typography class="summary" variant="lead">{summary}</Typography
		>{/if}
	{#if status}<Typography class="status" variant="small">{status}</Typography
		>{/if}
</header>

<style>
	.page-intro {
		display: grid;
		gap: var(--mc-space-5);
		padding-block: clamp(var(--mc-space-7), 7vw, var(--mc-space-9));
	}
	.page-intro.compact {
		padding-bottom: var(--mc-space-7);
	}
	.page-intro :global(.mc-typography.title) {
		font-size: clamp(2.4rem, 7vw, 5.75rem);
		line-height: 1;
		overflow-wrap: anywhere;
	}
	.display-title {
		margin: 0;
	}

	.page-intro :global(.mc-typography.eyebrow),
	.page-intro :global(.mc-typography.status) {
		font-family: var(--mc-font-family-space-mono, monospace);
		font-size: 0.875rem;
	}

	.page-intro :global(.mc-typography.eyebrow) {
		color: var(--accent);
		text-transform: uppercase;
	}

	.page-intro :global(.mc-typography.summary) {
		font-size: clamp(1.125rem, 1.4vw, 1.375rem);
		line-height: 1.5;
		max-inline-size: 40rem;
	}

	.page-intro :global(.mc-typography.status) {
		border-inline-start: 2px solid currentColor;
		padding-inline-start: 0.75rem;
	}
</style>
