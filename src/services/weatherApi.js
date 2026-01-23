// Endpoints públicos da Open-Meteo (sem API key).
const GEO_BASE_URL = 'https://geocoding-api.open-meteo.com/v1/search'
const WEATHER_BASE_URL = 'https://api.open-meteo.com/v1/forecast'
const WEATHER_CODES = {
  0: { label: 'Céu limpo', icon: 'https://open-meteo.com/images/weather-icons/clear-day.svg' },
  1: { label: 'Principalmente limpo', icon: 'https://open-meteo.com/images/weather-icons/partly-cloudy-day.svg' },
  2: { label: 'Parcialmente nublado', icon: 'https://open-meteo.com/images/weather-icons/partly-cloudy-day.svg' },
  3: { label: 'Nublado', icon: 'https://open-meteo.com/images/weather-icons/overcast.svg' },
  45: { label: 'Neblina', icon: 'https://open-meteo.com/images/weather-icons/fog.svg' },
  48: { label: 'Neblina gelada', icon: 'https://open-meteo.com/images/weather-icons/fog.svg' },
  51: { label: 'Chuvisco leve', icon: 'https://open-meteo.com/images/weather-icons/drizzle.svg' },
  53: { label: 'Chuvisco moderado', icon: 'https://open-meteo.com/images/weather-icons/drizzle.svg' },
  55: { label: 'Chuvisco intenso', icon: 'https://open-meteo.com/images/weather-icons/drizzle.svg' },
  61: { label: 'Chuva leve', icon: 'https://open-meteo.com/images/weather-icons/rain.svg' },
  63: { label: 'Chuva moderada', icon: 'https://open-meteo.com/images/weather-icons/rain.svg' },
  65: { label: 'Chuva intensa', icon: 'https://open-meteo.com/images/weather-icons/rain.svg' },
  71: { label: 'Neve leve', icon: 'https://open-meteo.com/images/weather-icons/snow.svg' },
  73: { label: 'Neve moderada', icon: 'https://open-meteo.com/images/weather-icons/snow.svg' },
  75: { label: 'Neve intensa', icon: 'https://open-meteo.com/images/weather-icons/snow.svg' },
  80: { label: 'Pancadas leves', icon: 'https://open-meteo.com/images/weather-icons/rain.svg' },
  81: { label: 'Pancadas moderadas', icon: 'https://open-meteo.com/images/weather-icons/rain.svg' },
  82: { label: 'Pancadas fortes', icon: 'https://open-meteo.com/images/weather-icons/rain.svg' },
  95: { label: 'Trovoada', icon: 'https://open-meteo.com/images/weather-icons/thunderstorm.svg' },
  96: { label: 'Trovoada com granizo', icon: 'https://open-meteo.com/images/weather-icons/thunderstorm.svg' },
  99: { label: 'Trovoada forte', icon: 'https://open-meteo.com/images/weather-icons/thunderstorm.svg' },
}

// Converte códigos de clima em rótulo + ícone.
function mapWeatherCode(code) {
  return WEATHER_CODES[code] ?? {
    label: 'Condição desconhecida',
    icon: 'https://open-meteo.com/images/weather-icons/overcast.svg',
  }
}

// Wrapper simples para tratar erros de rede/HTTP.
async function fetchJson(url) {
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error('Falha ao buscar dados do clima.')
  }
  return response.json()
}

// Busca coordenadas a partir do nome da cidade.
async function geocodeCity(city) {
  const url = `${GEO_BASE_URL}?name=${encodeURIComponent(city)}&count=1&language=pt&format=json`
  const data = await fetchJson(url)

  if (!data.results || data.results.length === 0) {
    throw new Error('Cidade não encontrada. Tente outro nome.')
  }

  return data.results[0]
}

// Busca clima atual + forecast diário.
async function getWeather(lat, lon, timezone) {
  const params = new URLSearchParams({
    latitude: lat,
    longitude: lon,
    current: 'temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min',
    timezone,
  })

  const url = `${WEATHER_BASE_URL}?${params.toString()}`
  return fetchJson(url)
}

export async function getWeatherByCity(city) {
  const location = await geocodeCity(city)
  const weather = await getWeather(location.latitude, location.longitude, location.timezone)

  const currentCode = weather.current.weather_code
  const currentInfo = mapWeatherCode(currentCode)

  return {
    location: {
      name: `${location.name}, ${location.country_code}`,
      latitude: location.latitude,
      longitude: location.longitude,
      timezone: location.timezone,
    },
    current: {
      temperatureC: weather.current.temperature_2m,
      feelsLikeC: weather.current.apparent_temperature,
      humidity: weather.current.relative_humidity_2m,
      windKmh: weather.current.wind_speed_10m,
      condition: currentInfo.label,
      icon: currentInfo.icon,
    },
    forecast: weather.daily,
  }
}

export function normalizeForecast(daily) {
  const { time, temperature_2m_min, temperature_2m_max, weather_code } = daily

  return time.map((date, index) => {
    const info = mapWeatherCode(weather_code[index])
    return {
      date,
      minTempC: temperature_2m_min[index],
      maxTempC: temperature_2m_max[index],
      condition: info.label,
      icon: info.icon,
    }
  })
}
