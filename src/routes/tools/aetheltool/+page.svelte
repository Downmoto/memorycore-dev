<script lang="ts">
	import { resolve } from '$app/paths';
	import { Button, Typography } from '@memorycore/design';
	import PageIntro from '../../../lib/components/site/PageIntro.svelte';
	import PageMetadata from '../../../lib/components/site/PageMetadata.svelte';
	import { aetheltool } from '../../../lib/content/catalogue';
</script>

<PageMetadata metadata={aetheltool.metadata} />

<div class="page-shell tool-page">
	<PageIntro
		eyebrow="Creative tool"
		title={aetheltool.name}
		summary={aetheltool.summary}
	/>
	<section class="content-section" aria-labelledby="construction-heading">
		<Typography variant="h2" id="construction-heading"
			>Under construction</Typography
		>
		<Typography class="reading-copy" variant="p">
			AethelTool is being rebuilt. A complete public overview will arrive with
			the new application.
		</Typography>
		<div>
			<Button appearance="link" href={resolve('/libraries/aethellib')}
				>Explore aethellib</Button
			>
		</div>
	</section>
</div>
