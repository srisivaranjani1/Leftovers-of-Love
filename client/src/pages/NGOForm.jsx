import React, { useState } from 'react'


export default function NGOForm(){
const [form, setForm] = useState({name:'',email:'',phone:'',address:''})
const handleChange = e => setForm({...form,[e.target.name]: e.target.value})
const handleSubmit = e => { e.preventDefault(); alert('NGO registration submitted (demo)') }


return (
<div className="min-h-screen flex items-center justify-center p-6 bg-gray-50">
<form onSubmit={handleSubmit} className="w-full max-w-xl bg-white p-8 rounded-xl shadow">
<h2 className="text-2xl font-bold mb-4">NGO Registration</h2>
<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
<input required name="name" value={form.name} onChange={handleChange} placeholder="NGO Name" className="p-3 border rounded" />
<input required name="email" value={form.email} onChange={handleChange} placeholder="Email" className="p-3 border rounded" />
<input required name="phone" value={form.phone} onChange={handleChange} placeholder="Phone" className="p-3 border rounded" />
<input required name="address" value={form.address} onChange={handleChange} placeholder="Address" className="p-3 border rounded" />
</div>
<div className="mt-4 text-right">
<button type="submit" className="px-6 py-2 bg-accent text-white rounded-md">Submit</button>
</div>
</form>
</div>
)
}