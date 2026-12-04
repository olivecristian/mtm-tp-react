import {
  collection,
  doc,
  getDoc,
  getDocs,
} from 'firebase/firestore'

import { db } from '../firebase/config'

const profesionalesRef = collection(db, 'profesionales')

// READ: obtener todos los profesionales
export const readProfesionales = async () => {
  const respuesta = await getDocs(profesionalesRef)

  return respuesta.docs.map((documento) => ({
    ...documento.data(),
    id: documento.id,
  }))
}

// READ: obtener un profesional por su ID
export const readProfesional = async (id) => {
  const profesionalRef = doc(db, 'profesionales', id)

  const documento = await getDoc(profesionalRef)

  if (!documento.exists()) {
    throw new Error('No se encontró el profesional')
  }

  return {
    ...documento.data(),
    id: documento.id,
  }
}
