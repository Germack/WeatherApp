import React, { useState } from 'react'


export default function SearchBar({ onSearch }){
const [q, setQ] = useState('')
const submit = e => { e.preventDefault(); if(!q.trim()) return; onSearch(q.trim()); setQ('') }
return (
<form onSubmit={submit} className="flex items-center">
<input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search for Places" className="bg-[#2b2f42] px-4 py-2 rounded-md text-sm w-56 placeholder-slate-300" />
<button type="submit" className="ml-3 bg-[#5c61a3] px-3 py-2 rounded-md text-white text-sm">Search</button>
</form>
)
}