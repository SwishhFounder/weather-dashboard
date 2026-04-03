'use client'
import { WttrResponse } from '@/lib/wttr'
import WeatherIcon from './WeatherIcon'

interface WeatherCardProps {
  data: WttrResponse
}

export default function WeatherCard({ data }: WeatherCardProps) {
  const current = data.current_condition[0]
  const area = data.nearest_area[0]
  const city = area.areaName[0].value
  const country = area.country[0].value

  const today = new Date()
  const dateStr = today.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  })

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-8 text-center w-full">
      <p className="text-white/70 text-sm uppercase tracking-widest mb-1">
        {city}, {country}
      </p>
      <div className="my-4">
        <WeatherIcon code={current.weatherCode} size="lg" />
      </div>
      <p className="text-6xl font-thin text-white mb-2">{current.temp_C}°C</p>
      <p className="text-white/70 text-lg mb-3">{current.weatherDesc[0].value}</p>
      <p className="text-white/40 text-sm">{dateStr}</p>
    </div>
  )
}
