
import NextAuth from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import { authOptions } from '@/lib/auth/auth-options'

const handler = NextAuth({
  ...authOptions,
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Contraseña', type: 'password' }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials.password) {
          return null
        }
        return null
      }
    })
  ]
})

export { handler as GET, handler as POST }
