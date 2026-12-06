import { Helmet } from 'react-helmet-async'
import { useLocation } from 'react-router-dom'

const paginas = {
  '/': {
    titulo: 'Inicio',
    descripcion:
      'Explorá profesionales, servicios y recursos de bienestar emocional en esta demostración académica de My Therapy Moment.',
  },

  '/profesionales': {
    titulo: 'Profesionales',
    descripcion:
      'Conocé los perfiles, orientaciones, especialidades y modalidades de atención de nuestro directorio de demostración.',
  },

  '/recursos': {
    titulo: 'Recursos',
    descripcion:
      'Explorá nuestro catálogo de sesiones, guías, talleres y recursos relacionados con el bienestar emocional.',
  },

  '/carrito': {
    titulo: 'Carrito',
    descripcion: 'Revisá los productos seleccionados.',
  },

  '/login': {
    titulo: 'Iniciar sesión',
    descripcion: 'Ingresá a tu cuenta.',
  },

  '/registro': {
    titulo: 'Crear cuenta',
    descripcion: 'Registrate en nuestra plataforma de demostración.',
  },

  '/perfil': {
    titulo: 'Mi perfil',
    descripcion: 'Consultá la información de tu cuenta.',
  },

  '/gestion': {
    titulo: 'Gestión de productos',
    descripcion: 'Panel de administración de productos.',
  },

  '/admin/cupones': {
    titulo: 'Gestión de cupones',
    descripcion: 'Panel de administración de descuentos.',
  },

  '/acceso-denegado': {
    titulo: 'Acceso denegado',
    descripcion: 'No disponés de permisos para acceder.',
  },
}

function Seo() {
  const { pathname } = useLocation()

  let pagina = paginas[pathname]

  if (pathname.startsWith('/producto/')) {
    pagina = {
      titulo: 'Detalle del producto',
      descripcion: 'Información sobre el producto seleccionado.',
    }
  }

  if (pathname.startsWith('/profesional/')) {
    pagina = {
      titulo: 'Perfil profesional',
      descripcion: 'Información sobre el profesional seleccionado.',
    }
  }

  if (!pagina) {
    pagina = {
      titulo: 'Página no encontrada',
      descripcion: 'La página solicitada no está disponible.',
    }
  }

  return (
    <Helmet>
      <title>{`${pagina.titulo} | My Therapy Moment`}</title>

      <meta
        name="description"
        content={pagina.descripcion}
      />
    </Helmet>
  )
}

export default Seo