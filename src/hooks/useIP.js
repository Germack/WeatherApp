import { useState, useEffect } from 'react'


export default function useIP(){
const [location, setLocation] = useState(null)
const [loading, setLoading] = useState(true)
const token = import.meta.env.VITE_IPINFO_TOKEN || '871ddc42e920e0'


useEffect(() => {
let mounted = true
const fetchIP = async ()=>{
try{
const url = token ? `https://ipinfo.io/json?token=${token}` : `https://ipinfo.io/json`
const res = await fetch(url)
if(!res.ok) throw new Error('ipinfo error')
const data = await res.json()
if(mounted) setLocation(data)
}catch(e){
if(mounted) setLocation(null)
}finally{ if(mounted) setLoading(false) }
}
fetchIP()
return ()=>{ mounted = false }
},[])


return { location, loading }
}