<script lang="ts">
	import * as DropdownMenu from '$lib/components/ui/dropdown-menu';
	import GoogleIcon from 'virtual:icons/mdi/google';
	import { page } from '$app/stores';
	import { signIn } from '@auth/sveltekit/client';
</script>

<DropdownMenu.Content align="start">
	<DropdownMenu.Item class="gap-2" onclick={() => signIn('google', { callbackUrl: $page.url.pathname })}>
		<GoogleIcon class="h-6 w-6 lg:h-7 lg:w-7" />
		<span>Google</span>
	</DropdownMenu.Item>
</DropdownMenu.Content>
