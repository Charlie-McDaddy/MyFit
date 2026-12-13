<script lang="ts">
	import type { Session } from '@auth/sveltekit';
	import ActionButtons from './ActionButtons.svelte';
	import CarouselComponent from './CarouselComponent.svelte';
	import Faq from './FAQ.svelte';
	import Features from './Features.svelte';

	let { session }: { session: Session | null } = $props();
</script>

<div class="flex flex-col justify-evenly gap-6 px-4">
	<span class="text-center text-3xl font-bold">
		Free <span class="text-primary">science-based</span> workout tracking
	</span>
	<span class="text-md text-center leading-tight text-muted-foreground">
		With automatic progression, detailed statistics, and highly customizable features
	</span>
	<CarouselComponent />
	<ActionButtons {session} />
	<Features />
	<Faq />
</div>
