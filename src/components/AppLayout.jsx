import { useState } from 'react'
import { Outlet, useLocation } from 'react-router'
import Header from './Header'
import Sidebar from './Sidebar'
import { menuItems } from './menuItems'

function AppLayout() {
  const [menuAbierto, setMenuAbierto] = useState(false)
  const { pathname } = useLocation()
  const titulo = menuItems.find((item) => item.to === pathname)?.texto ?? 'Sample Prep'

  return (
    <div className="min-h-screen bg-slate-100">
      <Header titulo={titulo} onMenu={() => setMenuAbierto((abierto) => !abierto)} />
      <Sidebar abierto={menuAbierto} onCerrar={() => setMenuAbierto(false)} />

      <main className="pt-16 lg:pl-64">
        <div className="mx-auto max-w-7xl p-6">
          <Outlet />
        </div>
      </main>
    </div>
  )
}

export default AppLayout