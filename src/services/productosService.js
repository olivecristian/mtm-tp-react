import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  where,
  setDoc,
  updateDoc,
  deleteDoc,
  orderBy,
  limit,
  startAfter,
} from 'firebase/firestore'

import { db } from '../firebase/config'

const productosRef = collection(db, 'productos')

// READ: obtener productos
export const readProductos = async (soloDestacados = false) => {
  const consulta = soloDestacados
    ? query(productosRef, where('destacado', '==', true))
    : productosRef

  const respuesta = await getDocs(consulta)

  return respuesta.docs.map((documento) => ({
    ...documento.data(),
    id: documento.id,
  }))
}

// READ: obtener un producto por su ID
export const readProducto = async (id) => {
  const productoRef = doc(db, 'productos', id)
  const documento = await getDoc(productoRef)

  if (!documento.exists()) {
    throw new Error('No se encontró el producto')
  }

  return {
    ...documento.data(),
    id: documento.id,
  }
}

// CREATE: crear un producto
export const crearProducto = async (producto) => {
  const { id, ...datosProducto } = producto

  const productoRef = doc(db, 'productos', id)
  const documentoExistente = await getDoc(productoRef)

  if (documentoExistente.exists()) {
    throw new Error('Ya existe un producto con ese ID')
  }

  await setDoc(productoRef, datosProducto)

  return {
    ...datosProducto,
    id,
  }
}

// UPDATE: actualizar un producto
export const actualizarProducto = async (producto) => {
  const { id, ...datosProducto } = producto

  const productoRef = doc(db, 'productos', id)

  await updateDoc(productoRef, datosProducto)

  return {
    ...datosProducto,
    id,
  }
}

// DELETE: eliminar un producto
export const eliminarProducto = async (id) => {
  const productoRef = doc(db, 'productos', id)

  await deleteDoc(productoRef)
}

export const readPaginaProductos = async (
  cursor = null,
  cantidad = 4
) => {
  const consulta = cursor
    ? query(
        productosRef,
        orderBy('nombre'),
        startAfter(cursor),
        limit(cantidad + 1)
      )
    : query(
        productosRef,
        orderBy('nombre'),
        limit(cantidad + 1)
      )

  const respuesta = await getDocs(consulta)

  const documentos = respuesta.docs.slice(0, cantidad)

  const productos = documentos.map((documento) => ({
    ...documento.data(),
    id: documento.id,
  }))

  return {
    productos,
    ultimoVisible:
      documentos[documentos.length - 1] ?? null,
    hayMas: respuesta.docs.length > cantidad,
  }
}