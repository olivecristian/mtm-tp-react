# My Therapy Moment — React JS

## Proyecto final | Talento Tech | 2026

My Therapy Moment es una aplicación web orientada a facilitar el acceso a profesionales de la psicología, servicios terapéuticos y recursos relacionados con el bienestar emocional.

El proyecto fue desarrollado como trabajo práctico del curso de React JS de Talento Tech, integrando los conocimientos adquiridos durante la cursada.

## Demo online

https://mtm-tp-react.netlify.app/

## Repositorio

https://github.com/olivecristian/mtm-tp-react

## Tecnologías utilizadas

- React JS
- JavaScript
- Vite
- HTML5
- CSS Modules
- React Router DOM
- Context API
- Firebase Authentication
- Cloud Firestore
- Git y GitHub
- Netlify

## Funcionalidades implementadas

### Catálogo de productos y servicios

- Consulta dinámica de productos desde Firestore.
- Visualización de productos destacados en Inicio.
- Catálogo completo en la sección Recursos.
- Páginas individuales de detalle.
- Organización por categorías.
- Indicadores de carga y manejo de errores.

### Directorio de profesionales

- Perfiles obtenidos desde Firestore.
- Tarjetas individuales de profesionales.
- Páginas de detalle con información sobre orientación, especialidades y modalidades de atención.

### Carrito de compras

- Estado global mediante Context API.
- Sincronización de cantidades entre las diferentes vistas.
- Incorporación y eliminación de productos.
- Validación de cantidades según el stock disponible.
- Cálculo de subtotales y total de compra.
- Vaciado del carrito.
- Finalización simulada de compra.

### Autenticación y autorización

- Registro de usuarios.
- Inicio y cierre de sesión.
- Persistencia de la sesión mediante Firebase Authentication.
- Estado global de autenticación mediante AuthContext.
- Roles de usuario y administrador.
- Rutas protegidas.
- Página de perfil personal.

### Administración de productos

- Creación de productos.
- Lectura y listado de productos.
- Edición de productos existentes.
- Eliminación con confirmación previa.
- Formulario reutilizable para creación y edición.
- Validación de datos.
- Gestión de productos destacados.
- Acceso restringido a administradores.

### Administración de cupones

- Creación de cupones con código y porcentaje de descuento.
- Almacenamiento en Cloud Firestore.
- Visualización y actualización en tiempo real.
- Eliminación con confirmación previa.
- Validación de códigos y porcentajes.
- Acceso exclusivo para administradores.

## Arquitectura del proyecto

La aplicación está organizada mediante componentes reutilizables, páginas, contextos y servicios.

    src/
    ├── componentes/
    ├── context/
    ├── firebase/
    ├── paginas/
    ├── services/
    ├── App.jsx
    ├── App.css
    └── main.jsx

La capa de servicios centraliza las operaciones de acceso a Firestore, separando la lógica de comunicación con la base de datos de los componentes de presentación.

## Instalación y ejecución local

### Requisitos

- Node.js compatible con la versión de Vite del proyecto.
- npm.
- Git.

### 1. Clonar el repositorio

```bash
git clone https://github.com/olivecristian/mtm-tp-react.git
```

### 2. Ingresar en la carpeta del proyecto

```bash
cd mtm-tp-react
```

### 3. Instalar las dependencias

```bash
npm ci
```

### 4. Iniciar el servidor de desarrollo

```bash
npm run dev
```

Abrir en el navegador la dirección indicada por Vite.

### 5. Generar una versión de producción

```bash
npm run build
```

### 6. Visualizar la versión de producción localmente

```bash
npm run preview
```

## Configuración de Firebase

Para ejecutar el proyecto localmente, creá `.env.local` en la raíz a partir de `.env.example`:

```bash
cp .env.example .env.local
```

Completá las variables con la configuración de la aplicación web de Firebase
(Configuración del proyecto → General → Tus aplicaciones). Vite carga las variables
con prefijo `VITE_` al iniciar el servidor; si las cambiás, reiniciá `npm run dev`.

La aplicación requiere estas variables:

- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`

`src/firebase/config.js` inicializa Firebase Authentication y Cloud Firestore con esos valores.
`.env.local` está excluido de Git. No agregues claves privadas, credenciales de administrador
ni archivos de cuenta de servicio a las variables del cliente.

La aplicación utiliza Firebase Authentication para gestionar las sesiones de usuario y Cloud Firestore para almacenar y consultar información.

Las operaciones administrativas se encuentran restringidas mediante reglas de seguridad de Firestore y rutas protegidas en React.

Para utilizar otro proyecto Firebase será necesario habilitar Authentication, crear las colecciones correspondientes y configurar sus reglas de seguridad.

## Diseño

La interfaz utiliza componentes reutilizables, CSS Modules, Flexbox, Grid y media queries para adaptar la presentación a diferentes tamaños de pantalla.

## Estado del proyecto

Versión académica funcional, en desarrollo.

Próximas mejoras:

- Ampliación del catálogo.
- Buscador y paginación.
- Optimización de la interfaz y accesibilidad.

## Consideraciones

Los perfiles profesionales y los productos presentados corresponden a una demostración académica.

La aplicación no procesa pagos reales, no registra pedidos comerciales ni descuenta automáticamente el inventario al finalizar una compra. El carrito se mantiene en memoria durante la navegación.

Este proyecto académico es independiente de la aplicación real de My Therapy Moment.
