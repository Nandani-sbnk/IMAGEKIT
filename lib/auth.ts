import NextAuth, { NextAuthOptions } from "next-auth"
import { connectToDB } from "@/lib/db";
import CredentialsProvider from "next-auth/providers/credentials"
import GithubProvider from "next-auth/providers/github"
import User from "@/app/models/User";
import bcrypt from "bcryptjs";

export const authOptions :NextAuthOptions= {
  // Configure one or more authentication providers
  providers: [
    CredentialsProvider({
        name: "Credentials",
        credentials:{
            email: {label: "Email", type: "text"},
            password: {label: "Password", type: "password"}
        },
        async authorize(credentials){
            //you can add your own logic here to find the user in the database
            if(!credentials?.email || !credentials?.password){
                throw new Error("Email and password are required")
            }
            try{
                await connectToDB();
                //find the user by email
                const user = await User.findOne({email: credentials.email })
                if(!user){
                    throw new Error("No user found with the email")
                }
                //check if the password is correct

                const isValid = await bcrypt.compare(credentials.password, user.password);

                if(!isValid){
                    throw new Error("Invalid password")
                }
                return {
                    id: user._id.toString(),
                };
            }catch(err){
                throw new Error("Error logging in")     
                
            }
        },
        
    })
  ],

  callbacks: {
    async jwt({ token, user }) {
        if (user) {
            token.id = user.id;
        }
        return token;
    },
    async session({ session, token }) {
        if(session.user){
            session.user._id = token.id as string;
        }   
        return session;
    }
},
    pages:{
        signIn: "login",
        error: "/login"
    },
    session :{
        strategy: "jwt",
        maxAge: 30*24*60*60 //30 days
    },
    secret: process.env.NEXTAUTH_SECRET,
  }


// GithubProvider({
    //   clientId: process.env.GITHUB_ID!,
    //   clientSecret: process.env.GITHUB_SECRET!,
    // }),
    // ...add more providers here

