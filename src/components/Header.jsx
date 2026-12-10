import { FiLogOut, FiMenu } from 'react-icons/fi'
import { useAuth } from '../context/UseAuthContext'

function Header({ titulo, onMenu }) {
  const { user, logout } = useAuth()

  return (
    <header className="fixed inset-x-0 top-0 z-40 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 lg:px-6">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenu}
          aria-label="Abrir menú"
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
        >
          <FiMenu size={22} />
        </button>
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-sm font-bold text-white">
          SP
        </div>
        <span className="text-xl font-semibold text-slate-900">{titulo}</span>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden text-right sm:block">
          <p className="text-sm font-semibold leading-tight text-slate-900">{user.Nombre}</p>
          <p className="text-xs text-slate-500">{user.Rol}</p>
        </div>
        <button
          onClick={logout}
          className="flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 hover:bg-slate-50"
        >
          <FiLogOut size={16} />
          <span className="hidden sm:inline">Salir</span>
        </button>
      </div>
    </header>
  )
}

export default Header