import { SvelteKitAuth } from '@auth/sveltekit';
import { PrismaAdapter } from '@auth/prisma-adapter';
import { prisma } from '$lib/prisma';
import { env } from '$env/dynamic/private';
import google from '@auth/sveltekit/providers/google';
import { createContext } from '$lib/trpc/context';
import { router } from '$lib/trpc/router';
import { createTRPCHandle } from 'trpc-sveltekit';
import { sequence } from '@sveltejs/kit/hooks';

function invited(email?: string | null) {
	return (
		!!email && (env.ALLOWED_EMAILS ?? '').split(',').some((entry) => entry.trim().toLowerCase() === email.toLowerCase())
	);
}

const { handle: authHandle } = SvelteKitAuth({
	adapter: PrismaAdapter(prisma),
	basePath: '/auth',
	providers: [google],
	trustHost: true,
	callbacks: {
		signIn({ account, profile }) {
			return account?.provider === 'google' && profile?.email_verified === true && invited(profile.email);
		},
		session({ session, user }) {
			if (!invited(user.email)) throw new Error('Access denied');
			session.userId = user.id;
			return session;
		}
	}
});

const trpcHandle = createTRPCHandle({
	router,
	createContext,
	onError: ({ type, path, error }) =>
		console.error(`Encountered error while trying to process ${type} @ ${path}:`, error)
});

export const handle = sequence(authHandle, trpcHandle);
