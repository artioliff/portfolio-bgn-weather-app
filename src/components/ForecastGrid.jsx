// Grid com previsão diária (mín/max + condição).
function ForecastGrid({ items }) {
  return (
    <div className="mt-6 grid gap-3 md:grid-cols-2">
      {items.map((item) => (
        <div
          key={item.date}
          className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-900/50 px-4 py-3"
        >
          <div>
            <p className="text-sm font-semibold text-white">{item.label}</p>
            <p className="text-xs text-slate-300">{item.condition}</p>
          </div>
          <div className="flex items-center gap-3">
            <img
              alt={item.condition}
              className="h-10 w-10"
              src={item.icon}
            />
            <div className="text-right text-sm text-slate-200">
              <p>
                <span className="text-white">{item.tempMax}</span> /{' '}
                <span className="text-slate-400">{item.tempMin}</span>
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default ForecastGrid
