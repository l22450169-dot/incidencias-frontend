import {
  FiFilePlus,
  FiClipboard,
  FiTool,
  FiUserCheck,
  FiArchive,
  FiSettings,
} from 'react-icons/fi'

export const menuItems = [
  {
    to: '/crear-reporte',
    texto: 'Creación de Reportes',
    icono: FiFilePlus,
    roles: ['Empleado', 'Técnico', 'Manager'],
  },
  {
    to: '/mis-reportes',
    texto: 'Mis Reportes',
    icono: FiClipboard,
    roles: ['Empleado', 'Técnico', 'Manager'],
  },
  {
    to: '/reportes-asignados',
    texto: 'Reportes Asignados',
    icono: FiTool,
    roles: ['Técnico', 'Manager'],
  },
  {
    to: '/asignacion-reportes',
    texto: 'Asignación de Reportes',
    icono: FiUserCheck,
    roles: ['Manager'],
  },
  {
    to: '/registro-reportes',
    texto: 'Registro de Reportes',
    icono: FiArchive,
    roles: ['Manager'],
  },
  {
    to: '/configuracion',
    texto: 'Configuración',
    icono: FiSettings,
    roles: ['Manager'],
    separado: true,
  },
]