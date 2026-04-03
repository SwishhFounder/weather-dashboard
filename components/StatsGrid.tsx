'use client'
import { WttrCurrentCondition } from '@/lib/wttr'

interface StatsGridProps {
  current: WttrCurrentCondition
}

export default function StatsGrid({ current }: StatsGridProps) {
  const stats = [
    { icon: '🌡️', label: 'Feels Like', value: `${current.FeelsLikeC}°C` },
    { icon: '💧', label: 'Humidity', value: `${current.humidity}%` },
    { icon: '💨', label: 'Wind', value: `${current.windspeedKmph} km/h ${current.winddir16Point}` },
    { icon: '👁️', label: 'Visibility', value: `${current.visibility} km` },
  ]

  return (
    <div className="grid grid-cols-2 gap-3 w-full">
      {stats.map(stat => (
        <div
          key={stat.label}
          className="bg-white/10 backdrop-blur-md rounded-xl border border-white/20 p-4 flex flex-col gap-1"
        >
          <span className="text-2xl" aria-hidden="true">{stat.icon}</span>
          <span className="text-white/50 text-xs uppercase tracking-wide">{stat.label}</span>
          <span className="text-white font-semibold text-lg">{stat.value}</span>
        </div>
      ))}
    </div>
  )
}
