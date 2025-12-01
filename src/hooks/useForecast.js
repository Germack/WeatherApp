import { useState, useEffect } from 'react'


const BASE = 'https://api.openweathermap.org/data/2.5'
export default function useForecast(lat, lon, units='metric'){
const [data, setData] = useState(null)
const [loading, setLoading] = useState(false)
const [error, setError] = useState(null)


useEffect(()=>{
if(lat == null || lon == null) return
const controller = new AbortController()
const fetchForecast = async ()=>{
setLoading(true); setError(null)
try{
const key = import.meta.env.VITE_WEATHER_KEY || '3e1a4d0f6484f67f943d7159633e12b9'
const url = `${BASE}/onecall?lat=${lat}&lon=${lon}&exclude=minutely,hourly,alerts&appid=${key}&units=${units}`
const res = await fetch(url, { signal: controller.signal })
if(!res.ok) throw new Error('Forecast error')
const json = await res.json()
setData(json)
}catch(err){ if(err.name !== 'AbortError') setError(err.message) }
finally{ setLoading(false) }
}
fetchForecast()
return ()=> controller.abort()
},[lat, lon, units])


return { data, loading, error }
}