<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { Button, Logo, Menu, MenuItem, Typography } from '@memorycore/design';
	import { onMount } from 'svelte';
	import { site } from '../../content/site';

	let { darkTheme = true }: { darkTheme?: boolean } = $props();
	let enhanced = $state(false);

	onMount(() => {
		enhanced = true;
	});

	function isCurrent(href: string): boolean {
		return (
			page.url.pathname === href || page.url.pathname.startsWith(`${href}/`)
		);
	}
</script>

<header class="site-header page-shell">
	<Button
		appearance="link"
		class="site-identity"
		href={resolve('/')}
		aria-label="MemoryCore home"
		><Logo
			appearance={darkTheme ? 'inverse' : 'default'}
			alt=""
			class="site-logo"
		/></Button
	>
	<nav class="desktop-navigation" aria-label="Primary">
		<div class="primary-links">
			{#each site.navigation.filter((item) => !item.prominent) as item (item.href)}
				<Button
					appearance="link"
					href={resolve(item.href)}
					aria-current={isCurrent(item.href) ? 'page' : undefined}
					>{item.label}</Button
				>
			{/each}
		</div>
		{#each site.navigation.filter((item) => item.prominent) as item (item.href)}
			<Button
				appearance="link"
				class="prominent-link"
				href={resolve(item.href)}
				aria-current={isCurrent(item.href) ? 'page' : undefined}
				>{item.label}</Button
			>
		{/each}
	</nav>
	<div class="mobile-navigation">
		{#if enhanced}
			<nav aria-label="Primary">
				<Menu align="end" label="Primary navigation">
					{#snippet trigger(props)}
						<Button appearance="secondary" {...props}>Menu</Button>
					{/snippet}
					{#each site.navigation as item (item.href)}
						<MenuItem
							href={resolve(item.href)}
							aria-current={isCurrent(item.href) ? 'page' : undefined}
							>{item.label}</MenuItem
						>
					{/each}
				</Menu>
			</nav>
		{:else}
			<details>
				<summary><Typography variant="small">Menu</Typography></summary>
				<nav class="mobile-links fallback-links" aria-label="Primary">
					{#each site.navigation as item (item.href)}
						<Button appearance="link" href={resolve(item.href)}
							>{item.label}</Button
						>
					{/each}
				</nav>
			</details>
		{/if}
	</div>
</header>

<style>
	.site-header {
		display: grid;
		align-items: center;
		grid-template-columns: 1fr auto 1fr;
		min-block-size: 5rem;
		border-bottom: var(--rule);
	}
	.site-header :global(.site-identity) {
		justify-self: start;
	}
	.site-header :global(.site-logo) {
		width: 9rem;
		display: block;
	}
	.desktop-navigation {
		display: grid;
		grid-column: 2/4;
		grid-template-columns: subgrid;
		align-items: center;
	}
	.primary-links {
		display: flex;
		gap: var(--mc-space-6);
	}
	.desktop-navigation :global(.mc-button[data-appearance='link']) {
		color: var(--mc-colour-text-primary);
		font-size: var(--mc-font-size-2);
		font-weight: var(--mc-font-weight-medium);
	}
	.desktop-navigation :global(.prominent-link) {
		justify-self: end;
	}
	.desktop-navigation :global(.prominent-link)::after {
		content: '→';
		margin-left: var(--mc-space-2);
		color: var(--accent);
	}
	.desktop-navigation :global([aria-current]),
	.desktop-navigation :global(.mc-button:hover) {
		color: var(--accent);
		text-decoration: underline;
		text-underline-offset: var(--mc-space-2);
	}
	.mobile-navigation {
		display: none;
	}

	.mobile-links {
		display: grid;
		gap: var(--mc-space-2);
	}

	details {
		position: relative;
	}

	summary {
		align-items: center;
		background: var(--mc-colour-surface-low);
		border-radius: var(--mc-radius-1);
		color: var(--mc-colour-interactive);
		cursor: pointer;
		display: inline-flex;
		min-block-size: var(--mc-size-control-standard);
		padding-inline: var(--mc-space-4);
	}

	summary::-webkit-details-marker {
		display: none;
	}

	summary :global(.mc-typography) {
		color: inherit;
		font-family: var(--mc-typography-label-family);
		font-size: var(--mc-typography-label-size);
		font-weight: var(--mc-typography-label-weight);
	}

	.fallback-links {
		background: var(--mc-colour-surface-high);
		border-radius: var(--mc-radius-1);
		border: var(--rule);
		inline-size: min(18rem, calc(100vw - var(--mc-space-7)));
		inset-block-start: calc(100% + var(--mc-space-2));
		inset-inline-end: 0;
		padding: var(--mc-space-1);
		position: absolute;
		z-index: var(--mc-layer-overlay);
	}

	.fallback-links :global(.mc-button) {
		align-items: center;
		border-radius: var(--mc-radius-1);
		color: var(--mc-colour-text-primary);
		display: flex;
		font-family: var(--mc-typography-label-family);
		font-size: var(--mc-typography-label-size);
		font-weight: var(--mc-typography-label-weight);
		min-block-size: var(--mc-size-control-standard);
		padding-inline: var(--mc-space-2);
		text-decoration: none;
	}

	@media (max-width: 52rem) {
		.site-header {
			grid-template-columns: 1fr auto;
		}

		.desktop-navigation {
			display: none;
		}

		.mobile-navigation {
			display: block;
			grid-column: 2;
		}
	}
</style>
