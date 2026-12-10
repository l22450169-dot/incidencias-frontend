import { NavLink } from 'react-router'
import { useAuth } from '../context/UseAuthContext'
import { menuItems } from './menuItems'

function Sidebar({ abierto, onCerrar }) {
  const { user } = useAuth()
  const items = menuItems.filter((item) => item.roles.includes(user.Rol))

  return (
    <>
      {abierto && (
        <div className="fixed inset-0 z-20 bg-black/40 lg:hidden" onClick={onCerrar} />
      )}

      <aside
        className={`fixed bottom-0 left-0 top-16 z-30 flex w-64 flex-col bg-slate-900 transition-transform lg:translate-x-0 ${
          abierto ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center gap-3 border-b border-slate-800 px-5 py-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-600 font-bold text-white">
            SP
          </div>
          <span className="text-lg font-semibold text-white">Sample Prep</span>
        </div>

        <nav className="flex-1 overflow-y-auto p-3">
          {items.map((item) => {
            const Icono = item.icono
            return (
              <div
                key={item.to}
                className={item.separado ? 'mt-3 border-t border-slate-800 pt-3' : 'mt-1'}
              >
                <NavLink
                  to={item.to}
                  onClick={onCerrar}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-lg px-3 py-2.5 font-medium transition-colors ${
                      isActive ? 'bg-amber-600 text-white' : 'text-slate-200 hover:bg-slate-800'
                    }`
                  }
                >
                  <Icono size={18} />
                  {item.texto}
                </NavLink>
              </div>
            )
          })}
        </nav>

        <div className="border-t border-slate-800 px-5 py-4 text-sm text-slate-500">v1.0</div>
      </aside>
    </>
  )
}

export default Sidebar