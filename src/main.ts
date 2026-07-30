import { createApp } from 'vue'
import App from './App.vue'
import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community';

createApp(App).mount('#app')
ModuleRegistry.registerModules([AllCommunityModule]);
