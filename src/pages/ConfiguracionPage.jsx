import { useState } from 'react'
import Tabs from '../components/Tabs'
import UsuariosTab from '../components/UsuariosTab'
import CategoriasTab from '../components/CategoriasTab'
import EquiposTab from '../components/EquiposTab'

const tabs = [
  { id: 'usuarios', texto: 'Usuarios' },
  { id: 'categorias', texto: 'Categorías' },
  { id: 'equipos', texto: 'Equipos' },
]

function ConfiguracionPage() {
  const [pestana, setPestana] = useState('usuarios')

  return (
    <div>
      <h1 className="text-3xl font-semibold text-slate-900">Configuración</h1>

      <div className="mt-5">
        <Tabs tabs={tabs} activa={pestana} onCambiar={setPestana} />
      </div>

      <div className="mt-5">
        {pestana === 'usuarios' && <UsuariosTab />}
        {pestana === 'categorias' && <CategoriasTab />}
        {pestana === 'equipos' && <EquiposTab />}
      </div>
    </div>
  )
}

export default ConfiguracionPage