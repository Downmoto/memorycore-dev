<script lang="ts">
	import type { Snippet } from 'svelte';

	let { children }: { children: Snippet } = $props();
</script>

<div class="resource-surface">{@render children()}</div>

<style>
	.resource-surface {
		--resource-line: var(--line);
		--resource-black: var(--mc-colour-text-primary);
		--resource-cream: var(--mc-colour-background);
		--resource-blue: var(--accent);
		overflow-wrap: anywhere;
	}
</style>
