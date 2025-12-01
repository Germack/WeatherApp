import React from 'react'


function dayFrom(dt){
const d = new Date(dt*1000)
return d.toLocaleDateString(undefined,{weekday:'short', day:'numeric'})
}


export default function ForecastCard({ item, units='metric' }){
const icon = item.weather?.[0]?.icon || '01d'
const max = Math.round(item.temp.max)
const min = Math.round(item.temp.min)
return (
<div className="bg-[#17182b] p-4 rounded-md text-center">
<div className="text-xs mb-2">{dayFrom(item.dt)}</div>
<img src={`/weather/${icon}.png`} alt="icon" className="mx-auto w-12 h-12" />
<div className="mt-2 text-sm">{max}°{units==='metric' ? 'C' : 'F'} <span className="text-slate-400">{min}°</span></div>
</div>
)
}