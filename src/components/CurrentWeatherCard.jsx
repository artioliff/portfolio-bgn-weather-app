// Card principal com os dados do clima atual.
function CurrentWeatherCard({ city, summary }) {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/50 p-6">
      <div className="absolute -right-20 -top-24 h-48 w-48 rounded-full bg-sky-400/20 blur-3xl" />
      <div className="absolute -left-24 -bottom-16 h-48 w-48 rounded-full bg-emerald-400/20 blur-3xl" />

      <div className="relative flex flex-col gap-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
              Agora em
            </p>
            <h3 className="text-2xl font-semibold text-white">{city}</h3>
            <p className="mt-2 text-sm text-slate-300">{summary.condition}</p>
          </div>
          <div className="text-right">
            <img
              alt={summary.condition}
              className="h-12 w-12"
              src={summary.icon}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
              Temperatura
            </p>
            <p className="text-4xl font-semibold text-white">
              {summary.temperature}
            </p>
            <p className="text-sm text-slate-300">
              Sensação: {summary.feelsLike}
            </p>
          </div>

          <div className="flex gap-6 text-sm text-slate-300">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                Umidade
              </p>
              <p className="text-lg font-semibold text-white">
                {summary.humidity}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                Vento
              </p>
              <p className="text-lg font-semibold text-white">{summary.wind}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CurrentWeatherCard
