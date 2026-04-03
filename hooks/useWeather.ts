'use client'
import { useState } from 'react'
import { fetchWeather, WttrResponse } from '@/lib/wttr'

interface UseWeatherReturn {
  data: WttrResponse | null
  loading: boolean
  error: string | null
  search: (city: string) => Promise<void>
}

export function useWeather(): UseWeatherReturn {
  const [data, setData] = useState<WttrResponse | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function search(city: string) {
    if (!city.trim()) return
    setLoading(true)
    setError(null)
    try {
      const result = await fetchWeather(city)
      setData(result)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unknown error')
      setData(null)
    } finally {
      setLoading(false)
    }
  }

  return { data, loading, error, search }
}
