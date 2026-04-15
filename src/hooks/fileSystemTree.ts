export type FileNodeData = {
  id: string
  valor: string
  esCarpeta: boolean
  creador: string
  hijos: FileNodeData[] | null
}

export class Nodo {
  id: string
  valor: string
  esCarpeta: boolean
  creador: string
  hijos: Nodo[] | null

  constructor(valor: string, esCarpeta: boolean, creador: string) {
    this.id = crypto.randomUUID()
    this.valor = valor
    this.esCarpeta = esCarpeta
    this.creador = creador
    this.hijos = esCarpeta ? [] : null
  }
}

export function agregarHijo(nodoPadre: Nodo, nuevoNodo: Nodo) {
  if (!nodoPadre.esCarpeta || nodoPadre.hijos === null) {
    throw new Error('No se pueden agregar hijos a un archivo')
  }

  nodoPadre.hijos.push(nuevoNodo)
}

export function serializeNodo(nodo: Nodo): FileNodeData {
  return {
    id: nodo.id,
    valor: nodo.valor,
    esCarpeta: nodo.esCarpeta,
    creador: nodo.creador,
    hijos: nodo.hijos?.map(serializeNodo) ?? null,
  }
}

export function hydrateNodo(data: FileNodeData): Nodo {
  const nodo = new Nodo(data.valor, data.esCarpeta, data.creador)
  nodo.id = data.id
  nodo.hijos = data.hijos?.map(hydrateNodo) ?? null
  return nodo
}

export function createInitialTree(owner: string) {
  const root = new Nodo('Mi unidad', true, owner)
  const documents = new Nodo('Documentos', true, owner)
  const classes = new Nodo('EDA II', true, owner)
  const note = new Nodo('apuntes.txt', false, owner)
  const exercise = new Nodo('ejercicio-1.ts', false, owner)

  agregarHijo(classes, exercise)
  agregarHijo(documents, classes)
  agregarHijo(documents, note)
  agregarHijo(root, documents)

  return root
}

export function insertNodeById(
  currentNode: Nodo,
  parentId: string,
  newNode: Nodo,
): Nodo {
  const clonedNode = cloneNodo(currentNode)

  if (clonedNode.id === parentId) {
    agregarHijo(clonedNode, newNode)
    return clonedNode
  }

  if (!clonedNode.hijos) {
    return clonedNode
  }

  clonedNode.hijos = clonedNode.hijos.map((child) =>
    insertNodeById(child, parentId, newNode),
  )

  return clonedNode
}

function cloneNodo(node: Nodo): Nodo {
  const clonedNode = new Nodo(node.valor, node.esCarpeta, node.creador)
  clonedNode.id = node.id
  clonedNode.hijos = node.hijos?.map(cloneNodo) ?? null
  return clonedNode
}
