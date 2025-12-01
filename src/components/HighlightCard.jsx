import React from 'react'


export default function HighlightCard({ title, value, unit, children }){
return (
<div className="bg-[#17182b] p-6 rounded-md">
<h4 className="text-sm text-slate-300 mb-3">{title}</h4>
<div className="text-4xl font-bold">{value}<span className="text-xl ml-1">{unit}</span></div>
<div className="mt-3 text-sm text-slate-400">{children}</div>
</div>
)
}