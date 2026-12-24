<template>
  <div v-if="visible && normalizedPrompts.length > 0" class="am-ccs-root" data-child-creative-spark>
    <!-- Fumetto / Popover Scintilla Creativa BeOS -->
    <div
      v-if="isOpen"
      class="am-ccs-popover"
      role="dialog"
      aria-modal="false"
      :aria-label="`Scintilla Creativa — ${appName}`"
      data-ccs-popover
    >
      <div class="am-ccs-header">
        <span class="am-ccs-header-title">Scintilla Creativa</span>
        <span class="am-ccs-counter" aria-live="polite">{{ currentIndex + 1 }} / {{ normalizedPrompts.length }}</span>
        <span class="am-ccs-dot" :style="{ backgroundColor: dotColor }" aria-hidden="true"></span>
        <button
          type="button"
          class="am-ccs-close"
          data-ccs-close
          title="Chiudi questo suggerimento"
          aria-label="Chiudi questo suggerimento"
          @click="closePopover"
        >
          ✕
        </button>
      </div>
      <div class="am-ccs-body">
        <p class="am-ccs-prompt" data-ccs-prompt>{{ currentPrompt }}</p>
        <div class="am-ccs-actions">
          <button
            type="button"
            class="am-ccs-next"
            data-ccs-next
            title="Mostra un altro suggerimento creativo"
            aria-label="Un'altra idea"
            @click="nextPrompt"
          >
            Un'altra idea
          </button>
        </div>
      </div>
    </div>

    <!-- Bottone compatto BeOS opzionale -->
    <button
      type="button"
      class="am-ccs-trigger"
      :class="{ 'is-open': isOpen }"
      data-ccs-trigger
      :aria-expanded="isOpen"
      title="Apri un'idea creativa: cosa posso fare adesso?"
      aria-label="Cosa posso fare adesso?"
      @click="togglePopover"
    >
      <span class="am-ccs-trigger-dot" :style="{ backgroundColor: dotColor }" aria-hidden="true"></span>
      <span class="am-ccs-trigger-label">Cosa posso fare adesso?</span>
    </button>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue';

// Scaffolding narrativo opzionale ("Scintilla Creativa") per la sola UI Bambino.
const props = defineProps({
  visible: { type: Boolean, default: false },
  appName: { type: String, default: 'AMICO' },
  prompts: {
    type: Array,
    default: () => [],
  },
  dotColor: { type: String, default: '#FFD800' },
});

const isOpen = ref(false);
const currentIndex = ref(0);

const normalizedPrompts = computed(() =>
  Array.isArray(props.prompts)
    ? props.prompts.map((item) => String(item || '').trim()).filter(Boolean)
    : [],
);

const currentPrompt = computed(() => {
  const list = normalizedPrompts.value;
  if (!list.length) return '';
  return list[currentIndex.value % list.length];
});

function togglePopover() {
  isOpen.value = !isOpen.value;
}

function closePopover() {
  isOpen.value = false;
}

function nextPrompt() {
  const total = normalizedPrompts.value.length;
  if (total <= 1) return;
  currentIndex.value = (currentIndex.value + 1) % total;
}

watch(
  () => props.visible,
  (isVisible) => {
    if (!isVisible) isOpen.value = false;
  },
);
</script>

<style scoped>
/* Posizionato fuori dalla safe-zone del Dock NeXTSTEP destro e sotto la plancia flottante (z-index 1200). */
.am-ccs-root {
  position: fixed;
  right: 92px;
  bottom: 12px;
  z-index: 1050;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  max-width: calc(100vw - 108px);
  font-family: 'Chicago', 'Geneva', 'Charcoal', sans-serif;
  font-synthesis: none;
  box-sizing: border-box;
}

.am-ccs-trigger {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 36px;
  padding: 6px 12px;
  background: #FFD800;
  color: #111111;
  border: 2px solid #3A3A3A;
  box-shadow: 2px 2px 0 rgba(0, 0, 0, 0.35), inset 1px 1px 0 #FFF394, inset -1px -1px 0 #8A7300;
  font-family: inherit;
  font-size: 13px;
  line-height: 1.1;
  cursor: pointer;
  box-sizing: border-box;
}

.am-ccs-trigger.is-open,
.am-ccs-trigger:active {
  background: #FFE55C;
  box-shadow: inset 1px 1px 0 #8A7300, inset -1px -1px 0 #FFF394;
}

.am-ccs-trigger:focus-visible,
.am-ccs-next:focus-visible,
.am-ccs-close:focus-visible {
  outline: 3px solid #0000FF;
  outline-offset: 2px;
}

.am-ccs-trigger-dot,
.am-ccs-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  border: 1px solid rgba(0, 0, 0, 0.45);
  flex-shrink: 0;
}

.am-ccs-popover {
  width: min(340px, calc(100vw - 108px));
  background: #FFFBEA;
  border: 2px solid #3A3A3A;
  box-shadow: 4px 4px 0 rgba(0, 0, 0, 0.38);
  box-sizing: border-box;
  overflow: hidden;
}

.am-ccs-header {
  display: flex;
  align-items: center;
  gap: 6px;
  min-height: 32px;
  padding: 2px 4px 2px 8px;
  background: #FFD800;
  color: #111111;
  border-bottom: 2px solid #3A3A3A;
  box-sizing: border-box;
}

.am-ccs-header-title {
  font-size: 13px;
  letter-spacing: 0.3px;
  -webkit-font-smoothing: none;
  margin-right: auto;
}

.am-ccs-counter {
  font-size: 11px;
  color: #3A3A3A;
}

.am-ccs-close {
  width: 28px;
  height: 28px;
  min-width: 28px;
  min-height: 28px;
  aspect-ratio: 1 / 1;
  padding: 0;
  margin: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  background: #E8E8E8;
  color: #111111;
  border: 2px solid #3A3A3A;
  box-shadow: inset 1px 1px 0 #FFFFFF, inset -1px -1px 0 #8A8A8A;
  font-family: inherit;
  font-size: 13px;
  line-height: 1;
  cursor: pointer;
  box-sizing: border-box;
}

.am-ccs-body {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 12px 14px 14px;
  box-sizing: border-box;
}

.am-ccs-prompt {
  margin: 0;
  font-size: 14px;
  line-height: 1.45;
  color: #111111;
}

.am-ccs-actions {
  display: flex;
  justify-content: flex-end;
}

.am-ccs-next {
  min-height: 34px;
  padding: 6px 12px;
  background: #FFD800;
  color: #111111;
  border: 2px solid #3A3A3A;
  box-shadow: inset 1px 1px 0 #FFF394, inset -1px -1px 0 #8A7300;
  font-family: inherit;
  font-size: 13px;
  cursor: pointer;
  box-sizing: border-box;
}

.am-ccs-next:active {
  box-shadow: inset 1px 1px 0 #8A7300, inset -1px -1px 0 #FFF394;
}
</style>
