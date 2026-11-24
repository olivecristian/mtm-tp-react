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

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Inicio />} />
        <Route path="/profesionales" element={<Profesionales />} />
        <Route path="/recursos" element={<Recursos />} />
        <Route path="/agregar-producto" element={<AgregarProducto />} />
        <Route path="/carrito" element={<Carrito />} />

        <Route
          path="/profesional/:id"
          element={<ProfesionalDetalle />}
        />

        <Route
          path="/producto/:id"
          element={<ProductoDetalle />}
        />
      </Route>
    </Routes>
  )
}

export default App