import { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import { useEquipment } from '../context/UseEquipmentContext'
import { useCategories } from '../context/UseCategoryContext'
import { ActiveBadge } from './Badges'
import Modal from './Modal'
import Pagination from './Pagination'
import ConfirmDialog from './ConfirmDialog'
import EquipmentForm from './EquipmentForm'

const POR_PAGINA = 5
const celda = 'px-5 py-3.5'
const entrada =
  'rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500'
const accion = 'text-sm text-slate-600 hover:text-slate-900'

function EquiposTab() {
  const {
    equipment,
    getEquipment,
    createEquipment,
    updateEquipment,
    setEquipmentStatus,
    deleteEquipment,
    errors,
  } = useEquipment()
  const { categories, getCategories } = useCategories()

  const [busqueda, setBusqueda] = useState('')
  const [estado, setEstado] = useState('')
  const [pagina, setPagina] = useState(1)
  const [modal, setModal] = useState(null) // { tipo, equipo }
  const [procesando, setProcesando] = useState(false)

  useEffect(() => {
    getEquipment()
    getCategories()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const texto = busqueda.trim().toLowerCase()
  const filtrados = equipment.filter((e) => {
    const coincideTexto =
      !texto ||
      e.CodigoEquipo.toLowerCase().includes(texto) ||
      e.Nombre.toLowerCase().includes(texto) ||
      (e.Categoria?.Nombre ?? '').toLowerCase().includes(texto)
    const coincideEstado = estado === '' || (estado === 'activos' ? e.Activo : !e.Activo)
    return coincideTexto && coincideEstado
  })

  const totalPaginas = Math.max(1, Math.ceil(filtrados.length / POR_PAGINA))
  const paginaActual = Math.min(pagina, totalPaginas)
  const visibles = filtrados.slice((paginaActual - 1) * POR_PAGINA, paginaActual * POR_PAGINA)

  const cerrar = () => setModal(null)

  const crear = async (datos) => {
    const creado = await createEquipment(datos)
    if (creado) {
      toast.success('Equipo creado')
      cerrar()
    }
  }

  const guardarCambios = async (datos) => {
    const actualizado = await updateEquipment(modal.equipo.id, datos)
    if (actualizado) {
      toast.success('Equipo actualizado')
      cerrar()
    }
  }

  const confirmarEstado = async () => {
    setProcesando(true)
    const activar = !modal.equipo.Activo
    const hecho = await setEquipmentStatus(modal.equipo.id, activar)
    setProcesando(false)
    if (hecho) {
      toast.success(activar ? 'Equipo activado' : 'Equipo desactivado')
      cerrar()
    }
  }

  const confirmarEliminacion = async () => {
    setProcesando(true)
    const hecho = await deleteEquipment(modal.equipo.id)
    setProcesando(false)
    if (hecho) {
      toast.success('Equipo eliminado')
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
          placeholder="Buscar por código, nombre o categoría..."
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
          <option value="">Todos</option>
          <option value="activos">Activos</option>
          <option value="inactivos">Inactivos</option>
        </select>
        <button
          onClick={() => setModal({ tipo: 'crear' })}
          className="rounded-lg bg-amber-600 px-5 py-2.5 font-semibold text-white hover:bg-amber-700 sm:ml-auto"
        >
          + Nuevo equipo
        </button>
      </div>

      <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[48rem] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className={`${celda} font-semibold`}>Código</th>
                <th className={`${celda} font-semibold`}>Nombre</th>
                <th className={`${celda} font-semibold`}>Categoría</th>
                <th className={`${celda} font-semibold`}>Estado</th>
                <th className={`${celda} text-right font-semibold`}>Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {visibles.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-5 py-10 text-center text-slate-500">
                    No hay equipos para mostrar.
                  </td>
                </tr>
              )}
              {visibles.map((e) => (
                <tr key={e.id} className="hover:bg-slate-50">
                  <td className={`${celda} font-mono font-semibold text-slate-900`}>{e.CodigoEquipo}</td>
                  <td className={`${celda} text-slate-800`}>{e.Nombre}</td>
                  <td className={`${celda} text-slate-700`}>{e.Categoria?.Nombre}</td>
                  <td className={celda}>
                    <ActiveBadge activo={e.Activo} />
                  </td>
                  <td className={celda}>
                    <div className="flex flex-wrap items-center justify-end gap-x-4 gap-y-1">
                      <button onClick={() => setModal({ tipo: 'editar', equipo: e })} className={accion}>
                        Editar
                      </button>
                      <button onClick={() => setModal({ tipo: 'estado', equipo: e })} className={accion}>
                        {e.Activo ? 'Desactivar' : 'Activar'}
                      </button>
                      <button
                        onClick={() => setModal({ tipo: 'eliminar', equipo: e })}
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
          <p className="text-sm text-slate-500">{filtrados.length} equipo(s)</p>
          <Pagination pagina={paginaActual} totalPaginas={totalPaginas} onCambiar={setPagina} />
        </div>
      </div>

      {modal?.tipo === 'crear' && (
        <Modal titulo="Nuevo equipo" onCerrar={cerrar} ancho="max-w-lg">
          <EquipmentForm
            categorias={categories}
            submitLabel="Guardar"
            onSubmit={crear}
            onCancel={cerrar}
          />
        </Modal>
      )}

      {modal?.tipo === 'editar' && (
        <Modal titulo="Editar equipo" onCerrar={cerrar} ancho="max-w-lg">
          <EquipmentForm
            equipment={modal.equipo}
            categorias={categories}
            submitLabel="Guardar"
            onSubmit={guardarCambios}
            onCancel={cerrar}
          />
        </Modal>
      )}

      {modal?.tipo === 'estado' && (
        <ConfirmDialog
          titulo={modal.equipo.Activo ? 'Desactivar equipo' : 'Activar equipo'}
          mensaje={
            modal.equipo.Activo
              ? `${modal.equipo.CodigoEquipo} ya no admitirá reportes nuevos.`
              : `${modal.equipo.CodigoEquipo} volverá a admitir reportes. Su categoría debe estar activa.`
          }
          textoConfirmar={modal.equipo.Activo ? 'Desactivar' : 'Activar'}
          variante={modal.equipo.Activo ? 'peligro' : 'primario'}
          errores={errors}
          cargando={procesando}
          onConfirmar={confirmarEstado}
          onCerrar={cerrar}
        />
      )}

      {modal?.tipo === 'eliminar' && (
        <ConfirmDialog
          titulo="Eliminar equipo"
          mensaje={`Se eliminará definitivamente el equipo ${modal.equipo.CodigoEquipo}. Solo es posible si no tiene reportes asociados; si los tiene, desactívalo en su lugar.`}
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

export default EquiposTab