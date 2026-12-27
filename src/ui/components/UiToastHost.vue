<script setup>
import { computed } from 'vue';
import { tint } from '../color.js';
import { currentToast as t } from '../toast.js';
import UiIcon from './UiIcon.vue';

defineProps({ bottom: { type: Number, default: 34 } });
const icon = computed(() => t.value.icon || { success: 'success', danger: 'error', warning: 'warning' }[t.value.color] || 'info');
</script>

<template>
  <!-- a região viva já existe antes do aviso, para o leitor de tela anunciá-lo -->
  <div role="status">
    <transition name="ui-toast">
      <div v-if="t" class="ui-toast" :class="tint(t.color).class" :style="[tint(t.color).style, { bottom: bottom + 'px' }]">
        <ui-icon :name="icon" /><span>{{ t.message }}</span>
      </div>
    </transition>
  </div>
</template>

<style>
.ui-toast {
  position: fixed; right: 12px; z-index: 750; max-width: min(400px, calc(100vw - 24px));
  display: flex; align-items: flex-start; gap: 9px; padding: 10px 14px 10px 12px;
  background: var(--ui-card); color: var(--ui-ink); border: 1px solid var(--ui-stroke);
  border-radius: var(--ui-radius-l); box-shadow: var(--ui-shadow-flyout); font: 400 13px/1.35 var(--ui-font);
}
.ui-toast .ui-icon { margin-top: 1px; color: var(--ui-accent-text); }
.ui-toast-enter-active, .ui-toast-leave-active { transition: opacity .2s, transform .2s; pointer-events: none; }
.ui-toast-enter-from, .ui-toast-leave-to { opacity: 0; transform: translateY(8px); }
</style>
