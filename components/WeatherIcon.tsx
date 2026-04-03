interface WeatherIconProps {
  code: string | number
  size?: 'sm' | 'md' | 'lg'
}

const sizeMap = {
  sm: 'text-2xl',
  md: 'text-4xl',
  lg: 'text-7xl',
}

function getEmoji(code: string | number): { emoji: string; description: string } {
  const c = Number(code)
  if (c === 113) return { emoji: '☀️', description: 'Sunny' }
  if (c === 116) return { emoji: '⛅', description: 'Partly cloudy' }
  if (c === 119 || c === 122) return { emoji: '☁️', description: 'Cloudy' }
  if (c === 143) return { emoji: '🌫️', description: 'Foggy' }
  if (c === 176 || c === 263 || c === 266) return { emoji: '🌦️', description: 'Light rain' }
  if (c === 179 || c === 227 || c === 230) return { emoji: '🌨️', description: 'Snow' }
  if (c === 200 || c === 386 || c === 389) return { emoji: '⛈️', description: 'Thunderstorm' }
  if (c >= 293 && c <= 308) return { emoji: '🌧️', description: 'Rain' }
  if (c >= 311 && c <= 320) return { emoji: '🌨️', description: 'Sleet' }
  if (c >= 323 && c <= 335) return { emoji: '❄️', description: 'Snow' }
  return { emoji: '🌡️', description: 'Weather' }
}

export default function WeatherIcon({ code, size = 'md' }: WeatherIconProps) {
  const { emoji, description } = getEmoji(code)
  const sizeClass = sizeMap[size]
  return (
    <span className={sizeClass} role="img" aria-label={description}>
      {emoji}
    </span>
  )
}
