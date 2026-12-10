import { useEffect, useState } from 'react'
import { FiEye } from 'react-icons/fi'
import { useIncidents } from '../context/UseIncidentContext'
import Modal from '../components/Modal'
import Pagination from '../components/Pagination'
import IncidentDetail from '../components/IncidentDetail'
import { folio, fechaLocal } from '../utils/format'

const POR_PAGINA = 10
const celda = 'px-5 py-3.5'
const rotulo = 'mb-1 block text-sm text-slate-500'
const entrada =
  'w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500'

const FILTROS_INICIALES = { desde: '', hasta: '', categoria: '', tecnico: '', prioridad: '' }

function RegistroReportesPage() {
  const { historyIncidents, getHistory, getCategories, getTechnicians, errors } = useIncidents()

  const [filtros, setFiltros] = useState(FILTROS_INICIALES)
  const [codigoEquipo, setCodigoEquipo] = useState('')
  const [categorias, setCategorias] = useState([])
  const [tecnicos, setTecnicos] = useState([])
  const [pagina, setPagina] = useState(1)
  const [ficha, setFicha] = useState(null)

  // Las opciones de los menús de categoría y técnico
  useEffect(() => {
    getCategories(true).then(setCategorias)
    getTechnicians(false).then(setTecnicos)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // El histórico se vuelve a pedir cada vez que cambia un filtro del servidor
  useEffect(() => {
    getHistory(filtros)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filtros])

  const cambiarFiltro = (campo) => (e) => {
    setFiltros((actuales) => ({ ...actuales, [campo]: e.target.value }))
    setPagina(1)
  }

  const texto = codigoEquipo.trim().toLowerCase()
  const lista = historyIncidents.filter(
    (r) => !texto || (r.Equipo?.CodigoEquipo ?? '').toLowerCase().includes(texto)
  )
  const totalHoras =
    Math.round(lista.reduce((suma, r) => suma + (r.HorasTotales ?? 0), 0) * 100) / 100

  const totalPaginas = Math.max(1, Math.ceil(lista.length / POR_PAGINA))
  const paginaActual = Math.min(pagina, totalPaginas)
  const visibles = lista.slice((paginaActual - 1) * POR_PAGINA, paginaActual * POR_PAGINA)

  return (
    <div>
      <h1 className="text-3xl font-semibold text-slate-900">Registro de Reportes</h1>

      <div className="mt-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label htmlFor="desde" className={rotulo}>
              Desde
            </label>
            <input
              id="desde"
              type="date"
              value={filtros.desde}
              onChange={cambiarFiltro('desde')}
              className={entrada}
            />
          </div>
          <div>
            <label htmlFor="hasta" className={rotulo}>
              Hasta
            </label>
            <input
              id="hasta"
              type="date"
              value={filtros.hasta}
              onChange={cambiarFiltro('hasta')}
              className={entrada}
            />
          </div>
          <div>
            <label htmlFor="categoria" className={rotulo}>
              Categoría
            </label>
            <select
              id="categoria"
              value={filtros.categoria}
              onChange={cambiarFiltro('categoria')}
              className={entrada}
            >
              <option value="">Todas</option>
              {categorias.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.Nombre}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="tecnico" className={rotulo}>
              Técnico
            </label>
            <select
              id="tecnico"
              value={filtros.tecnico}
              onChange={cambiarFiltro('tecnico')}
              className={entrada}
            >
              <option value="">Todos</option>
              {tecnicos.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.Nombre}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="equipo" className={rotulo}>
              ID de equipo
            </label>
            <input
              id="equipo"
              value={codigoEquipo}
              onChange={(e) => {
                setCodigoEquipo(e.target.value)
                setPagina(1)
              }}
              placeholder="Ej. TRIT-01"
              autoComplete="off"
              className={entrada}
            />
          </div>
          <div>
            <label htmlFor="prioridad" className={rotulo}>
              Prioridad
            </label>
            <select
              id="prioridad"
              value={filtros.prioridad}
              onChange={cambiarFiltro('prioridad')}
              className={entrada}
            >
              <option value="">Todas</option>
              <option value="Baja">Baja</option>
              <option value="Media">Media</option>
              <option value="Alta">Alta</option>
              <option value="Crítica">Crítica</option>
            </select>
          </div>
        </div>
      </div>

      {errors.length > 0 && (
        <div className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {errors.map((mensaje, i) => (
            <p key={i}>{mensaje}</p>
          ))}
        </div>
      )}

      <p className="mt-5 text-slate-600">{lista.length} resultado(s)</p>

      <div className="mt-3 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[52rem] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className={`${celda} font-semibold`}>Folio</th>
                <th className={`${celda} font-semibold`}>Equipo</th>
                <th className={`${celda} font-semibold`}>Categoría</th>
                <th className={`${celda} font-semibold`}>Reportó</th>
                <th className={`${celda} font-semibold`}>Técnico</th>
                <th className={`${celda} text-right font-semibold`}>Horas totales</th>
                <th className={`${celda} font-semibold`}>Creado</th>
                <th className={celda} />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {visibles.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-5 py-10 text-center text-slate-500">
                    No hay reportes aprobados con esos filtros.
                  </td>
                </tr>
              )}
              {visibles.map((r) => (
                <tr key={r.id} className="hover:bg-slate-50">
                  <td className={`${celda} font-mono text-slate-600`}>{folio(r.id)}</td>
                  <td className={`${celda} font-semibold text-slate-900`}>{r.Equipo?.CodigoEquipo}</td>
                  <td className={`${celda} text-slate-700`}>{r.Categoria?.Nombre}</td>
                  <td className={`${celda} text-slate-700`}>{r.Creador?.Nombre}</td>
                  <td className={`${celda} text-slate-700`}>{r.Tecnico?.Nombre}</td>
                  <td className={`${celda} text-right text-slate-900`}>{r.HorasTotales ?? 0}</td>
                  <td className={`${celda} text-slate-600`}>{fechaLocal(r.FechaCreacion)}</td>
                  <td className={`${celda} text-right`}>
                    <button
                      onClick={() => setFicha(r)}
                      className="inline-flex items-center gap-1.5 text-sm text-slate-700 hover:text-slate-900"
                    >
                      <FiEye size={16} /> Ver detalle
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot className="border-t border-slate-200 bg-slate-50 font-semibold text-slate-900">
              <tr>
                <td colSpan={5} className={celda}>
                  Total: {lista.length} incidencia(s)
                </td>
                <td className={`${celda} text-right`}>{totalHoras} h</td>
                <td colSpan={2} className={celda} />
              </tr>
            </tfoot>
          </table>
        </div>

        {totalPaginas > 1 && (
          <div className="flex justify-end border-t border-slate-200 px-5 py-3">
            <Pagination pagina={paginaActual} totalPaginas={totalPaginas} onCambiar={setPagina} />
          </div>
        )}
      </div>

      {ficha && (
        <Modal titulo={`Ficha · ${folio(ficha.id)}`} onCerrar={() => setFicha(null)} ancho="max-w-3xl">
          <IncidentDetail reporte={ficha} mostrarHoras etiquetaLinea="Línea de estados" />
        </Modal>
      )}
    </div>
  )
}

export default RegistroReportesPage