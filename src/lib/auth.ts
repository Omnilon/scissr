import type { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import { compare } from 'bcryptjs';

import { prisma } from '@/lib/db';

const LOCKOUT_THRESHOLD = 5;
const LOCKOUT_MINUTES = 15;

export const authOptions: NextAuthOptions = {
  secret: process.env.NEXTAUTH_SECRET,
  session: {
    strategy: 'jwt'
  },
  pages: {
    signIn: '/login'
  },
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
        accept18: { label: '18+ Acknowledged', type: 'text' }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials.password) {
          return null;
        }

        const user = await prisma.user.findUnique({
          where: { email: credentials.email.toLowerCase() }
        });

        if (!user) {
          return null;
        }

        if (user.status === 'SUSPENDED' || user.status === 'BANNED') {
          throw new Error('ACCOUNT_RESTRICTED');
        }

        if (user.lockedUntil && user.lockedUntil > new Date()) {
          throw new Error('ACCOUNT_LOCKED');
        }

        const passwordValid = await compare(credentials.password, user.passwordHash);

        if (!passwordValid) {
          const nextAttempts = user.failedLoginAttempts + 1;
          const shouldLock = nextAttempts >= LOCKOUT_THRESHOLD;

          await prisma.user.update({
            where: { id: user.id },
            data: {
              failedLoginAttempts: nextAttempts,
              lockedUntil: shouldLock
                ? new Date(Date.now() + LOCKOUT_MINUTES * 60 * 1000)
                : null
            }
          });

          return null;
        }

        if (!user.accepted18At && credentials.accept18 !== 'true') {
          throw new Error('ACCEPT_18_REQUIRED');
        }

        await prisma.user.update({
          where: { id: user.id },
          data: {
            failedLoginAttempts: 0,
            lockedUntil: null,
            lastLoginAt: new Date(),
            accepted18At: user.accepted18At ?? new Date()
          }
        });

        return {
          id: user.id,
          email: user.email,
          role: user.role,
          status: user.status
        };
      }
    })
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = (user as { role: string }).role;
        token.userId = (user as { id: string }).id;
        token.status = (user as { status: string }).status;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.userId as string;
        session.user.role = token.role as string;
        session.user.status = token.status as string;
      }
      return session;
    }
  }
};
