<template>
  <nav v-if="visible" ref="rootEl" class="amb-bar adult-menubar" role="menubar">
    <div v-for="(menu, mi) in menus" :key="menu.id" class="amb-top">
      <button
        type="button"
        class="amb-label"
        :class="{ 'amb-label-active': openMenu === mi }"
        role="menuitem"
        aria-haspopup="true"
        :aria-expanded="openMenu === mi"
        @click="onTopClick(mi)"
        @mouseenter="onTopEnter(mi)"
      >{{ menu.label }}</button>
      <div v-if="openMenu === mi" class="amb-dropdown" role="menu" :ref="setDropdownRef">
        <template v-for="(item, ii) in menu.items" :key="item.id || ('sep-' + ii)">
          <div v-if="item.separator" class="amb-sep" role="separator"></div>
          <div v-else class="amb-item-wrap" @mouseenter="onItemEnter(ii, item)">
            <button
              type="button"
              class="amb-item"
              :class="{ 'amb-focus': focusIdx === ii, 'amb-disabled': item.disabled, 'amb-danger': item.danger }"
              role="menuitem"
              :aria-disabled="item.disabled ? 'true' : 'false'"
              :aria-haspopup="item.submenu ? 'true' : undefined"
              @click="onItemClick(item)"
            >
              <span class="amb-check">{{ item.checked ? '\u2713' : '' }}</span>
              <span class="amb-text">{{ item.label }}</span>
              <span v-if="item.shortcut && !item.submenu" class="amb-shortcut">{{ item.shortcut }}</span>
              <span v-if="item.submenu" class="amb-arrow">\u25B8</span>
            </button>
            <div
              v-if="item.submenu && subOpenIdx === ii"
              class="amb-dropdown amb-flyout"
              role="menu"
              :style="flyoutStyle"
              :ref="setFlyoutRef"
            >
              <template v-for="(sub, si) in item.submenu" :key="sub.id || ('ssep-' + si)">
                <div v-if="sub.separator" class="amb-sep" role="separator"></div>
                <button
                  v-else
                  type="button"
                  class="amb-item"
                  :class="{ 'amb-focus': subFocusIdx === si, 'amb-disabled': sub.disabled, 'amb-danger': sub.danger }"
                  role="menuitem"
                  :aria-disabled="sub.disabled ? 'true' : 'false'"
                  @click="onItemClick(sub)"
                  @mouseenter="subFocusIdx = si"
                >
                  <span class="amb-check">{{ sub.checked ? '\u2713' : '' }}</span>
                  <span class="amb-text">{{ sub.label }}</span>
                  <span v-if="sub.shortcut" class="amb-shortcut">{{ sub.shortcut }}</span>
                </button>
              </template>
            </div>
          </div>
        </template>
      </div>
    </div>
  </nav>
</template>

<script>
// Logica pura (esportata per i test, nessuna dipendenza esterna).
export function isSelectable(item) {
  return !!item && !item.separator && !item.disabled
}

export function nextIndex(items, from, dir) {
  const n = items ? items.length : 0
  if (!n) return -1
  let i = from
  for (let k = 0; k < n; k++) {
    i = (i + dir + n) % n
    if (isSelectable(items[i])) return i
  }
  return -1
}

export function firstSelectable(items) {
  return nextIndex(items, -1, 1)
}

// Posiziona un pannello (w x h) ancorato a (x, y) dentro il viewport; flip + clamp.
export function clampPosition(anchor, size, viewport, margin = 4) {
  let left = anchor.x
  let top = anchor.y
  if (left + size.w > viewport.w - margin) {
    left = (anchor.flipX != null ? anchor.flipX : anchor.x) - size.w
  }
  if (top + size.h > viewport.h - margin) {
    top = (anchor.flipY != null ? anchor.flipY : anchor.y) - size.h
  }
  left = Math.max(margin, Math.min(left, viewport.w - size.w - margin))
  top = Math.max(margin, Math.min(top, viewport.h - size.h - margin))
  return { left, top }
}
</script>

