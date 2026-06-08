import React from 'react'
import { Link } from 'react-router-dom'

const Button = ({value,target}) => {
  return (
    <>
    {/* <button className="bg-emerald-400 text-white text-2xl px-6 py-4 active:bg-emerald-500 active:scale-105 hover:bg-emerald-500">{value}</button> */}
    <Link to={target} className="hidden md:flex items-center gap-2.5 bg-linear-to-r from-zinc-950 to-zinc-500 text-zinc-50 hover:text-zinc-200 hover:scale-105 text-sm font-medium pl-5 pr-2 py-2 rounded-full cursor-pointer border-0 active:scale-105">
                    {value}
                    <span className="size-7 rounded-full bg-white flex items-center justify-center">
                        <svg width="12" height="10" viewBox="0 0 12 10" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M.6 4.602h10m-4-4 4 4-4 4" stroke="#3f3f47" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </span>
    </Link>
    
    </>
  )
}

export default Button