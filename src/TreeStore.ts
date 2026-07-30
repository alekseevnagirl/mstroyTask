export interface TreeStoreItem {
  id: string | number
  parent: string | number | null
  label: string
}

export class TreeStore {
  items: TreeStoreItem[]

  constructor(items: TreeStoreItem[]) {
    this.items = items
  }

  getAll() {
    return this.items
  }

  getItem(id: string | number) {
    return this.items.find(item => item.id === id) || null
  }

  getChildren(id: string | number) {
    return this.items.filter(item => item.parent === id) || []
  }

  getAllChildren(id: string | number) {
    let children = this.getChildren(id)
    let allChildren: TreeStoreItem[] = []
    children.forEach((child) => {
      allChildren.push(child)
      let innerChildren = this.getAllChildren(child.id)
      allChildren.push(...innerChildren)
    })
    return allChildren
  }
}
