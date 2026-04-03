'use client'
import { WttrWeatherDay } from '@/lib/wttr'
import WeatherIcon from './WeatherIcon'

interface ForecastStripProps {
  days: WttrWeatherDay[]
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr + 'T00:00:00')
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  })
}

export default function ForecastStrip({ days }: ForecastStripProps) {
  return (
    <div className="flex gap-3 w-full overflow-x-auto">
      {days.map(day => (
        <div
          key={day.date}
          className="bg-white/10 backdrop-blur-md rounded-xl border border-white/20 p-4 flex flex-col items-center gap-2 flex-1 min-w-0"
        >
          <span className="text-white/60 text-sm">{formatDate(day.date)}</span>
          <WeatherIcon code={day.hourly[4]?.weatherCode ?? '113'} size="md" />
          <div className="flex gap-2 items-baseline">
            <span className="text-white font-semibold">{day.maxtempC}°</span>
            <span className="text-white/50 text-sm">{day.mintempC}°</span>
          </div>
        </div>
      ))}
    </div>
  )
}
