import Modal from './Modal'
import ErrorBox from './ErrorBox'

function ConfirmDialog({
  titulo,
  mensaje,
  textoConfirmar,
  variante = 'peligro',
  errores = [],
  cargando,
  onConfirmar,
  onCerrar,
}) {
  const colorBoton =
    variante === 'peligro' ? 'bg-red-600 hover:bg-red-700' : 'bg-amber-600 hover:bg-amber-700'

  return (
    <Modal titulo={titulo} onCerrar={onCerrar} ancho="max-w-md">
      <ErrorBox errores={errores} />
      <p className="text-slate-600">{mensaje}</p>
      <div className="mt-6 flex justify-end gap-3">
        <button
          onClick={onCerrar}
          className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-slate-700 hover:bg-slate-50"
        >
          Volver
        </button>
        <button
          onClick={onConfirmar}
          disabled={cargando}
          className={`rounded-lg px-5 py-2.5 font-semibold text-white disabled:opacity-60 ${colorBoton}`}
        >
          {cargando ? 'Procesando...' : textoConfirmar}
        </button>
      </div>
    </Modal>
  )
}

export default ConfirmDialog