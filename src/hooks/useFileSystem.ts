import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import {
  createInitialTree,
  hydrateNodo,
  insertNodeById,
  Nodo,
  serializeNodo,
  type FileNodeData,
} from './fileSystemTree'

const FILE_SYSTEM_STORAGE_KEY = 'parcial2-file-system'

export function useFileSystem() {
  const { user } = useAuth()
  const [root, setRoot] = useState<Nodo | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!user) {
      setRoot(null)
      return
    }

    const savedTree = localStorage.getItem(FILE_SYSTEM_STORAGE_KEY)

    if (!savedTree) {
      setRoot(createInitialTree(user))
      return
    }

    try {
      const parsedTree = JSON.parse(savedTree) as FileNodeData
      setRoot(hydrateNodo(parsedTree))
    } catch {
      setRoot(createInitialTree(user))
    }
  }, [user])

  useEffect(() => {
    if (root) {
      localStorage.setItem(
        FILE_SYSTEM_STORAGE_KEY,
        JSON.stringify(serializeNodo(root)),
      )
    }
  }, [root])

  const addNode = (parentId: string, nombre: string, esCarpeta: boolean) => {
    if (!user) {
      setError('Debes iniciar sesion antes de crear archivos o carpetas.')
      return false
    }

    if (!root) {
      setError('El arbol aun no esta listo. Recarga la pagina e intentalo de nuevo.')
      return false
    }

    const trimmedName = nombre.trim()

    if (!trimmedName) {
      setError('El nombre no puede estar vacio.')
      return false
    }

    const newNode = new Nodo(trimmedName, esCarpeta, user)

    try {
      setRoot(insertNodeById(root, parentId, newNode))
      setError(null)
      return true
    } catch {
      setError('Solo puedes crear elementos dentro de carpetas.')
      return false
    }
  }

  return {
    root,
    error,
    addNode,
  }
}
