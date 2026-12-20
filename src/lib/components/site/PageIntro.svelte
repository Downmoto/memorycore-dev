<script lang="ts">
	import { Typography } from '@memorycore/design';

	let {
		title,
		summary,
		displayTitle = false,
		compact = false
	}: {
		title: string;
		summary?: string;
		displayTitle?: boolean;
		compact?: boolean;
	} = $props();
</script>

<header class="page-intro" class:compact>
	{#if displayTitle}
		<h1 class="display-title">
			<Typography class="title" variant="display">{title}</Typography>
		</h1>
	{:else}
		<Typography class="title" variant="h1">{title}</Typography>
	{/if}
	{#if summary}<Typography class="summary" variant="lead">{summary}</Typography
		>{/if}
</header>

<style>
	.page-intro {
		display: grid;
		gap: var(--mc-space-5);
		padding-block: var(--section-gap);
	}
	.page-intro.compact {
		padding-bottom: var(--mc-space-6);
	}
	.page-intro :global(.mc-typography.title) {
		font-size: clamp(2.4rem, 7vw, 5.75rem);
		line-height: 1;
		overflow-wrap: anywhere;
	}
	.display-title {
		margin: 0;
	}

	.page-intro :global(.mc-typography.summary) {
		font-size: clamp(1.125rem, 1.4vw, 1.375rem);
		line-height: 1.5;
		max-inline-size: 40rem;
	}
</style>
