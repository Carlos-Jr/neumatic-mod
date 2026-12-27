import { createApp } from 'vue';
import UI from '../index.js';
import Demo from './Demo.vue';

document.body.classList.add('ui-surface');
createApp(Demo).use(UI, { theme: { storageKey: 'ui.demo.theme' } }).mount('#app');
