import NextAuth from 'auth';
import Google from '@auth/core/providers/google';
import GitHub from '@auth/core/providers/github';

export const authOptions = {
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
    GitHub({
      clientId: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
    }),
  ],
  secret: process.env.AUTH_SECRET, // generate a strong one with openssl or online generator
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
