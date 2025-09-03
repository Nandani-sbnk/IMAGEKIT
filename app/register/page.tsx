'use client'
import { useRouter } from 'next/navigation';
import React ,{useState}from 'react'

function RegisterPage() {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const router = useRouter()

    const handleSumit = async (e: React.FormEvent<HTMLFormElement>) =>{
        e.preventDefault();

        if(password !== confirmPassword){
            alert("Passwords do not match");
            return;
        }
        try{
            
            const res = await fetch('/api/auth/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({email, password})
            })

            const data = await res.json()
            if(res.ok){
                throw new Error(data.message || "Something went wrong")
            }

            console.log("User registered successfully")
            router.push('/login')
        }catch(err){
            alert((err as Error).message)
        }
    }
  return (
    <div className='bg-white text-black border border-red-500 justify-center m-20 rounded-2xl flex flex-col p-4 w-96'>
        <h1 className='mt-2 items-center justify-center flex font-bold'>Register</h1>
        <form onSubmit={handleSumit}>
            <p className='text-gray-800 hover:text-black '>Enter your email
                <input 
                type="email" 
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className='m-2 bg-amber-300 w-64 cursor-pointer rounded-2xl border-black border-2 p-2'
                />
            </p>
            <p className='text-gray-800 hover:text-black'>Enter the Password
                <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className='m-2 bg-amber-300 w-64 cursor-pointer rounded-2xl border-black border-2 p-2'
                />
            </p>
            <p className='text-gray-800 hover:text-black'> Check the Password
                <input
                type="password"
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className='m-2 bg-amber-300 w-64 cursor-pointer rounded-2xl border-black border-2 p-2'
                />
            </p>
            <button 
            className="bg-amber-700 rounded-3xl py-2 px-6 justify-center flex hover:bg-amber-500 cursor-pointer mt-2" type="submit">Register</button>
        </form>
        <div>
            <p>
                Already Have an account <a 
                className='text-blue-600 m-1 hover:underline hover:text-blue-900 cursor-pointer'href ='/login'>Login</a>
            </p>
        </div>
    </div>
  )
}

export default RegisterPage
