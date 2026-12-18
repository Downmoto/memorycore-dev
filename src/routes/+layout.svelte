<script lang="ts">
	import '../app.css';
	import {
		Button,
		Accent,
		foundationTokens,
		themeStorageKey,
		isTheme,
		applyTheme,
		setTheme
	} from '@memorycore/design';
	import { onMount } from 'svelte';
	import SiteFooter from '../lib/components/site/SiteFooter.svelte';
	import SiteHeader from '../lib/components/site/SiteHeader.svelte';

	let { children } = $props();
	let darkTheme = $state(false);

	onMount(() => {
		let stored;
		try {
			stored = localStorage.getItem(themeStorageKey);
		} catch {
			/* Storage can be disabled. */
		}
		const theme = isTheme(stored) ? stored : 'light';
		applyTheme(theme);
		darkTheme =
			theme === 'dark' ||
			(theme === 'system' &&
				!window.matchMedia('(prefers-color-scheme: light)').matches);
	});

	function updateTheme(dark: boolean): void {
		darkTheme = dark;
		setTheme(dark ? 'dark' : 'light');
	}
</script>

<Accent
	accent={foundationTokens[
		darkTheme
			? 'colour-consumer-website-resource-primary-dark'
			: 'colour-consumer-website-resource-primary-light'
	]}
>
	<div class="site-shell" class:dark-theme={darkTheme}>
		<div class="skip-link">
			<Button appearance="link" href="#main-content"
				>Skip to main content</Button
			>
		</div>
		<SiteHeader {darkTheme} />
		<main id="main-content" tabindex="-1">
			{@render children()}
		</main>
		<SiteFooter {darkTheme} onThemeChange={updateTheme} />
	</div>
</Accent>

<style>
	.site-shell {
		min-block-size: 100svh;
		display: flex;
		flex-direction: column;
	}
	main {
		flex: 1;
	}
	.skip-link {
		background: var(--mc-colour-background);
		font-weight: 700;
		inset-block-start: 0.5rem;
		inset-inline-start: 0.5rem;
		padding: 0.75rem 1rem;
		position: fixed;
		transform: translateY(-150%);
		z-index: 100;
	}

	.skip-link:focus-within {
		transform: translateY(0);
	}
</style>
