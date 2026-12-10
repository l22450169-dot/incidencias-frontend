const boton =
  'rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:text-slate-300 disabled:hover:bg-white'

function Pagination({ pagina, totalPaginas, onCambiar }) {
  return (
    <div className="flex items-center gap-3">
      <button className={boton} disabled={pagina <= 1} onClick={() => onCambiar(pagina - 1)}>
        Anterior
      </button>
      <span className="text-sm text-slate-600">
        Pág {pagina} de {totalPaginas}
      </span>
      <button
        className={boton}
        disabled={pagina >= totalPaginas}
        onClick={() => onCambiar(pagina + 1)}
      >
        Siguiente
      </button>
    </div>
  )
}

export default Pagination