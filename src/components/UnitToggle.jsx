// Botões para alternar entre Celsius e Fahrenheit.
function UnitToggle({ unit, onChange }) {
  return (
    <div className="flex items-center gap-2 rounded-full border border-white/10 bg-slate-900/60 p-1 text-xs font-semibold text-white">
      <button
        className={`rounded-full px-4 py-2 transition ${
          unit === 'c' ? 'bg-white text-slate-900' : 'text-slate-300'
        }`}
        onClick={() => onChange('c')}
        type="button"
      >
        °C
      </button>
      <button
        className={`rounded-full px-4 py-2 transition ${
          unit === 'f' ? 'bg-white text-slate-900' : 'text-slate-300'
        }`}
        onClick={() => onChange('f')}
        type="button"
      >
        °F
      </button>
    </div>
  )
}

export default UnitToggle
