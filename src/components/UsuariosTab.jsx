import { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import { useAuth } from '../context/UseAuthContext'
import { useUsers } from '../context/UseUserContext'
import { RoleBadge, ActiveBadge } from './Badges'
import Modal from './Modal'
import Pagination from './Pagination'
import ConfirmDialog from './ConfirmDialog'
import UserForm from './UserForm'
import PasswordResetModal from './PasswordResetModal'

const POR_PAGINA = 5
const celda = 'px-5 py-3.5'
const entrada =
  'rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500'
const accion = 'text-sm text-slate-600 hover:text-slate-900'

function UsuariosTab() {
  const { user } = useAuth()
  const { users, getUsers, createUser, updateUser, setUserStatus, deleteUser, errors } = useUsers()

  const [busqueda, setBusqueda] = useState('')
  const [estado, setEstado] = useState('')
  const [pagina, setPagina] = useState(1)
  const [modal, setModal] = useState(null) // { tipo, usuario }
  const [procesando, setProcesando] = useState(false)

  useEffect(() => {
    getUsers()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const texto = busqueda.trim().toLowerCase()
  const filtrados = users.filter((u) => {
    const coincideTexto =
      !texto ||
      u.Nombre.toLowerCase().includes(texto) ||
      u.Correo.toLowerCase().includes(texto) ||
      u.Rol.toLowerCase().includes(texto)
    const coincideEstado =
      estado === '' || (estado === 'activos' ? u.Activo : !u.Activo)
    return coincideTexto && coincideEstado
  })

  const totalPaginas = Math.max(1, Math.ceil(filtrados.length / POR_PAGINA))
  const paginaActual = Math.min(pagina, totalPaginas)
  const visibles = filtrados.slice((paginaActual - 1) * POR_PAGINA, paginaActual * POR_PAGINA)

  const cerrar = () => setModal(null)

  const crear = async (datos) => {
    const creado = await createUser(datos)
    if (creado) {
      toast.success('Usuario creado')
      cerrar()
    }
  }

  const guardarCambios = async (datos) => {
    const actualizado = await updateUser(modal.usuario.id, datos)
    if (actualizado) {
      toast.success('Usuario actualizado')
      cerrar()
    }
  }

  const confirmarEstado = async () => {
    setProcesando(true)
    const activar = !modal.usuario.Activo
    const hecho = await setUserStatus(modal.usuario.id, activar)
    setProcesando(false)
    if (hecho) {
      toast.success(activar ? 'Usuario activado' : 'Usuario desactivado')
      cerrar()
    }
  }

  const confirmarEliminacion = async () => {
    setProcesando(true)
    const hecho = await deleteUser(modal.usuario.id)
    setProcesando(false)
    if (hecho) {
      toast.success('Usuario eliminado')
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
          placeholder="Buscar por nombre, correo o rol..."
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
          + Nuevo usuario
        </button>
      </div>

      <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[52rem] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className={`${celda} font-semibold`}>Nombre</th>
                <th className={`${celda} font-semibold`}>Correo</th>
                <th className={`${celda} font-semibold`}>Rol</th>
                <th className={`${celda} font-semibold`}>Estado</th>
                <th className={`${celda} text-right font-semibold`}>Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {visibles.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-5 py-10 text-center text-slate-500">
                    No hay usuarios para mostrar.
                  </td>
                </tr>
              )}
              {visibles.map((u) => {
                const propio = u.id === user.id
                return (
                  <tr key={u.id} className="hover:bg-slate-50">
                    <td className={`${celda} font-semibold text-slate-900`}>
                      {u.Nombre}
                      {propio && <span className="ml-2 text-xs font-normal text-slate-400">(tú)</span>}
                    </td>
                    <td className={`${celda} text-slate-700`}>{u.Correo}</td>
                    <td className={celda}>
                      <RoleBadge valor={u.Rol} />
                    </td>
                    <td className={celda}>
                      <ActiveBadge activo={u.Activo} />
                    </td>
                    <td className={celda}>
                      <div className="flex flex-wrap items-center justify-end gap-x-4 gap-y-1">
                        <button onClick={() => setModal({ tipo: 'editar', usuario: u })} className={accion}>
                          Editar
                        </button>
                        <button onClick={() => setModal({ tipo: 'password', usuario: u })} className={accion}>
                          Contraseña
                        </button>
                        {!propio && (
                          <button onClick={() => setModal({ tipo: 'estado', usuario: u })} className={accion}>
                            {u.Activo ? 'Desactivar' : 'Activar'}
                          </button>
                        )}
                        {!propio && (
                          <button
                            onClick={() => setModal({ tipo: 'eliminar', usuario: u })}
                            className="text-sm text-red-600 hover:text-red-700"
                          >
                            Eliminar
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-200 px-5 py-3 sm:flex-row">
          <p className="text-sm text-slate-500">{filtrados.length} usuario(s)</p>
          <Pagination pagina={paginaActual} totalPaginas={totalPaginas} onCambiar={setPagina} />
        </div>
      </div>

      {modal?.tipo === 'crear' && (
        <Modal titulo="Nuevo usuario" onCerrar={cerrar} ancho="max-w-lg">
          <UserForm submitLabel="Guardar" onSubmit={crear} onCancel={cerrar} />
        </Modal>
      )}

      {modal?.tipo === 'editar' && (
        <Modal titulo="Editar usuario" onCerrar={cerrar} ancho="max-w-lg">
          <UserForm
            user={modal.usuario}
            esPropio={modal.usuario.id === user.id}
            submitLabel="Guardar"
            onSubmit={guardarCambios}
            onCancel={cerrar}
          />
        </Modal>
      )}

      {modal?.tipo === 'password' && (
        <PasswordResetModal
          usuario={modal.usuario}
          onCerrar={cerrar}
          onGuardado={() => {
            toast.success('Contraseña restablecida')
            cerrar()
          }}
        />
      )}

      {modal?.tipo === 'estado' && (
        <ConfirmDialog
          titulo={modal.usuario.Activo ? 'Desactivar usuario' : 'Activar usuario'}
          mensaje={
            modal.usuario.Activo
              ? `${modal.usuario.Nombre} ya no podrá iniciar sesión. Puedes volver a activarlo cuando quieras.`
              : `${modal.usuario.Nombre} podrá volver a iniciar sesión.`
          }
          textoConfirmar={modal.usuario.Activo ? 'Desactivar' : 'Activar'}
          variante={modal.usuario.Activo ? 'peligro' : 'primario'}
          errores={errors}
          cargando={procesando}
          onConfirmar={confirmarEstado}
          onCerrar={cerrar}
        />
      )}

      {modal?.tipo === 'eliminar' && (
        <ConfirmDialog
          titulo="Eliminar usuario"
          mensaje={`Se eliminará definitivamente a ${modal.usuario.Nombre}. Solo es posible si no tiene reportes ni bitácoras; si los tiene, desactívalo en su lugar.`}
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

export default UsuariosTab
