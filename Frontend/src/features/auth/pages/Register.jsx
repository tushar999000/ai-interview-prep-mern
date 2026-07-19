import React,{useState} from "react";
import {useNavigate, Link} from "react-router";
import { useAuth } from "../hooks/useAuth";


const Register = () =>{

    const navigate = useNavigate()

    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const [email, setEmail] = useState("")


    const {loading  , handleRegister} = useAuth()


    const handleSubmit = async (e)=>{
        e.preventDefault()
        await handleRegister({username , password , email})
        navigate("/")
    }

    return(
        <main className="min-h-screen w-full flex justify-center items-center bg-zinc-900">
    <div className="w-full max-w-md p-10 rounded-2xl shadow-2xl flex flex-col gap-8">

        <h1 className="text-4xl font-bold text-white text-center">
            Register
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">

            <div className="flex flex-col gap-3">
                <label htmlFor="username" className="text-lg text-white font-medium">
                    Username
                </label>

                <input 
                    onChange={(e)=>{
                    setUsername(e.target.value)}}
                    className="w-full bg-zinc-700 text-white px-5 py-4 rounded-xl border border-zinc-600 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500 transition-all duration-300 placeholder:text-zinc-400"
                    type="username"
                    id="username"
                    name="username"
                    placeholder="Enter username"
                />
            </div>

            <div className="flex flex-col gap-3">
                <label htmlFor="email" className="text-lg text-white font-medium">
                    Email
                </label>

                <input
                    onChange={(e)=>{
                    setEmail(e.target.value)}}
                    className="w-full bg-zinc-700 text-white px-5 py-4 rounded-xl border border-zinc-600 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500 transition-all duration-300 placeholder:text-zinc-400"
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Enter email address"
                />
            </div>

            <div className="flex flex-col gap-3">
                <label htmlFor="password" className="text-lg text-white font-medium">
                    Password
                </label>

                <input
                    onChange={(e)=>{
                    setPassword(e.target.value)}}
                    className="w-full bg-zinc-700 text-white px-5 py-4 rounded-xl border border-zinc-600 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500 transition-all duration-300 placeholder:text-zinc-400"
                    type="password"
                    id="password"
                    name="password"
                    placeholder="Enter password"
                />
            </div>

            <button className="w-full bg-blue-600 hover:bg-blue-700 hover:scale-[1.02] active:scale-[0.98] text-white py-4 rounded-xl text-lg font-semibold transition-all duration-300">
                Register
            </button>

        </form>
        <p className="text-center text-zinc-400 text-sm mt-4">
            Already have an account?{" "}
            <Link className="text-blue-500 font-medium hover:text-blue-400 hover:underline transition-colors duration-200"
             to={"/login"}>Login</Link></p>
    </div>
</main>
    )
}

export default Register