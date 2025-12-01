import React from 'react'


function weatherIconFrom(code){
// code like '01d' -> /weather/01d.png
return `/weather/${code}.png`
}


export default function WeatherCard({ weather }){
if(!weather) return null
const w = weather.weather?.[0]
const iconCode = w?.icon || '01d'
return (
<div className="bg-white/80 dark:bg-slate-800/70 shadow-lg rounded-xl p-6 flex gap-6 items-center">
<img src={weatherIconFrom(iconCode)} alt={w?.description} className="w-28 h-28" />
<div>
<h3 className="text-2xl font-bold">{weather.name}, {weather.sys?.country}</h3>
<p className="mt-1 text-xl">{Math.round(weather.main?.temp)}°C <span className="text-sm">(feels {Math.round(weather.main?.feels_like)}°)</span></p>
<p className="text-sm mt-2">Humidity: {weather.main?.humidity}%</p>
<p className="text-sm">Wind: {Math.round(weather.wind?.speed)} m/s</p>
</div>
</div>
)
}