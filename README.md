# My Therapy Moment

Proyecto final académico desarrollado para el trabajo práctico de React JS de
Talento Tech. La aplicación presenta un catálogo de recursos y servicios
terapéuticos, un directorio de profesionales y herramientas básicas de
administración, aplicando componentes reutilizables, rutas, estado compartido y
consultas a Firebase.

> Este proyecto es una demostración académica independiente de la aplicación
> real de My Therapy Moment. No procesa pagos ni representa un servicio
> comercial.

## Enlaces

- **Aplicación desplegada:** https://mtm-tp-react.netlify.app/
- **Repositorio:** https://github.com/olivecristian/mtm-tp-react

## Tecnologías y bibliotecas

- **React 19** y JavaScript con módulos ES.
- **Vite 8** para desarrollo y compilación.
- **React Router DOM 7** para navegación.
- **Firebase JavaScript SDK**: Authentication y Cloud Firestore.
- **React Context API** para los estados de autenticación y carrito.
- **CSS Modules** para estilos encapsulados.
- **Bootstrap**: se importa únicamente su hoja de grilla; no se carga el CSS
  global de Bootstrap.
- **React Bootstrap**, **styled-components** y **React Icons** para componentes,
  estilos y elementos gráficos utilizados por la interfaz.
- **React Helmet Async** para metadatos.
- **ESLint** para análisis estático.

## Funcionalidades

### Catálogo y profesionales

- Consulta de productos, productos destacados y profesionales desde Firestore.
- Búsqueda y filtros por categoría, paginación y páginas de detalle.
- Estados de carga, errores visibles y modal accesible para confirmar
  eliminaciones administrativas.

### Carrito

- Agregar, quitar y cambiar cantidades, con validación contra el stock
  disponible.
- Cálculo de subtotales y total; el flujo de compra es una simulación.

### Autenticación y administración

- Registro, inicio y cierre de sesión mediante Firebase Authentication.
- El rol se consulta en el documento `usuarios/{uid}` de Firestore. La interfaz
  distingue usuarios y administradores.
- Las rutas de perfil y carrito requieren sesión. La gestión de productos
  (`/gestion`) y de cupones (`/admin/cupones`) está restringida al rol
  administrador.
- CRUD de productos con validación de datos y confirmación antes de eliminar.
- Creación, consulta en tiempo real y eliminación de cupones.

Las restricciones de rutas en el cliente no reemplazan las reglas de seguridad
de Firestore, que deben proteger también el acceso a los datos.

### Experiencia de usuario y accesibilidad

- Diseño responsive mediante CSS Modules y React Bootstrap.
- Metadatos dinámicos mediante React Helmet Async.
- Spinners de carga reutilizables.
- Modales de confirmación accesibles.
- Navegación mediante teclado y estados de foco visibles.
- Contraste de colores mejorado.
- Favicons personalizados.

## Organización del proyecto

```text
src/
├── assets/                 # Recursos importados por la aplicación
├── componentes/            # UI reutilizable: carrito, formularios, listas, etc.
├── context/                # Contextos de autenticación y carrito
├── firebase/               # Inicialización del SDK de Firebase
├── paginas/                # Vistas asociadas a las rutas
├── services/               # Consultas y operaciones de Firestore
├── App.jsx                 # Definición de rutas
├── App.css
├── index.css
└── main.jsx                # Punto de entrada, proveedores y grilla Bootstrap

public/
├── data/                   # Datos estáticos de apoyo
└── images/                 # Imágenes públicas
```

## Requisitos

- Node.js **24.23.0**, establecido en [.nvmrc](./.nvmrc).
- npm compatible con el archivo `package-lock.json`.
- Una configuración de aplicación web de Firebase con Authentication y
  Firestore habilitados.

## Instalación y ejecución local

1. Cloná el repositorio y entrá en la carpeta:

   ```bash
   git clone https://github.com/olivecristian/mtm-tp-react.git
   cd mtm-tp-react
   ```

2. Usá la versión de Node indicada por `.nvmrc` (si utilizás nvm):

   ```bash
   nvm install 24.23.0
   nvm use 24.23.0
   ```

