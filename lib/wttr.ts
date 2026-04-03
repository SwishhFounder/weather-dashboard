export interface WttrWeatherDesc { value: string }
export interface WttrCurrentCondition {
  temp_C: string
  FeelsLikeC: string
  humidity: string
  windspeedKmph: string
  winddir16Point: string
  visibility: string
  weatherDesc: WttrWeatherDesc[]
  weatherCode: string
}
export interface WttrWeatherDay {
  date: string
  maxtempC: string
  mintempC: string
  hourly: Array<{
    weatherDesc: WttrWeatherDesc[]
    weatherCode: string
  }>
}
export interface WttrAreaName { value: string }
export interface WttrNearestArea {
  areaName: WttrAreaName[]
  country: WttrAreaName[]
}
export interface WttrResponse {
  current_condition: WttrCurrentCondition[]
  weather: WttrWeatherDay[]
  nearest_area: WttrNearestArea[]
}

export async function fetchWeather(city: string): Promise<WttrResponse> {
  const res = await fetch(`https://wttr.in/${encodeURIComponent(city)}?format=j1`)
  if (!res.ok) throw new Error(`Failed to fetch weather for "${city}"`)
  const data: WttrResponse = await res.json()
  if (!data.nearest_area || data.nearest_area.length === 0) {
    throw new Error(`City not found: "${city}"`)
  }
  return data
}
