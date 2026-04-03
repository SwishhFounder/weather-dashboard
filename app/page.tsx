'use client'
import { useWeather } from '@/hooks/useWeather'
import SearchBar from '@/components/SearchBar'
import WeatherCard from '@/components/WeatherCard'
import StatsGrid from '@/components/StatsGrid'
import ForecastStrip from '@/components/ForecastStrip'

export default function Home() {
  const { data, loading, error, search } = useWeather()

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 gap-6">
      <div className="w-full max-w-xl flex flex-col gap-4">
        <SearchBar onSearch={search} loading={loading} />

        {!data && !loading && !error && (
          <p className="text-white/50 text-center text-lg py-8">
            🌤️ Search for a city to see weather
          </p>
        )}

        {loading && (
          <div className="flex justify-center py-8">
            <div className="animate-spin border-4 border-blue-400 border-t-transparent rounded-full w-12 h-12 mx-auto" />
          </div>
        )}

        {error && (
          <div className="bg-red-500/20 border border-red-400/30 rounded-2xl p-6 text-red-300 text-center">
            {error}
          </div>
        )}

        {data && !loading && (
          <>
            <WeatherCard data={data} />
            <StatsGrid current={data.current_condition[0]} />
            <ForecastStrip days={data.weather} />
          </>
        )}
      </div>
    </div>
  )
}
