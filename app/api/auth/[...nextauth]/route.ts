import NextAuth from 'next-auth'

import GitHubProvider from 'next-auth/providers/github'
import GoogleProvider from 'next-auth/providers/google'
import mongoose from 'mongoose'
import User from '@/model/User'
import Payment from '@/model/Payment'
import { UserRound } from 'lucide-react'

export const authOptions = NextAuth({
    providers: [
        // OAuth authentication providers...
        GitHubProvider({
            clientId: process.env.GITHUB_ID!,
            clientSecret: process.env.GITHUB_SECRET!
        }),
        GoogleProvider({
            clientId: process.env.GOOGLE_ID!,
            clientSecret: process.env.GOOGLE_SECRET!
        }),
    ],
    callbacks: {
        async signIn({ user, account, profile, email, credentials }) {
            if (account?.provider == 'github' || account?.provider == 'google') {

                if (!process.env.MONGODB_URI) {
                    throw new Error("MONGODB_URI not defined");
                }

                const client = await mongoose.connect(process.env.MONGODB_URI);

                const currentUser = await User.findOne({ email: user.email })


                if (!currentUser) {
                    const newUser = await User.create({
                        name: user.name ?? "",
                        email: user.email ?? "",
                        username: user?.email?.split("@")[0] ?? "",
                        profilePic: user.image ?? "",
                        coverPic: "",
                    })

                    user.name = newUser.username
                    await newUser.save()
                }

                else {
                    user.name = currentUser.username || currentUser.name;
                }
            }
            return true;
        }
    }
})

export { authOptions as GET, authOptions as POST }