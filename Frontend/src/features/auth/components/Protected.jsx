import { useAuth } from "../hooks/useAuth";
import { Navigate } from "react-router";
import React from 'react'

const Protected = ({children}) => {
    const { loading,user } = useAuth()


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

    if(!user){
        return <Navigate to={'/login'} />
    }
    
    return children
}

export default Protected