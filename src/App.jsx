import './App.css'
import { Routes, Route } from 'react-router-dom'

import Layout from './componentes/Layout/Layout'

import Inicio from './paginas/Inicio/Inicio'
import Profesionales from './paginas/Profesionales/Profesionales'
import Recursos from './paginas/Recursos/Recursos'
import AgregarProducto from './paginas/AgregarProducto/AgregarProducto'
import ProfesionalDetalle from './paginas/ProfesionalDetalle/ProfesionalDetalle'
import ProductoDetalle from './paginas/ProductoDetalle/ProductoDetalle'
import Carrito from './componentes/Carrito/Carrito'
import FormularioAuth from './componentes/FormularioAuth/FormularioAuth'
import ProtectedRoute from './componentes/ProtectedRoute/ProtectedRoute'
import Perfil from './paginas/Perfil/Perfil'
import AccesoDenegado from './paginas/AccesoDenegado/AccesoDenegado'
import GestionCupones from './componentes/GestionCupones/GestionCupones'
import Seo from './componentes/Seo/Seo'

function App() {
  return (
    <>
      <Seo />
      
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Inicio />} />
          <Route path="/profesionales" element={<Profesionales />} />
          <Route path="/recursos" element={<Recursos />} />
          <Route
            path="/carrito"
            element={
              <ProtectedRoute>
                <Carrito />
              </ProtectedRoute>
            }
          />

          <Route
            path="/gestion"
            element={
              <ProtectedRoute rolesPermitidos={['admin']}>
                <AgregarProducto />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/cupones"
            element={
              <ProtectedRoute rolesPermitidos={['admin']}>
                <GestionCupones />
              </ProtectedRoute>
            }
          />

          <Route
            path="/profesional/:id"
            element={<ProfesionalDetalle />}
          />

          <Route
            path="/producto/:id"
            element={<ProductoDetalle />}
          />

          <Route
            path="/login"
            element={<FormularioAuth key="login" />}
          />

          <Route
            path="/registro"
            element={
              <FormularioAuth key="registro" registro={true} />
            }
          />

          <Route
            path="/acceso-denegado"
            element={<AccesoDenegado />}
          />

          <Route
            path="/perfil"
            element={
              <ProtectedRoute>
                <Perfil />
              </ProtectedRoute>
            }
          />
        </Route>
      </Routes>
    </>
  )
}

export default App