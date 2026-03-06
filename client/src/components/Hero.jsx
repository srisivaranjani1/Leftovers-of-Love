import React from 'react'
import { Link } from 'react-router-dom'


export default function Hero(){
return (
<section className="relative h-screen flex items-center justify-center text-center overflow-hidden">
<div className="absolute inset-0 bg-black/60"></div>
<img src="https://images.pexels.com/photos/14325742/pexels-photo-14325742.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" alt="kids" className="absolute inset-0 w-full h-full object-cover opacity-80" />


<div className="relative z-10 max-w-3xl px-4">
<h1 className="text-5xl md:text-6xl font-extrabold text-white drop-shadow-lg">Lifting Lives</h1>
<p className="mt-4 text-lg md:text-xl text-gray-200">"Let's work together for a better tomorrow"</p>


<div className="mt-8 glass mx-auto w-full max-w-md p-8">
<h2 className="text-3xl font-bold mb-4">Register</h2>
<div className="flex gap-4">
<Link to="/register/ngo" className="flex-1 py-3 px-4 border-2 border-white rounded-md text-center text-white font-semibold hover:bg-white/10 transition">NGO</Link>
<Link to="/register/orphanage" className="flex-1 py-3 px-4 border-2 border-white rounded-md text-center text-white font-semibold hover:bg-white/10 transition">Orphanage</Link>
</div>
</div>
</div>


<div className="absolute bottom-0 left-0 right-0 p-6 bg-black/50 text-white text-center">© {new Date().getFullYear()} Leftovers of Love. All rights reserved.</div>
</section>
)
}