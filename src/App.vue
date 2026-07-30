<template>
  <Table :items="items" />
</template>

<script setup lang="ts">
import Table from './components/Table.vue'
import { TreeStore, type TreeStoreItem } from './TreeStore'

const items = [
  { id: 1, parent: null, label: 'Айтем 1' },
  { id: '91064cee', parent: 1, label: 'Айтем 2' },
  { id: 3, parent: 1, label: 'Айтем 3' },
  { id: 4, parent: '91064cee', label: 'Айтем 4' },
  { id: 5, parent: '91064cee', label: 'Айтем 5' },
  { id: 6, parent: '91064cee', label: 'Айтем 6' },
  { id: 7, parent: 4, label: 'Айтем 7' },
  { id: 8, parent: 4, label: 'Айтем 8' },
]

const itemsTreeStore = new TreeStore(items)

console.log('Массив элементов:')
console.log(itemsTreeStore.getAll())

console.log('Элемент с id 5:')
console.log(itemsTreeStore.getItem(5))

console.log('Массив элементов, у которых parent = "91064cee":')
console.log(itemsTreeStore.getChildren('91064cee'))

console.log('Массив элементов, у которых parent = "91064cee" и их дочерние элементы:')
console.log(itemsTreeStore.getAllChildren('91064cee'))
</script>

<style>
</style>
