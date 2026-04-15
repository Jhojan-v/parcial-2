import { type FormEvent, useEffect, useState } from 'react'
import { FileNode } from '../components/FileNode'
import { useAuth } from '../context/AuthContext'
import { useFileSystem } from '../hooks/useFileSystem'

export function ExplorerPage() {
  const { user, logout } = useAuth()
  const { root, addNode, error } = useFileSystem()
  const [nombre, setNombre] = useState('')
  const [tipo, setTipo] = useState<'archivo' | 'carpeta'>('carpeta')
  const [selectedId, setSelectedId] = useState<string>('')

  useEffect(() => {
    if (root && !selectedId) {
      setSelectedId(root.id)
    }
  }, [root, selectedId])

  if (!root || !user) {
    return null
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const wasCreated = addNode(selectedId || root.id, nombre, tipo === 'carpeta')

    if (wasCreated) {
      setNombre('')
    }
  }

  return (
    <main className="explorer-layout">
      <section className="workspace-card workspace-card--wide">
        <div className="workspace-header">
          <div>
            <p className="eyebrow">Usuario autenticado</p>
            <h1>Arbol N-ario de archivos</h1>
            <p>
              Cada nodo guarda su nombre, tipo, creador y relacion jerarquica
              con el resto del arbol.
            </p>
          </div>
          <button type="button" className="ghost-button" onClick={logout}>
            Cerrar sesion
          </button>
        </div>

        <div className="user-pill">{user}</div>

        <div className="explorer-grid">
          <article className="workspace-panel">
            <h2>Estructura actual</h2>
            <p className="panel-copy">
              Selecciona una carpeta para insertar un nuevo nodo como hijo.
            </p>

            <div className="tree-shell">
              <FileNode
                nodo={root}
                selectedId={selectedId || root.id}
                onSelect={setSelectedId}
              />
            </div>
          </article>

          <aside className="workspace-panel">
            <h2>Crear nodo</h2>
            <p className="panel-copy">
              El nodo se agrega usando la funcion de insercion sobre el arreglo
              de hijos del padre seleccionado.
            </p>

            <form className="node-form" onSubmit={handleSubmit}>
              <label htmlFor="nombre">Nombre del nodo</label>
              <input
                id="nombre"
                type="text"
                placeholder="Nueva carpeta o archivo"
                value={nombre}
                onChange={(event) => setNombre(event.target.value)}
                required
              />

              <label htmlFor="tipo">Tipo</label>
              <select
                id="tipo"
                value={tipo}
                onChange={(event) =>
                  setTipo(event.target.value as 'archivo' | 'carpeta')
                }
              >
                <option value="carpeta">Carpeta</option>
                <option value="archivo">Archivo</option>
              </select>

              <button type="submit">Agregar nodo</button>
            </form>

            {error && <p className="error-box">{error}</p>}
          </aside>
        </div>
      </section>
    </main>
  )
}