3. Creá el archivo local de variables de entorno a partir de la plantilla:

   ```bash
   cp .env.example .env.local
   ```

   En Windows PowerShell, el equivalente es:

   ```powershell
   Copy-Item .env.example .env.local
   ```

4. El archivo `.env.example` incluye los valores públicos de configuración
   del SDK web de Firebase del proyecto académico. Para ejecutar la aplicación
   con esta configuración académica existente, basta con copiarlo a
   `.env.local`; no hace falta reemplazar ni completar valores.

   Las variables utilizadas son:

   ```dotenv
   VITE_FIREBASE_API_KEY
   VITE_FIREBASE_AUTH_DOMAIN
   VITE_FIREBASE_PROJECT_ID
   VITE_FIREBASE_STORAGE_BUCKET
   VITE_FIREBASE_MESSAGING_SENDER_ID
   VITE_FIREBASE_APP_ID
   ```

   Si se desea utilizar otro proyecto Firebase, se pueden reemplazar
   estos valores por los correspondientes a la nueva aplicación web.

   `.env.local` está excluido de Git. Las variables `VITE_*` son
   accesibles desde el navegador y no deben contener contraseñas,
   claves privadas ni credenciales privilegiadas.

5. Instalá exactamente las dependencias registradas en el lockfile e iniciá el
   servidor:

   ```bash
   npm ci
   npm run dev
   ```

   Abrí la dirección local que muestra Vite. Si cambiás las variables, reiniciá
   el servidor de desarrollo.

La instalación se verificó mediante `npm ci --dry-run`.

El repositorio incluye una plantilla `.env.example` con la configuración
pública de Firebase necesaria para facilitar la ejecución local y la
evaluación académica del proyecto.


## Verificación y compilación

```bash
npm run lint
npm run build
npm run preview
npm audit
```

`npm run lint` ejecuta ESLint. `npm run build` genera la versión de producción en
`dist/`. Después de compilar, `npm run preview` sirve esa versión localmente.

## Autenticación, roles y credenciales de evaluación

El estado de sesión se mantiene mediante Firebase Authentication. La aplicación
consulta el rol del usuario en Firestore y utiliza rutas protegidas para limitar
las vistas administrativas. La autorización efectiva de lectura y escritura
debe estar respaldada por las reglas de Firestore.

Las credenciales de evaluación se proporcionaron por separado y no forman parte
del repositorio ni de los archivos de entorno.

## Limitaciones conocidas y mejoras futuras

- La compra es simulada: no hay procesamiento de pagos ni registro de pedidos
  reales.
- El stock se valida en la interfaz, pero no se descuenta automáticamente al
  finalizar la compra.
- El carrito vive en memoria y se pierde al recargar la aplicación.
- Los cupones se pueden administrar, pero no se aplican al precio final.
- En la revisión del 6 de diciembre de 2026, `npm audit` reportó **cuatro
  vulnerabilidades de severidad alta**
  asociadas al árbol de Firebase/Firestore y `@grpc/grpc-js` (rangos
  vulnerables hasta `1.13.5`; avisos
  [GHSA-m9gg-hp2v-232j](https://github.com/advisories/GHSA-m9gg-hp2v-232j) y
  [GHSA-f596-whhp-79r4](https://github.com/advisories/GHSA-f596-whhp-79r4)).
  `npm audit fix --force` propone un cambio incompatible que instalaría
  `firebase@9.14.0`; no se aplicó. Revisá `npm audit` antes de publicar cambios
  de dependencias.
- En la compilación del 6 de diciembre de 2026, el bundle JavaScript principal
  superó el umbral predeterminado de 500 kB: **896.95 kB** (276.41 kB comprimido
  con gzip). Una mejora futura sería dividir la carga de rutas o componentes
  para reducir el código inicial.

Posibles mejoras funcionales: persistir el carrito, aplicar cupones en el
resumen, implementar un flujo de compra real con control transaccional de stock
y evaluar actualizaciones de dependencias de forma compatible.
