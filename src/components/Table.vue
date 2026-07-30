<template>
  <div>
    <AgGridVue
      :rowData="rowData"
      :columnDefs="colDefs"
      style="height: 500px"
    >
    </AgGridVue>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { AgGridVue } from "ag-grid-vue3";

const rowData = ref([
  { number: 1, category: "Элемент", itemName: "Айтем 1" },
  { number: 2, category: "Элемент", itemName: "Айтем 2" },
  { number: 3, category: "Элемент", itemName: "Айтем 3" },
]);

const colDefs = ref([
  { field: "number", headerName: "№ п/п" },
  { field: "category", headerName: "Категория" },
  { field: "itemName", headerName: "Наименование" }
]);

</script>

<style></style>
