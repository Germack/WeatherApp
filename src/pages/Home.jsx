import React, { useEffect, useState } from 'react'
import SearchBar from '../components/SearchBar'
import ForecastCard from '../components/ForecastCard'
import HighlightCard from '../components/HighlightCard'
import Loader from '../components/Loader'
import useIP from '../hooks/useIP'
import useWeather from '../hooks/useWeathers'
import useForecast from '../hooks/useForecast'

export default function Home() {

  const { location, loading: loadingIP } = useIP()
  const [city, setCity] = useState('')
  const [units, setUnits] = useState('metric')

  useEffect(() => {
    if (!loadingIP && location && !city) {
      setCity(location.city || 'San Salvador')
    }
  }, [loadingIP, location])

  const { data: weather, loading, error } = useWeather(city || 'San Salvador', units)
  const lat = weather?.coord?.lat
  const lon = weather?.coord?.lon

  const { data: forecastData, loading: loadingForecast } = useForecast(lat, lon, units)

  const toggleUnits = () =>
    setUnits(prev => prev === 'metric' ? 'imperial' : 'metric')

  if (loading || loadingForecast || loadingIP) {
    return (
      <div className="w-full h-screen flex items-center justify-center bg-[#100E1D]">
        <Loader />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex bg-[#100E1D] text-white">

      {/* LEFT SIDEBAR */}
      <aside className="w-full md:w-1/3 p-8 sidebar flex flex-col justify-between bg-[#1E213A]">
        
        <div>
          {/* Search */}
          <div className="mb-4 flex justify-between items-center">
            <SearchBar onSearch={setCity} />
            <button className="p-2 bg-[#2b2f42] rounded-full">⚙️</button>
          </div>

          {/* Weather Icon */}
          <div className="flex justify-center my-6">
            <img
              src={`/weather/${weather?.weather?.[0]?.icon || '01d'}.png`}
              alt="icon"
              className="w-36 h-36"
            />
          </div>

          {/* Temperature */}
          <div className="text-center">
            <div className="text-7xl font-light">
              {Math.round(weather?.main?.temp)}
            </div>
            <div className="text-2xl text-slate-400">
              °{units === 'metric' ? 'C' : 'F'}
            </div>
          </div>

          {/* Description */}
          <div className="text-center mt-4 text-xl capitalize text-slate-300">
            {weather?.weather?.[0]?.description}
          </div>

          {/* Date & City */}
          <div className="text-center mt-6 text-slate-400">
            <p>Today • {new Date().toLocaleDateString()}</p>
            <p className="mt-2 flex items-center justify-center gap-2">
              <img src="/weather/location.png" className="w-5 opacity-70" />
              {weather?.name}
            </p>
          </div>
        </div>

      </aside>

      {/* RIGHT SIDE */}
      <main className="w-full p-8 overflow-y-auto">

        {/* Units Toggle */}
        <div className="flex justify-end gap-3 mb-6">
          <button
            onClick={() => setUnits("metric")}
            className={`w-10 h-10 flex items-center justify-center rounded-full 
            ${units === "metric" ? "bg-white text-black" : "bg-[#585676] text-white"}`}
          >
            °C
          </button>

          <button
            onClick={() => setUnits("imperial")}
            className={`w-10 h-10 flex items-center justify-center rounded-full 
            ${units === "imperial" ? "bg-white text-black" : "bg-[#585676] text-white"}`}
          >
            °F
          </button>
        </div>

        {/* Forecast */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {forecastData?.map((item, idx) => (
            <ForecastCard key={idx} day={item} units={units} />
          ))}
        </div>

        {/* Highlights */}
        <h2 className="text-2xl font-semibold mt-10 mb-6">Today's Highlights</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <HighlightCard
            title="Wind Status"
            value={weather?.wind?.speed}
            unit={units === 'metric' ? "m/s" : "mph"}
            direction={weather?.wind?.deg}
          />

          <HighlightCard
            title="Humidity"
            value={weather?.main?.humidity}
            unit="%"
            humidity
          />

          <HighlightCard
            title="Visibility"
            value={weather?.visibility / 1000}
            unit="km"
          />

          <HighlightCard
            title="Air Pressure"
            value={weather?.main?.pressure}
            unit="mb"
          />

        </div>
      </main>
    </div>
  )
}
