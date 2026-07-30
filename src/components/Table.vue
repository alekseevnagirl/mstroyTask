<template>
  <div class="ag-theme-alpine" style="height: 500px; width: 100%;">
    <AgGridVue
      :rowData="itemsTreeStore.getAll()"
      :columnDefs="colDefs"
      :treeData="true"
      :getDataPath="getDataPath"
      :autoGroupColumnDef="autoGroupColumnDef"
      :groupDefaultExpanded="-1"
      style="height: 100%; width: 100%"
    >
    </AgGridVue>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { AgGridVue } from "ag-grid-vue3"
import { TreeStore, type TreeStoreItem } from './../TreeStore'
import "ag-grid-enterprise" 

const props = defineProps<{
  items: TreeStoreItem[]
}>()

const itemsTreeStore = new TreeStore(props.items)

const autoGroupColumnDef = ref({
  headerName: "Наименование",
  minWidth: 250, 
  flex: 1, 
  cellRendererParams: {
    suppressCount: true
  }
});

const colDefs = ref([
  { headerName: "№ п/п", valueGetter: "node.rowIndex + 1", width: 100 },
  { headerName: "Категория", valueGetter: (params: any) => {
      if (!params.data) return '';
      const hasChildren = itemsTreeStore.getChildren(params.data.id).length > 0;
      return hasChildren ? 'Группа' : 'Элемент';
    } 
  }
]);

const getDataPath = (data: TreeStoreItem) => {
  const path: string[] = [data.label];
  let parentId = data.parent;
  
  // Создаем массив уже посещенных ID для защиты от бесконечного цикла,
  // если в данных вдруг окажется циклическая ссылка (круг)
  const visited = new Set<string | number>();
  
  while (parentId !== null && parentId !== undefined) {
    if (visited.has(parentId)) {
      console.error("Обнаружена циклическая ссылка в дереве для ID:", parentId);
      break;
    }
    visited.add(parentId);

    // Важно: приводим к строке или числу аккуратно, 
    // если в вашей базе данных типы id/parent могут приходить перемешанными (строка/число)
    const parentItem = itemsTreeStore.getItem(parentId) || 
                       itemsTreeStore.getItem(Number(parentId)) || 
                       itemsTreeStore.getItem(String(parentId));
                       
    if (!parentItem) break;
    
    path.unshift(parentItem.label);
    parentId = parentItem.parent;
  }
  return path;
};

</script>

<style></style>
