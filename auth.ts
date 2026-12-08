import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { prisma } from '@/lib/prisma';
import { PrismaAdapter } from "@auth/prisma-adapter"
import { compareSync } from 'bcrypt-ts-edge';
import { signInSchema } from '@/lib/validator';
import { ZodError } from "zod"

export const { handlers, auth, signIn, signOut } = NextAuth({
  session: {
    strategy: 'jwt',
  },
  
  adapter: PrismaAdapter(prisma),

  pages: {
    signIn: '/sign-in',
    error: '/sign-in',
  },
  
  providers: [
    Credentials({
      credentials: {
        email: { type: 'email' },
        password: { type: 'password' },
      },
      
      authorize: async (credentials) => {
        
          
            const validated = await signInSchema.safeParseAsync(credentials);

            if (!validated.success) {
                console.log('1. Validation failed');
                return null;
            }

            const { email, password } = validated.data;

            const user = await prisma.user.findFirst({
                 where: { email },
            });

            if (!user?.password) {
                console.log('2. User not found or no password');
                return null;
            }

            const isMatch = compareSync(password, user.password);

            if (!compareSync(password, user.password)) {
                console.log('3. Password does not match');
                return null;
            }

            if (!isMatch) {
                return null;
            }

            return {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            };
      }
    }),
  ],

  callbacks: {
        async jwt({ token, user }) {
          if (user && user.role) {
            token.role = user.role;
          }

          return token;
        },
        async session({ session, token }) {
            if (session.user ) {
              
              if (token.sub) {
                session.user.id = token.sub;
              }

              session.user.role = token.role;
            }

            return session;
        },
    },
});
