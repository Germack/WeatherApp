import { useState, useEffect } from 'react'
const BASE = 'https://api.openweathermap.org/data/2.5'


export default function useWeather(q, units='metric'){
const [data, setData] = useState(null)
const [loading, setLoading] = useState(false)
const [error, setError] = useState(null)


useEffect(()=>{
if(!q) return
const controller = new AbortController()
const fetchWeather = async ()=>{
setLoading(true); setError(null)
try{
const key = import.meta.env.VITE_WEATHER_KEY || '3e1a4d0f6484f67f943d7159633e12b9'
const url = `${BASE}/weather?q=${encodeURIComponent(q)}&appid=${key}&units=${units}`
const res = await fetch(url, { signal: controller.signal })
if(!res.ok) throw new Error('City not found')
const json = await res.json()
setData(json)
}catch(err){ if(err.name !== 'AbortError') setError(err.message) }
finally{ setLoading(false) }
}
fetchWeather()
return ()=> controller.abort()
},[q, units])


return { data, loading, error }
}