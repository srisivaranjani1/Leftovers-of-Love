import React from 'react'


export default function Footer(){
return (
<footer className="bg-primary text-white mt-8">
<div className="max-w-6xl mx-auto p-6 flex flex-col md:flex-row justify-between items-center">
<div className="text-sm">© {new Date().getFullYear()} Leftovers of Love. All rights reserved.</div>
<div className="flex gap-4 mt-4 md:mt-0">
<a href="#" aria-label="facebook">🔵</a>
<a href="#" aria-label="twitter">🐦</a>
<a href="#" aria-label="instagram">📸</a>
</div>
</div>
</footer>
)
}