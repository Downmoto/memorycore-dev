<script lang="ts">
	import { Button, Typography } from '@memorycore/design';
	import PageIntro from '../../lib/components/site/PageIntro.svelte';
	import PageMetadata from '../../lib/components/site/PageMetadata.svelte';
	import { pages } from '../../lib/content/pages';
</script>

<PageMetadata metadata={pages.privacy.metadata} />

<div class="page-shell">
	<div class="privacy-layout">
		<PageIntro title={pages.privacy.name} displayTitle compact />
		<div class="privacy-content">
			<Typography variant="p"
				>Effective <time datetime="2026-12-19">19 December 2026</time
				></Typography
			>
			<Typography variant="p"
				>Arad Fadaei operates MemoryCore in Ontario, Canada, and handles privacy
				requests. This policy covers visits to memorycore.dev, email and the
				MemoryCore community.</Typography
			>
			<section class="privacy-section" aria-labelledby="hosting-heading">
				<Typography variant="h2" id="hosting-heading"
					>Website hosting</Typography
				><Typography variant="p"
					>Cloudflare hosts and protects this site. When you open a page,
					Cloudflare receives your IP address and details such as the requested
					URL, the time of the request and your browser type. Cloudflare may log
					this information to deliver the site, detect abuse and resolve
					technical problems.</Typography
				><Typography variant="p"
					>Cloudflare may process request data outside Canada. Its <Button
						appearance="link"
						href="https://www.cloudflare.com/privacypolicy/"
						>privacy policy</Button
					> explains how it handles information about visitors to sites on its network.</Typography
				>
			</section>
			<section class="privacy-section" aria-labelledby="preferences-heading">
				<Typography variant="h2" id="preferences-heading"
					>Analytics and site preferences</Typography
				><Typography variant="p"
					>MemoryCore does not use visitor analytics, advertising pixels or
					tracking cookies on this site. Cloudflare may use security cookies to
					distinguish legitimate requests from automated traffic.</Typography
				><Typography variant="p"
					>If you choose a light or dark theme, the site saves that choice in
					your browser’s local storage. You can remove it by clearing site data
					for this website.</Typography
				>
			</section>
			<section class="privacy-section" aria-labelledby="email-heading">
				<Typography variant="h2" id="email-heading"
					>Email and privacy requests</Typography
				><Typography variant="p"
					>MemoryCore uses Proton Mail to receive and reply to email. MemoryCore
					uses your email address, message and any attachments to handle your
					request. Please send only the details needed to answer your question.</Typography
				><Typography variant="p"
					>To ask about your personal information or request access, correction
					or deletion, contact Arad Fadaei at <Button
						appearance="link"
						href="mailto:privacy@memorycore.dev">privacy@memorycore.dev</Button
					>.</Typography
				>
			</section>
			<section class="privacy-section" aria-labelledby="community-heading">
				<Typography variant="h2" id="community-heading"
					>Community and external links</Typography
				><Typography variant="p"
					>If you join the MemoryCore Discord server, other members can see your
					profile and messages in channels they can access. Moderators can
					review posts and reports to manage the community. Avoid posting
					private information in public channels.</Typography
				><Typography variant="p"
					><Button appearance="link" href="https://discord.com/privacy"
						>Discord’s privacy policy</Button
					> describes how Discord handles account and activity data. Other sites linked
					from MemoryCore, including GitHub and YouTube, apply their own privacy policies
					when you visit them.</Typography
				>
			</section>
		</div>
	</div>
</div>

<style>
	.privacy-layout :global(.page-intro),
	.privacy-content {
		inline-size: 100%;
		margin-inline: auto;
		max-inline-size: 48rem;
	}

	.privacy-content {
		display: grid;
		gap: var(--mc-space-6);
	}

	.privacy-section {
		display: grid;
		gap: var(--mc-space-4);
	}

	.privacy-section :global(.mc-typography) {
		margin: 0;
	}

	.privacy-section :global(h2) {
		font-size: clamp(1.25rem, 2vw, 1.75rem);
	}
</style>
