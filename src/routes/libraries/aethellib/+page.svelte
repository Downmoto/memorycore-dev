<script lang="ts">
	import { resolve } from '$app/paths';
	import { Button, Typography } from '@memorycore/design';
	import PageIntro from '../../../lib/components/site/PageIntro.svelte';
	import PageMetadata from '../../../lib/components/site/PageMetadata.svelte';
	import { aethellib } from '../../../lib/content/catalogue';
</script>

<PageMetadata metadata={aethellib.metadata} />

<div class="page-shell library-page">
	<PageIntro
		eyebrow="Rust library"
		title={aethellib.name}
		summary={aethellib.summary}
	/>
	<section class="content-section" aria-labelledby="construction-heading">
		<Typography variant="h2" id="construction-heading"
			>Under construction</Typography
		>
		<Typography class="reading-copy" variant="p">
			aethellib is being rebuilt. A complete public overview will arrive with
			the new library.
		</Typography>
		<div>
			<Button appearance="link" href={resolve('/tools/aetheltool')}
				>Explore AethelTool</Button
			>
		</div>
	</section>
</div>
