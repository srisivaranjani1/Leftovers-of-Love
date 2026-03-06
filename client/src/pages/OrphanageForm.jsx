import React, { useState } from 'react'


export default function OrphanageForm(){
const [form, setForm] = useState({name:'',contact:'',capacity:''})
const handleChange = e => setForm({...form,[e.target.name]: e.target.value})
const handleSubmit = e => { e.preventDefault(); alert('Orphanage registration submitted (demo)') }


return (
<div className="min-h-screen flex items-center justify-center p-6 bg-gray-50">
<form onSubmit={handleSubmit} className="w-full max-w-xl bg-white p-8 rounded-xl shadow">
<h2 className="text-2xl font-bold mb-4">Orphanage Registration</h2>
<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
<input required name="name" value={form.name} onChange={handleChange} placeholder="Orphanage Name" className="p-3 border rounded" />
<input required name="contact" value={form.contact} onChange={handleChange} placeholder="Contact Person / Phone" className="p-3 border rounded" />
<input required name="capacity" value={form.capacity} onChange={handleChange} placeholder="Number of Persons" className="p-3 border rounded" />
</div>
<div className="mt-4 text-right">
<button type="submit" className="px-6 py-2 bg-accent text-white rounded-md">Submit</button>
</div>
</form>
</div>
)
}