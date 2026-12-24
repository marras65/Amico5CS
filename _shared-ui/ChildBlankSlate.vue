<template>
  <div
    v-if="visible"
    class="am-cbs-backdrop"
    role="dialog"
    aria-modal="false"
    :aria-label="`${title} — ${appName}`"
    data-child-blank-slate
  >
    <div class="am-cbs-card">
      <div class="am-cbs-tab">
        <span class="am-cbs-tab-text">{{ appName }}</span>
        <span class="am-cbs-tab-dot" :style="{ backgroundColor: dotColor }" aria-hidden="true"></span>
      </div>
      <div class="am-cbs-body">
        <h2 class="am-cbs-title">{{ title }}</h2>
        <p v-if="description" class="am-cbs-desc">{{ description }}</p>
        <div class="am-cbs-actions">
          <button
            type="button"
            class="am-cbs-btn is-primary"
            data-cbs-new
            :title="newTitle || newLabel"
            :aria-label="newTitle || newLabel"
            @click="emit('new')"
          >
            {{ newLabel }}
          </button>
          <button
            type="button"
            class="am-cbs-btn"
            data-cbs-open
            :title="openTitle || openLabel"
            :aria-label="openTitle || openLabel"
            @click="emit('open')"
          >
            {{ openLabel }}
          </button>
          <button
            v-if="extraLabel"
            type="button"
            class="am-cbs-btn"
            data-cbs-extra
            :title="extraTitle || extraLabel"
            :aria-label="extraTitle || extraLabel"
            @click="emit('extra')"
          >
            {{ extraLabel }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// Schermata di partenza "Foglio Bianco" (UI Bambino, modalita standalone).
// Componente puramente presentazionale: il modulo host decide quando mostrarla.
defineProps({
  visible: { type: Boolean, default: false },
  appName: { type: String, default: 'AMICO' },
  title: { type: String, default: 'Foglio Bianco' },
  description: { type: String, default: '' },
  newLabel: { type: String, default: 'Nuova Creazione' },
  openLabel: { type: String, default: 'Apri un lavoro' },
  extraLabel: { type: String, default: '' },
  newTitle: { type: String, default: '' },
  openTitle: { type: String, default: '' },
  extraTitle: { type: String, default: '' },
  dotColor: { type: String, default: '#FFD800' },
});

const emit = defineEmits(['new', 'open', 'extra']);
</script>

<style scoped>
/* Sotto la plancia flottante (z-index 1200) cosi il bambino puo sempre usarla. */
.am-cbs-backdrop {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  box-sizing: border-box;
  background: rgba(40, 40, 40, 0.35);
  font-family: 'Chicago', 'Geneva', 'Charcoal', sans-serif;
  font-synthesis: none;
}

.am-cbs-card {
  width: min(460px, 100%);
  max-height: 100%;
  overflow: auto;
  background: #D8D8D8;
  border: 2px solid #3A3A3A;
  box-shadow: 4px 4px 0 rgba(0, 0, 0, 0.4), inset 1px 1px 0 #FFFFFF;
  box-sizing: border-box;
}

.am-cbs-tab {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  height: 26px;
  padding: 0 8px;
  background: #FFD800;
  color: #111111;
  border-bottom: 2px solid #3A3A3A;
  box-sizing: border-box;
}

.am-cbs-tab-text {
  font-size: 13px;
  letter-spacing: 0.5px;
  -webkit-font-smoothing: none;
}

.am-cbs-tab-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  border: 1px solid rgba(0, 0, 0, 0.45);
  flex-shrink: 0;
}

.am-cbs-body {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 12px;
  padding: 18px 20px 22px;
}

.am-cbs-title {
  margin: 0;
  font-size: 20px;
  font-weight: normal;
  color: #111111;
  text-align: center;
}

.am-cbs-desc {
  margin: 0;
  font-size: 14px;
  line-height: 1.4;
  color: #222222;
  text-align: center;
}

.am-cbs-actions {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 4px;
}

.am-cbs-btn {
  min-height: 56px;
  padding: 8px 14px;
  font-family: inherit;
  font-size: 16px;
  color: #111111;
  background: #E8E8E8;
  border: 2px solid #3A3A3A;
  box-shadow: inset 1px 1px 0 #FFFFFF, inset -1px -1px 0 #8A8A8A;
  cursor: pointer;
  box-sizing: border-box;
}

.am-cbs-btn.is-primary {
  background: #FFD800;
  box-shadow: inset 1px 1px 0 #FFF394, inset -1px -1px 0 #8A7300;
}

.am-cbs-btn:active {
  box-shadow: inset 1px 1px 0 #8A8A8A, inset -1px -1px 0 #FFFFFF;
}

.am-cbs-btn:focus-visible {
  outline: 3px solid #0000FF;
  outline-offset: 2px;
}
</style>
