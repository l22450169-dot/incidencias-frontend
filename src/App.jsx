import { BrowserRouter, Routes, Route, Navigate } from 'react-router'
import { ToastContainer } from 'react-toastify'
import { AuthProvider } from './context/AuthContext'
import { IncidentsProvider } from './context/IncidentContext'
import { UsersProvider } from './context/UserContext'
import { CategoriesProvider } from './context/CategoryContext'
import { EquipmentProvider } from './context/EquipmentContext'
import ProtectedRoute from './ProtectedRoute'
import AppLayout from './components/AppLayout'
import LoginPage from './pages/LoginPage'
import CrearReportePage from './pages/CrearReportePage'
import MisReportesPage from './pages/MisReportesPage'
import ReportesAsignadosPage from './pages/ReportesAsignadosPage'
import AsignacionReportesPage from './pages/AsignacionReportesPage'
import RegistroReportesPage from './pages/RegistroReportesPage'
import ConfiguracionPage from './pages/ConfiguracionPage'

function App() {
  return (
    <AuthProvider>
      <IncidentsProvider>
        <UsersProvider>
          <CategoriesProvider>
            <EquipmentProvider>
              <BrowserRouter>
                <ToastContainer position="top-right" autoClose={3000} />
                <Routes>
                  <Route path="/login" element={<LoginPage />} />

                  {/* Con sesión: todas las pantallas comparten el layout */}
                  <Route element={<ProtectedRoute />}>
                    <Route element={<AppLayout />}>
                      {/* Cualquier rol */}
                      <Route path="/crear-reporte" element={<CrearReportePage />} />
                      <Route path="/mis-reportes" element={<MisReportesPage />} />

                      {/* Técnico y Manager */}
                      <Route element={<ProtectedRoute roles={['Técnico', 'Manager']} />}>
                        <Route path="/reportes-asignados" element={<ReportesAsignadosPage />} />
                      </Route>

                      {/* Solo Manager */}
                      <Route element={<ProtectedRoute roles={['Manager']} />}>
                        <Route path="/asignacion-reportes" element={<AsignacionReportesPage />} />
                        <Route path="/registro-reportes" element={<RegistroReportesPage />} />
                        <Route path="/configuracion" element={<ConfiguracionPage />} />
                      </Route>
                    </Route>
                  </Route>

                  <Route path="*" element={<Navigate to="/crear-reporte" replace />} />
                </Routes>
              </BrowserRouter>
            </EquipmentProvider>
          </CategoriesProvider>
        </UsersProvider>
      </IncidentsProvider>
    </AuthProvider>
  )
}

export default App