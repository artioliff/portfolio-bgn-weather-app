// Lista de atalhos para cidades sugeridas.
function QuickCities({ cities, onSelect }) {
  return (
    <div className="flex flex-wrap gap-2">
      {cities.map((city) => (
        <button
          key={city}
          className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:bg-white/15"
          onClick={() => onSelect(city)}
          type="button"
        >
          {city}
        </button>
      ))}
    </div>
  )
}

export default QuickCities
