// Barra de busca controlada para digitar e disparar a pesquisa.
function SearchBar({ query, setQuery, onSearch }) {
  function handleSubmit(event) {
    event.preventDefault()
    onSearch(query)
  }

  return (
    <form className="flex flex-1 flex-wrap gap-3" onSubmit={handleSubmit}>
      <label className="flex w-full flex-col gap-2 text-sm font-medium text-slate-300 md:w-auto md:min-w-[280px]">
        Cidade
        <input
          className="rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-3 text-base text-white outline-none transition focus:border-white/40"
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Ex.: São Paulo"
          value={query}
        />
      </label>
      <button
        className="h-12 rounded-2xl bg-gradient-to-r from-sky-500 via-indigo-500 to-violet-500 px-5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:-translate-y-0.5"
        type="submit"
      >
        Buscar
      </button>
    </form>
  )
}

export default SearchBar