<script setup>
import { ref, nextTick, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps({
  menus: { type: Array, default: () => [] },
  visible: { type: Boolean, default: true }
})
const emit = defineEmits(['select'])

const rootEl = ref(null)
const openMenu = ref(-1)
const focusIdx = ref(-1)
const subOpenIdx = ref(-1)
const subFocusIdx = ref(-1)
const flyoutStyle = ref({})
let dropdownEl = null
let flyoutEl = null

function setDropdownRef(el) { dropdownEl = el }
function setFlyoutRef(el) { flyoutEl = el }

function closeAll() {
  openMenu.value = -1
  focusIdx.value = -1
  subOpenIdx.value = -1
  subFocusIdx.value = -1
}

function openTop(mi, focusFirst) {
  openMenu.value = mi
  subOpenIdx.value = -1
  subFocusIdx.value = -1
  const m = props.menus[mi]
  focusIdx.value = focusFirst && m ? firstSelectable(m.items) : -1
}

function onTopClick(mi) {
  if (openMenu.value === mi) closeAll()
  else openTop(mi, false)
}

function onTopEnter(mi) {
  if (openMenu.value !== -1 && openMenu.value !== mi) openTop(mi, false)
}

function onItemEnter(ii, item) {
  if (item.disabled) return
  focusIdx.value = ii
  if (item.submenu) openSub(ii, false)
  else { subOpenIdx.value = -1; subFocusIdx.value = -1 }
}

async function openSub(ii, focusFirst) {
  subOpenIdx.value = ii
  const m = props.menus[openMenu.value]
  const item = m && m.items[ii]
  subFocusIdx.value = focusFirst && item ? firstSelectable(item.submenu) : -1
  flyoutStyle.value = { visibility: 'hidden' }
  await nextTick()
  positionFlyout()
}

function positionFlyout() {
  if (!flyoutEl || !dropdownEl || typeof window === 'undefined') return
  const parent = flyoutEl.parentElement.getBoundingClientRect()
  const size = { w: flyoutEl.offsetWidth, h: flyoutEl.offsetHeight }
  const pos = clampPosition(
    { x: parent.right, y: parent.top, flipX: parent.left, flipY: parent.bottom },
    size,
    { w: window.innerWidth, h: window.innerHeight }
  )
  flyoutStyle.value = {
    position: 'fixed',
    left: pos.left + 'px',
    top: pos.top + 'px',
    visibility: 'visible'
  }
}

function onItemClick(item) {
  if (!isSelectable(item)) return
  if (item.submenu) return
  emit('select', item.id)
  closeAll()
}

function onKeydown(e) {
  if (openMenu.value === -1) return
  const m = props.menus[openMenu.value]
  if (!m) return
  const inSub = subOpenIdx.value !== -1 && subFocusIdx.value !== -1
  const parentItem = subOpenIdx.value !== -1 ? m.items[subOpenIdx.value] : null
  switch (e.key) {
    case 'Escape':
      e.preventDefault()
      if (subOpenIdx.value !== -1) { subOpenIdx.value = -1; subFocusIdx.value = -1 }
      else closeAll()
      break
    case 'ArrowRight': {
      e.preventDefault()
      const cur = m.items[focusIdx.value]
      if (cur && cur.submenu && !inSub) { openSub(focusIdx.value, true); break }
      openTop(nextTopIndex(1), true)
      break
    }
    case 'ArrowLeft':
      e.preventDefault()
      if (inSub || subOpenIdx.value !== -1) { subOpenIdx.value = -1; subFocusIdx.value = -1; break }
      openTop(nextTopIndex(-1), true)
      break
    case 'ArrowDown':
    case 'ArrowUp': {
      e.preventDefault()
      const dir = e.key === 'ArrowDown' ? 1 : -1
      if (inSub && parentItem) subFocusIdx.value = nextIndex(parentItem.submenu, subFocusIdx.value, dir)
      else if (subOpenIdx.value !== -1 && parentItem) subFocusIdx.value = nextIndex(parentItem.submenu, -1, dir === 1 ? 1 : -1)
      else focusIdx.value = nextIndex(m.items, focusIdx.value, dir)
      break
    }
    case 'Enter':
      e.preventDefault()
      if (inSub && parentItem) onItemClick(parentItem.submenu[subFocusIdx.value])
      else {
        const cur = m.items[focusIdx.value]
        if (cur && cur.submenu) openSub(focusIdx.value, true)
        else if (cur) onItemClick(cur)
      }
      break
    default:
  }
}

function nextTopIndex(dir) {
  const n = props.menus.length
  return n ? (openMenu.value + dir + n) % n : -1
}

function onDocPointerDown(e) {
  if (openMenu.value === -1) return
  if (rootEl.value && rootEl.value.contains(e.target)) return
  closeAll()
}

onMounted(() => {
  document.addEventListener('pointerdown', onDocPointerDown)
  document.addEventListener('keydown', onKeydown)
})
onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', onDocPointerDown)
  document.removeEventListener('keydown', onKeydown)
})
</script>

<style scoped>
.amb-bar,
.adult-menubar {
  display: flex;
  align-items: stretch;
  height: 38px;
  min-height: 38px;
  flex: none;
  box-sizing: border-box;
  background: #181818;
  border-bottom: 1px solid #2E2E32;
  font-family: 'Inter', system-ui, sans-serif;
  font-size: 12px;
  color: #CCCCCC;
  position: relative;
  z-index: 100;
  user-select: none;
}
.amb-top { position: relative; display: flex; }
.amb-label {
  all: unset;
  box-sizing: border-box;
  padding: 0 10px;
  display: flex;
  align-items: center;
  height: 100%;
  cursor: default;
  font-family: inherit;
  font-size: 12px;
  color: #CCCCCC;
}
.amb-label:hover, .amb-label-active { background: #2A2A2E; color: #FFFFFF; }
.amb-dropdown {
  position: absolute;
  top: 100%;
  left: 0;
  min-width: 220px;
  padding: 3px 0;
  background: #1E1E1E;
  border: 1px solid #3E3E42;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.5);
  z-index: 1000;
}
.amb-item-wrap { position: relative; }
.amb-item {
  all: unset;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  width: 100%;
  height: 24px;
  padding: 0 12px 0 6px;
  cursor: default;
  font-family: 'Inter', system-ui, sans-serif;
  font-size: 12px;
  color: #CCCCCC;
}
.amb-item.amb-focus, .amb-item:hover { background: #094771; color: #FFFFFF; }
.amb-item.amb-disabled { color: #666666; pointer-events: none; }
.amb-item.amb-danger { color: #F48771; }
.amb-check { width: 16px; flex: none; text-align: center; }
.amb-text { flex: 1; white-space: nowrap; }
.amb-shortcut { margin-left: auto; padding-left: 24px; font-size: 11px; color: #888888; white-space: nowrap; flex-shrink: 0; }
.amb-arrow { margin-left: 24px; color: #888888; }
.amb-sep { height: 1px; margin: 3px 0; background: #3E3E42; }
.amb-flyout { position: fixed; }
</style>