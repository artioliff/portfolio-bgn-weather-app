import { useEffect, useMemo, useState } from 'react'
import CurrentWeatherCard from './components/CurrentWeatherCard.jsx'
import ForecastGrid from './components/ForecastGrid.jsx'
import QuickCities from './components/QuickCities.jsx'
import SearchBar from './components/SearchBar.jsx'
import UnitToggle from './components/UnitToggle.jsx'
import { getWeatherByCity, normalizeForecast } from './services/weatherApi.js'
import {
  formatDayLabel,
  formatTemperature,
  formatWindSpeed,
} from './utils/formatters.js'

// Sugestões rápidas para testar o app sem digitar.
const QUICK_CITIES = ['São Paulo', 'Rio de Janeiro', 'Bauru', 'Curitiba']
const STORAGE_KEY = 'weatherapp:lastCity'

function App() {
  // Busca controlada (input) para manter o valor digitado sincronizado.
  const [query, setQuery] = useState('')

  // Cidade atual que está sendo exibida no painel.
  const [city, setCity] = useState('')

  // Unidade atual: 'c' ou 'f'.
  const [unit, setUnit] = useState('c')

  // Dados completos do clima atual + forecast.
  const [weather, setWeather] = useState(null)

  // Estados de UI para feedback.
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Resumo para exibição (derivado do estado completo).
  const summary = useMemo(() => {
    if (!weather) return null

    return {
      location: weather.location,
      condition: weather.current.condition,
      temperature: formatTemperature(weather.current.temperatureC, unit),
      feelsLike: formatTemperature(weather.current.feelsLikeC, unit),
      humidity: `${weather.current.humidity}%`,
      wind: formatWindSpeed(weather.current.windKmh, unit),
      icon: weather.current.icon,
    }
  }, [weather, unit])

  // Forecast formatado e pronto para o grid.
  const forecast = useMemo(() => {
    if (!weather) return []
    return normalizeForecast(weather.forecast).map((item) => ({
      ...item,
      label: formatDayLabel(item.date),
      tempMin: formatTemperature(item.minTempC, unit),
      tempMax: formatTemperature(item.maxTempC, unit),
    }))
  }, [weather, unit])

  // Função central que busca clima + atualiza todos os estados necessários.
  async function handleSearch(nextCity) {
    if (!nextCity.trim()) return

    setLoading(true)
    setError('')

    try {
      const data = await getWeatherByCity(nextCity)
      setWeather(data)
      setCity(data.location.name)
      setQuery(data.location.name)
      localStorage.setItem(STORAGE_KEY, data.location.name)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  // Carrega a última cidade salva ao abrir o app.
  useEffect(() => {
    const lastCity = localStorage.getItem(STORAGE_KEY)
    if (lastCity) {
      handleSearch(lastCity)
    } else {
      // Cidade padrão para primeira experiência.
      handleSearch('São Paulo')
    }
  }, [])

  return (
    <div className="min-h-screen px-5 py-10 md:px-10">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10">
        <header className="flex flex-col gap-3 text-left">
          <p className="text-xs uppercase tracking-[0.35em] text-slate-400">
            Weather App
          </p>
          <h1 className="font-display text-4xl font-semibold text-white md:text-6xl">
            Clima bonito, dados precisos, rotina leve.
          </h1>
          <p className="max-w-2xl text-base text-slate-300 md:text-lg">
            Busque por cidades, acompanhe a sensação térmica e veja os próximos
            dias em um painel elegante.
          </p>
        </header>

        <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-3xl border border-white/10 bg-white/10 p-6 shadow-[0_35px_70px_-50px_rgba(15,23,42,0.9)] backdrop-blur">
            <div className="flex flex-col gap-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <SearchBar
                  onSearch={handleSearch}
                  query={query}
                  setQuery={setQuery}
                />
                <UnitToggle unit={unit} onChange={setUnit} />
              </div>

              <QuickCities
                cities={QUICK_CITIES}
                onSelect={(name) => handleSearch(name)}
              />

              {loading && (
                <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-4 text-sm text-slate-300">
                  Buscando dados da cidade...
                </div>
              )}

              {error && (
                <div className="rounded-2xl border border-rose-500/40 bg-rose-500/10 p-4 text-sm text-rose-200">
                  {error}
                </div>
              )}

              {summary && !loading && !error && (
                <CurrentWeatherCard city={city} summary={summary} />
              )}
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur">
            <h2 className="text-xl font-semibold text-white">
              Previsão para os próximos dias
            </h2>
            <p className="mt-2 text-sm text-slate-300">
              Temperatura mínima e máxima com condição predominante.
            </p>
            <ForecastGrid items={forecast} />
          </div>
        </section>
      </div>
    </div>
  )
}

export default App
