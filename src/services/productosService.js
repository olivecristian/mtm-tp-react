import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  where,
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

