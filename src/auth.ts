import NextAuth from 'next-auth';
import { authConfig } from './auth.config';
import Credentials from 'next-auth/providers/credentials';
import { prisma } from '@/lib/db';
import { compareSync } from 'bcrypt-ts-edge';

declare module 'next-auth' {
  interface User {
    role: string;
  }
  interface Session {
  user: {
    id: string;
    name: string;
    surname?: string; // lipsă
    role: string;
    image?: string | null;
  };
}
}




export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig, 
  
  providers: [
    Credentials({
      credentials: {
        telefon: { label: 'Telefon', type: 'text' },
        password: { label: 'Password', type: 'password' },
      },
      
      authorize: async (credentials) => {
        if (!credentials?.telefon || !credentials?.password) {
          return null;
        }

        try {
          const user = await prisma.user.findUnique({
            where: {
              telefon: credentials.telefon as string,
            },
          });

          if (!user?.password) {
            return null;
          }

          const isPasswordValid = compareSync(
            credentials.password as string,
            user.password
          );

          if (!isPasswordValid) {
            return null;
          }
          return {
            id: user.id,
            name: user.name,
            image: user.image,
            role: user.role,
          };
        } catch (error) {
          console.error('Authorization error:', error);
          return null;
        }
      },
    }),
  ],

  callbacks: {
    
    ...authConfig.callbacks,
/* eslint-disable @typescript-eslint/no-explicit-any */

    async jwt({ token, user, trigger, session }: any) {
  if (user) {
    token.id = user.id;
    token.sub = user.id; // ensure sub matches the DB UUID
    token.role = user.role;
    token.image = user.image;
    token.name = user.name;
  }

  if (trigger === "update" && session) {
    if (session.user?.name) {
      token.name = session.user.name;
    }
    if (session.user?.image !== undefined) {
      token.image = session.user.image;
    }
  }
  
 

  return token;
},

    async session({ session, token }: any) {
      if (session.user && token) {
        session.user.id = token.id || token.sub;
        session.user.role = token.role;
        session.user.image = token.image;
        session.user.name = token.name;
      }
      return session;
    },
  },
  
  debug: process.env.NODE_ENV === 'development',
});