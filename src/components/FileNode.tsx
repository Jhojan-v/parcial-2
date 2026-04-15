import { useState } from 'react'
import type { Nodo } from '../hooks/fileSystemTree'

type FileNodeProps = {
  nodo: Nodo
  selectedId: string
  onSelect: (nodeId: string) => void
}

export function FileNode({ nodo, selectedId, onSelect }: FileNodeProps) {
  const [isOpen, setIsOpen] = useState(true)
  const isSelected = nodo.id === selectedId

  return (
    <div className="file-node">
      <button
        type="button"
        className={`file-node__item ${isSelected ? 'is-selected' : ''}`}
        onClick={() => onSelect(nodo.id)}
      >
        <span className="file-node__icon" aria-hidden="true">
          {nodo.esCarpeta ? (isOpen ? '[D]' : '[+]') : '[F]'}
        </span>
        <span className="file-node__content">
          <strong>{nodo.valor}</strong>
          <small>{nodo.creador}</small>
        </span>
        {nodo.esCarpeta && (
          <span
            className="file-node__toggle"
            onClick={(event) => {
              event.stopPropagation()
              setIsOpen((current) => !current)
            }}
          >
            {isOpen ? 'Ocultar' : 'Ver'}
          </span>
        )}
      </button>

      {nodo.esCarpeta && isOpen && nodo.hijos && nodo.hijos.length > 0 && (
        <div className="file-node__children">
          {nodo.hijos.map((hijo) => (
            <FileNode
              key={hijo.id}
              nodo={hijo}
              selectedId={selectedId}
              onSelect={onSelect}
            />
          ))}
        </div>
      )}
    </div>
  )
}
