import React, {useState} from "react";
import {useNavigate, Link} from "react-router";
import { useAuth } from "../hooks/useAuth";



const Login = ()=>{

    const {loading , handleLogin} = useAuth()

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const navigate = useNavigate()

    const handleSubmit = async (e)=>{
        e.preventDefault()
        await handleLogin({email , password})
        navigate("/")
    }

    if(loading){

        return(<main className="min-h-screen flex items-center justify-center bg-zinc-900">
  <div className="flex flex-col items-center gap-5">
    <div className="w-14 h-14 rounded-full border-4 border-cyan-400 border-t-transparent animate-spin"></div>

    <h1 className="text-3xl font-bold text-white animate-pulse tracking-wide">
      Loading...
    </h1>
  </div>
</main>)
    }
    

    return (
<main className="min-h-screen w-full flex justify-center items-center bg-zinc-900">
    <div className="w-full max-w-md p-10 rounded-2xl shadow-2xl flex flex-col gap-8">

        <h1 className="text-4xl font-bold text-white text-center">
            Login
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">

            <div className="flex flex-col gap-3">
                <label htmlFor="email" className="text-lg text-white font-medium">
                    Email
                </label>

                <input onChange={(e)=>{
                    setEmail(e.target.value)
                }}
                    className="w-full bg-zinc-700 text-white px-5 py-4 rounded-xl border border-zinc-600 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500 transition-all duration-300 placeholder:text-zinc-400"
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Enter email address"
                />
            </div>

            <div onChange={(e)=>{
                    setPassword(e.target.value)
                }} 
                className="flex flex-col gap-3">
                <label htmlFor="password" className="text-lg text-white font-medium">
                    Password
                </label>

                <input
                    className="w-full bg-zinc-700 text-white px-5 py-4 rounded-xl border border-zinc-600 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500 transition-all duration-300 placeholder:text-zinc-400"
                    type="password"
                    id="password"
                    name="password"
                    placeholder="Enter password"
                />
            </div>

            <button className="w-full bg-blue-600 hover:bg-blue-700 hover:scale-[1.02] active:scale-[0.98] text-white py-4 rounded-xl text-lg font-semibold transition-all duration-300">
                Login
            </button>

        </form>
        <p className="text-center text-zinc-400 text-sm mt-4">
                    Don't have an account?{" "}
                    <Link className="text-blue-500 font-medium hover:text-blue-400 hover:underline transition-colors duration-200"
                     to={"/register"}>Register</Link></p>
    </div>
</main>
    )
}

export default Login