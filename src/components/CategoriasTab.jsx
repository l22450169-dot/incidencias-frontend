import { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import { useCategories } from '../context/UseCategoryContext'
import { RiskBadge, ActiveBadge } from './Badges'
import Modal from './Modal'
import Pagination from './Pagination'
import ConfirmDialog from './ConfirmDialog'
import CategoryForm from './CategoryForm'

const POR_PAGINA = 5
const celda = 'px-5 py-3.5'
const entrada =
  'rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500'
const accion = 'text-sm text-slate-600 hover:text-slate-900'

function CategoriasTab() {
  const {
    categories,
    getCategories,
    createCategory,
    updateCategory,
    setCategoryStatus,
    deleteCategory,
    errors,
  } = useCategories()

  const [busqueda, setBusqueda] = useState('')
  const [estado, setEstado] = useState('')
  const [pagina, setPagina] = useState(1)
  const [modal, setModal] = useState(null) // { tipo, categoria }
  const [procesando, setProcesando] = useState(false)

  useEffect(() => {
    getCategories()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const texto = busqueda.trim().toLowerCase()
  const filtradas = categories.filter((c) => {
    const coincideTexto =
      !texto ||
      c.CodigoCategoria.toLowerCase().includes(texto) ||
      c.Nombre.toLowerCase().includes(texto) ||
      (c.Descripcion ?? '').toLowerCase().includes(texto)
    const coincideEstado = estado === '' || (estado === 'activas' ? c.Activo : !c.Activo)
    return coincideTexto && coincideEstado
  })

  const totalPaginas = Math.max(1, Math.ceil(filtradas.length / POR_PAGINA))
  const paginaActual = Math.min(pagina, totalPaginas)
  const visibles = filtradas.slice((paginaActual - 1) * POR_PAGINA, paginaActual * POR_PAGINA)

  const cerrar = () => setModal(null)

  const crear = async (datos) => {
    const creada = await createCategory(datos)
    if (creada) {
      toast.success('Categoría creada')
      cerrar()
    }
  }

  const guardarCambios = async (datos) => {
    const actualizada = await updateCategory(modal.categoria.id, datos)
    if (actualizada) {
      toast.success('Categoría actualizada')
      cerrar()
    }
  }

  const confirmarEstado = async () => {
    setProcesando(true)
    const activar = !modal.categoria.Activo
    const hecho = await setCategoryStatus(modal.categoria.id, activar)
    setProcesando(false)
    if (hecho) {
      toast.success(activar ? 'Categoría activada' : 'Categoría desactivada')
      cerrar()
    }
  }

  const confirmarEliminacion = async () => {
    setProcesando(true)
    const hecho = await deleteCategory(modal.categoria.id)
    setProcesando(false)
    if (hecho) {
      toast.success('Categoría eliminada')
      cerrar()
    }
  }

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          value={busqueda}
          onChange={(e) => {
            setBusqueda(e.target.value)
            setPagina(1)
          }}
          placeholder="Buscar por código, nombre o descripción..."
          className={`${entrada} sm:w-80`}
        />
        <select
          value={estado}
          onChange={(e) => {
            setEstado(e.target.value)
            setPagina(1)
          }}
          className={`${entrada} sm:w-40`}
        >
          <option value="">Todas</option>
          <option value="activas">Activas</option>
          <option value="inactivas">Inactivas</option>
        </select>
        <button
          onClick={() => setModal({ tipo: 'crear' })}
          className="rounded-lg bg-amber-600 px-5 py-2.5 font-semibold text-white hover:bg-amber-700 sm:ml-auto"
        >
          + Nueva categoría
        </button>
      </div>

      <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[56rem] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className={`${celda} font-semibold`}>Código</th>
                <th className={`${celda} font-semibold`}>Nombre</th>
                <th className={`${celda} font-semibold`}>Descripción</th>
                <th className={`${celda} font-semibold`}>Riesgo</th>
                <th className={`${celda} font-semibold`}>Estado</th>
                <th className={`${celda} text-right font-semibold`}>Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {visibles.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-5 py-10 text-center text-slate-500">
                    No hay categorías para mostrar.
                  </td>
                </tr>
              )}
              {visibles.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50">
                  <td className={`${celda} font-mono text-slate-700`}>{c.CodigoCategoria}</td>
                  <td className={`${celda} font-semibold text-slate-900`}>{c.Nombre}</td>
                  <td className={`${celda} text-slate-600`}>
                    <div className="max-w-xs truncate">{c.Descripcion || '—'}</div>
                  </td>
                  <td className={celda}>
                    <RiskBadge valor={c.NivelRiesgo} />
                  </td>
                  <td className={celda}>
                    <ActiveBadge activo={c.Activo} />
                  </td>
                  <td className={celda}>
                    <div className="flex flex-wrap items-center justify-end gap-x-4 gap-y-1">
                      <button onClick={() => setModal({ tipo: 'editar', categoria: c })} className={accion}>
                        Editar
                      </button>
                      <button onClick={() => setModal({ tipo: 'estado', categoria: c })} className={accion}>
                        {c.Activo ? 'Desactivar' : 'Activar'}
                      </button>
                      <button
                        onClick={() => setModal({ tipo: 'eliminar', categoria: c })}
                        className="text-sm text-red-600 hover:text-red-700"
                      >
                        Eliminar
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-200 px-5 py-3 sm:flex-row">
          <p className="text-sm text-slate-500">{filtradas.length} categoría(s)</p>
          <Pagination pagina={paginaActual} totalPaginas={totalPaginas} onCambiar={setPagina} />
        </div>
      </div>

      {modal?.tipo === 'crear' && (
        <Modal titulo="Nueva categoría" onCerrar={cerrar} ancho="max-w-lg">
          <CategoryForm submitLabel="Guardar" onSubmit={crear} onCancel={cerrar} />
        </Modal>
      )}

      {modal?.tipo === 'editar' && (
        <Modal titulo="Editar categoría" onCerrar={cerrar} ancho="max-w-lg">
          <CategoryForm
            category={modal.categoria}
            submitLabel="Guardar"
            onSubmit={guardarCambios}
            onCancel={cerrar}
          />
        </Modal>
      )}

      {modal?.tipo === 'estado' && (
        <ConfirmDialog
          titulo={modal.categoria.Activo ? 'Desactivar categoría' : 'Activar categoría'}
          mensaje={
            modal.categoria.Activo
              ? `${modal.categoria.Nombre} dejará de ofrecerse al crear equipos. Solo se puede desactivar si no tiene equipos activos.`
              : `${modal.categoria.Nombre} volverá a ofrecerse al crear equipos.`
          }
          textoConfirmar={modal.categoria.Activo ? 'Desactivar' : 'Activar'}
          variante={modal.categoria.Activo ? 'peligro' : 'primario'}
          errores={errors}
          cargando={procesando}
          onConfirmar={confirmarEstado}
          onCerrar={cerrar}
        />
      )}

      {modal?.tipo === 'eliminar' && (
        <ConfirmDialog
          titulo="Eliminar categoría"
          mensaje={`Se eliminará definitivamente la categoría ${modal.categoria.Nombre}. Solo es posible si no tiene equipos asociados; si los tiene, desactívala en su lugar.`}
          textoConfirmar="Eliminar"
          errores={errors}
          cargando={procesando}
          onConfirmar={confirmarEliminacion}
          onCerrar={cerrar}
        />
      )}
    </div>
  )
}

export default CategoriasTab