"use client"

import { useRouter } from 'next/navigation';
import { signIn } from 'next-auth/react';
import React ,{useState}from 'react'

function LoginPage() {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const router = useRouter()

    const handleSumit = async(e: React.FormEvent<HTMLFormElement>) =>{
        e.preventDefault();

        const result = await signIn('credentials',{
            email,
            password,
            redirect: false,
            callbackUrl: "/"
        })

        if(result?.error){
            console.log(result?.error)
        }else{
            router.push("/")
        }
    }
  return (
    <div className='bg-white text-black border border-red-500 justify-center m-20 rounded-2xl flex flex-col p-4 w-96'>
        <h1 className='mt-2 items-center justify-center flex font-bold'>Login</h1>
        <form onSubmit={handleSumit}>
            <p className='text-gray-800 hover:text-black '>Enter your Email 
                <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className='m-2 bg-amber-300 w-64 cursor-pointer rounded-2xl border-black border-2 p-2'
                />
            </p>
            <p className='text-gray-800 hover:text-black'>Enter Password
                <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className='m-2 bg-amber-300 w-64 cursor-pointer rounded-2xl border-black border-2 p-2'
                />
            </p>
            <button className="bg-amber-700 rounded-3xl py-2 px-6 justify-center flex hover:bg-amber-500 cursor-pointer"type="submit">Login</button>
        </form>
        <div>
            {/* <button onClick={()=> signIn("google")}>Sign in with Google.</button> */}

            Don't have account ? 

            <button className='text-blue-600 m-1 hover:underline hover:text-blue-900 cursor-pointer' onClick={() => router.push("/register")}>Register</button>
        </div>
       
    </div>
  )
}

export default LoginPage