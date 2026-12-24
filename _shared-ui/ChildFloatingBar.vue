<template>
  <aside
    v-if="visible"
    ref="dockRef"
    class="am-child-floating-dock"
    :class="{ 'is-dragging': isDragging }"
    :style="dockStyle"
    role="toolbar"
    :aria-label="`${appTitle} — barra bambino`"
  >
    <!-- Barra Titolo Superiore BeOS (font Chicago nitido: Author blu sfumato / Studio giallo BeOS) -->
    <div
      class="am-cfb-titlebar"
      :class="isAuthorBar ? 'is-author-bar' : 'is-studio-bar'"
      role="button"
      data-compact="true"
      tabindex="0"
      title="Trascina la barra"
      aria-label="Trascina la barra"
      @pointerdown="onDragPointerDown"
      @keydown="onHandleKeydown"
    >
      <button
        type="button"
        class="am-cfb-studio-left-icon"
        data-cfb-close
        title="Chiudi il pannello aperto"
        aria-label="Chiudi il pannello aperto"
        @pointerdown.stop
        @keydown.stop
        @click.stop="closeActiveDrawer"
      ></button>

      <span class="am-cfb-titlebar-center">
        <span class="am-cfb-titlebar-text" data-cfb-titlebar-text>{{ resolvedTitlebarText }}</span>
      </span>

      <span
        class="am-cfb-status-dot"
        :class="{ 'is-pulsing': hasActiveContext || hasActiveDrawer }"
        :style="{ backgroundColor: statusDotColor }"
        aria-hidden="true"
      ></span>
    </div>

    <!-- 4 Bottoni Quadrati BeOS (Solo Icona, Zero Testo, Zero Freccette) -->
    <div class="am-cfb-buttons">
      <!-- 1. Progetto / Salva (Floppy Disk BeOS) -->
      <button
        ref="fileBtnRef"
        type="button"
        class="am-cfb-btn"
        :class="{ 'is-open': openMenu === 'file' }"
        data-cfb-btn="file"
        title="File e Progetto"
        aria-label="File e Progetto"
        aria-haspopup="menu"
        :aria-expanded="openMenu === 'file'"
        @click="toggleMenu('file', fileBtnRef)"
      >
        <img :src="iconFile" class="am-cfb-btn-icon" width="32" height="32" alt="" />
      </button>

      <!-- 2. File / Pagine (Cartella con fogli BeOS) -->
      <button
        ref="pageBtnRef"
        type="button"
        class="am-cfb-btn"
        :class="{ 'is-open': openMenu === 'page', 'has-active-item': hasActivePageItem }"
        data-cfb-btn="page"
        :title="pageLabel"
        :aria-label="pageLabel"
        aria-haspopup="menu"
        :aria-expanded="openMenu === 'page'"
        @click="toggleMenu('page', pageBtnRef)"
      >
        <img :src="iconPage" class="am-cfb-btn-icon" width="32" height="32" alt="" />
      </button>

      <!-- 3. Oggetti / Strumenti (3 Cubi colorati BeOS) -->
      <button
        ref="toolsBtnRef"
        type="button"
        class="am-cfb-btn am-cfb-btn-tools"
        :class="{
          'is-open': openMenu === 'tools',
          'has-context': hasActiveContext,
          'has-drawer': hasActiveDrawer,
        }"
        data-cfb-btn="tools"
        :title="hasActiveContext ? `Strumenti (${activeContextLabel})` : 'Strumenti'"
        :aria-label="hasActiveContext ? `Strumenti (${activeContextLabel})` : 'Strumenti'"
        aria-haspopup="menu"
        :aria-expanded="openMenu === 'tools'"
        @click="toggleMenu('tools', toolsBtnRef)"
      >
        <img :src="iconTools" class="am-cfb-btn-icon" width="32" height="32" alt="" />
        <span
          v-if="hasActiveContext || hasActiveDrawer"
          class="am-cfb-corner-indicator"
          :class="{ 'is-context': hasActiveContext }"
          data-cfb-context-indicator
          aria-hidden="true"
        ></span>
      </button>

      <!-- 4. Passa ad Adulto / Info (Due omini arancioni con orbita BeOS) -->
      <button
        type="button"
        class="am-cfb-btn am-cfb-btn-adult"
        data-cfb-btn="adult"
        title="Passa alla modalità Adulto"
        aria-label="Passa alla modalità Adulto"
        @click="onSwitchAdult"
      >
        <img :src="iconAdult" class="am-cfb-btn-icon" width="32" height="32" alt="" />
      </button>
    </div>

    <!-- Dropdown BeOS con sottomenu flyout e clamping automatico nel viewport -->
    <div
      v-if="openMenu"
      ref="dropdownRef"
      class="am-cfb-dropdown"
      :class="[
        `am-cfb-dropdown-${openMenu}`,
        dropdownCoords.direction === 'up' ? 'is-opening-up' : 'is-opening-down',
      ]"
      :data-dropdown-direction="dropdownCoords.direction"
      :style="dropdownStyle"
      role="menu"
      :aria-label="currentMenuAriaLabel"
      @mouseleave="onDropdownMouseLeave"
    >
      <!-- Banner Segnalibro Luminoso in cima al menu STRUMENTI -->
      <div
        v-if="openMenu === 'tools' && hasActiveContext"
        class="am-cfb-dropdown-context-banner"
      >
        <span class="am-cfb-context-dot" aria-hidden="true"></span>
        <span>{{ activeContextLabel }}</span>
      </div>

      <template v-if="renderedMenuEntries.length > 0">
        <template v-for="(entry, idx) in renderedMenuEntries" :key="entry.key ?? `${openMenu}-${idx}`">
          <div
            v-if="entry.isPureSeparator"
            class="am-cfb-separator"
            role="separator"
          ></div>
          <template v-else>
            <button
              type="button"
              class="am-cfb-item"
              :data-cfb-item-id="entry.item.id"
              :class="{
                'is-active': isItemActive(entry.item) || isSubmenuOpen(entry.item),
                'is-contextual': Boolean(entry.item.contextual),
                'is-disabled': Boolean(entry.item.disabled),
                'is-danger': Boolean(entry.item.danger),
                'has-submenu': hasChildren(entry.item),
              }"
              :disabled="Boolean(entry.item.disabled)"
              role="menuitem"
              :aria-haspopup="hasChildren(entry.item) ? 'menu' : undefined"
              :aria-expanded="hasChildren(entry.item) ? String(isSubmenuOpen(entry.item)) : undefined"
              :aria-checked="isItemActive(entry.item) ? 'true' : undefined"
              @mouseenter="onItemMouseEnter(entry.item, $event)"
              @mouseleave="onItemMouseLeave"
              @click="onParentOrLeafClick(openMenu, entry.item, $event)"
            >
              <span v-if="entry.item.icon" class="am-cfb-item-icon-wrap" aria-hidden="true">
                <img
                  v-if="isIconUrl(entry.item.icon)"
                  :src="entry.item.icon"
                  class="am-cfb-item-icon"
                  width="20"
                  height="20"
                  alt=""
                />
                <span v-else-if="isSvgMarkup(entry.item.icon)" class="am-cfb-item-svg" v-html="entry.item.icon"></span>
                <span v-else class="am-cfb-item-glyph">{{ entry.item.icon }}</span>
              </span>
              <span class="am-cfb-item-label">{{ entry.item.label }}</span>
              <span v-if="entry.item.badge !== undefined && entry.item.badge !== null && entry.item.badge !== ''" class="am-cfb-item-badge">
                {{ entry.item.badge }}
              </span>
              <span v-if="isItemActive(entry.item)" class="am-cfb-item-check" aria-hidden="true">●</span>
            </button>
            <div
              v-if="entry.separatorAfter"
              class="am-cfb-separator"
              role="separator"
            ></div>
          </template>
        </template>
      </template>

      <div v-else class="am-cfb-empty">Nessuna opzione disponibile</div>
    </div>

    <!-- Sottomenu Flyout con clamping automatico nel viewport -->
    <div
      v-if="openMenu && activeSubmenuItem"
      ref="submenuRef"
      class="am-cfb-dropdown am-cfb-submenu"
      :data-cfb-submenu="activeSubmenuItem.id"
      :style="submenuStyle"
      role="menu"
      :aria-label="activeSubmenuItem.label"
      @mouseleave="onSubmenuMouseLeave"
    >
      <template v-for="(subEntry, sIdx) in renderedSubmenuEntries" :key="subEntry.key ?? `sub-${sIdx}`">
        <div
          v-if="subEntry.isPureSeparator"
          class="am-cfb-separator"
          role="separator"
        ></div>
        <template v-else>
          <button
            type="button"
            class="am-cfb-item am-cfb-subitem"
            :class="{
              'is-active': isItemActive(subEntry.item),
              'is-disabled': Boolean(subEntry.item.disabled),
              'is-danger': Boolean(subEntry.item.danger),
            }"
            :disabled="Boolean(subEntry.item.disabled)"
            role="menuitem"
            :aria-checked="isItemActive(subEntry.item) ? 'true' : undefined"
            @mouseenter="onSubItemMouseEnter(subEntry.item)"
            @mouseleave="onItemMouseLeave"
            @click="onSelectItem(openMenu, subEntry.item)"
          >
            <span v-if="subEntry.item.icon" class="am-cfb-item-icon-wrap" aria-hidden="true">
              <img
                v-if="isIconUrl(subEntry.item.icon)"
                :src="subEntry.item.icon"
                class="am-cfb-item-icon"
                width="20"
                height="20"
                alt=""
              />
              <span v-else-if="isSvgMarkup(subEntry.item.icon)" class="am-cfb-item-svg" v-html="subEntry.item.icon"></span>
              <span v-else class="am-cfb-item-glyph">{{ subEntry.item.icon }}</span>
            </span>
            <span class="am-cfb-item-label">{{ subEntry.item.label }}</span>
            <span v-if="isItemActive(subEntry.item)" class="am-cfb-item-check" aria-hidden="true">●</span>
          </button>
          <div
            v-if="subEntry.separatorAfter"
            class="am-cfb-separator"
            role="separator"
          ></div>
        </template>
      </template>
    </div>
  </aside>
</template>

<script setup>
import { ref, computed, watch, nextTick, onMounted, onBeforeUnmount } from 'vue';
import iconFile from './icons/beos/BeOS_Floppy-64X64.png';
import iconPage from './icons/beos/BeOS_Documents_Folder_2_64X64.png';
import iconTools from './icons/beos/BeOS_blocks-64X64.png';
import iconAdult from './icons/beos/Be_MAB-64X64.png';

const STAGE_ACTION_EVENT = 'amico:stage-action-start';
const VIEWPORT_MARGIN = 8;

const props = defineProps({
  visible: {
    type: Boolean,
    default: false,
  },
  appTitle: {
    type: String,
    default: 'AMICO',
  },
  appDotColor: {
    type: String,
    default: '',
  },
  // Safe-Zone (px): margini di sicurezza dai 4 bordi del viewport.
  // safeMarginRight: portare a 72-84 se il host mostra il Dock NeXTSTEP destro.
  safeMarginTop: { type: Number, default: 8 },
  safeMarginLeft: { type: Number, default: 8 },
  safeMarginRight: { type: Number, default: 8 },
  safeMarginBottom: { type: Number, default: 8 },
  snapThreshold: { type: Number, default: 12 },
  titleText: {
    type: String,
    default: '',
  },
  pageLabel: {
    type: String,
    default: 'PAGINA',
  },
  fileItems: {
    type: Array,
    default: () => [],
  },
  pageItems: {
    type: Array,
    default: () => [],
  },
  toolItems: {
    type: Array,
    default: () => [],
  },
  activeContextLabel: {
    type: String,
    default: '',
  },
  activeDrawerId: {
    type: String,
    default: null,
  },
  initialX: {
    type: Number,
    default: 16,
  },
  initialY: {
    type: Number,
    default: 12,
  },
  initialPosition: {
    type: String,
    default: 'top-left',
    validator: (value) => ['top-left', 'top-center', 'bottom-left'].includes(value),
  },
  autoCloseDrawerOnStageAction: {
    type: Boolean,
    default: true,
  },
});

const emit = defineEmits(['select', 'switch-adult', 'close-drawer', 'dropdown-geometry']);

const dockRef = ref(null);
const dropdownRef = ref(null);
const submenuRef = ref(null);
const fileBtnRef = ref(null);
const pageBtnRef = ref(null);
const toolsBtnRef = ref(null);

const posX = ref(props.initialX);
const posY = ref(props.initialY);
const safeZone = computed(() => ({
  top: props.safeMarginTop,
  left: props.safeMarginLeft,
  right: props.safeMarginRight,
  bottom: props.safeMarginBottom,
}));
const hasUserDragged = ref(false);
const isDragging = ref(false);
const openMenu = ref(null); // 'file' | 'page' | 'tools' | null
const activeSubmenuId = ref(null);
const activeClickedItemId = ref(null);
const hoveredInfoText = ref('');
const dropdownCoords = ref({
  left: 0,
  top: 0,
  right: 0,
  bottom: null,
  width: 0,
  height: 0,
  maxHeight: 420,
  direction: 'down',
});
const submenuCoords = ref({ left: 0, top: 0, maxHeight: 420 });

let activeTriggerEl = null;
let activeSubmenuTriggerEl = null;
let dragState = null;

const normalizedModuleKey = computed(() => String(props.appTitle || 'AMICO').trim().toUpperCase());

const isAuthorBar = computed(() =>
  normalizedModuleKey.value === 'AUTHOR' || normalizedModuleKey.value === 'AMICO'
);

const activeTabTitle = computed(() => {
  if (openMenu.value === 'file') return 'File';
  if (openMenu.value === 'page') {
    const raw = String(props.pageLabel || 'Pagina').trim();
    if (!raw || raw.toUpperCase() === 'PAGINA') return 'Pagina';
    return raw.charAt(0).toUpperCase() + raw.slice(1).toLowerCase();
  }
  if (openMenu.value === 'tools') return 'Strumenti';
  return '';
});

const resolvedTitlebarText = computed(() => {
  if (hoveredInfoText.value) {
    return hoveredInfoText.value;
  }
  if (activeTabTitle.value) {
    return activeTabTitle.value;
  }
  if (props.titleText && props.titleText.trim().length > 0) {
    return props.titleText.trim();
  }
  const key = normalizedModuleKey.value;
  if (key.includes('PAINT')) return 'PAINT STUDIO';
  if (key.includes('SOUND')) return 'SOUND STUDIO';
  if (key.includes('MOTION')) return 'MOTION STUDIO';
  if (key.includes('MAP')) return 'MAP STUDIO';
  if (key.includes('MUSIC')) return 'MUSIC STUDIO';
  return 'Comandi — Pag. 1 di 1';
});

const statusDotColor = computed(() => {
  if (props.appDotColor && String(props.appDotColor).trim()) return String(props.appDotColor).trim();
  const key = normalizedModuleKey.value;
  if (key.includes('PAINT')) return 'var(--am-app-dot-paint, #FF0000)';
  if (key.includes('SOUND')) return 'var(--am-app-dot-sound, #800080)';
  if (key.includes('MOTION')) return 'var(--am-app-dot-motion, #000000)';
  if (key.includes('MAP')) return 'var(--am-app-dot-map, #0000FF)';
  if (key.includes('MUSIC')) return 'var(--am-app-dot-music, #00FF00)';
  return 'var(--am-app-dot-author, #FFD800)';
});

// `margin` puo essere un numero (uguale sui 4 lati) oppure { top, left, right, bottom } (Safe-Zone).
function clampDockPosition(x, y, dockWidth, dockHeight, viewportWidth, viewportHeight, margin = VIEWPORT_MARGIN) {
  const safeW = Math.max(0, Number(dockWidth) || 0);
  const safeH = Math.max(0, Number(dockHeight) || 0);
  const vw = Math.max(0, Number(viewportWidth) || 0);
  const vh = Math.max(0, Number(viewportHeight) || 0);
  const isObj = margin !== null && typeof margin === 'object';
  const pick = (key) => Math.max(0, Number(isObj ? margin[key] : margin) || 0);
  const mTop = pick('top');
  const mLeft = pick('left');
  const mRight = pick('right');
  const mBottom = pick('bottom');

  const maxX = Math.max(0, vw - safeW - mRight);
  const maxY = Math.max(0, vh - safeH - mBottom);
  const minX = Math.min(mLeft, maxX);
  const minY = Math.min(mTop, maxY);

  const rawX = Number.isFinite(x) ? x : minX;
  const rawY = Number.isFinite(y) ? y : minY;

  return {
    x: Math.round(Math.min(Math.max(rawX, minX), maxX)),
    y: Math.round(Math.min(Math.max(rawY, minY), maxY)),
  };
}

// Snap morbido: se la coordinata dista <= threshold da un bordo Safe-Zone, si aggancia al bordo.
function snapDockPosition(x, y, dockWidth, dockHeight, viewportWidth, viewportHeight, margin = VIEWPORT_MARGIN, threshold = 12) {
  const base = clampDockPosition(x, y, dockWidth, dockHeight, viewportWidth, viewportHeight, margin);
  const edgeMin = clampDockPosition(-1e6, -1e6, dockWidth, dockHeight, viewportWidth, viewportHeight, margin);
  const edgeMax = clampDockPosition(1e6, 1e6, dockWidth, dockHeight, viewportWidth, viewportHeight, margin);
  const t = Math.max(0, Number(threshold) || 0);
  const snapAxis = (v, lo, hi) => {
    const dLo = Math.abs(v - lo);
    const dHi = Math.abs(hi - v);
    if (dLo <= t && dLo <= dHi) return lo;
    if (dHi <= t) return hi;
    return v;
  };
  return {
    x: snapAxis(base.x, edgeMin.x, edgeMax.x),
    y: snapAxis(base.y, edgeMin.y, edgeMax.y),
  };
}

function computeInitialDockCoords(position, barWidth, barHeight, viewportWidth, viewportHeight) {
  const bw = Number(barWidth) > 0 ? Number(barWidth) : 340;
  const bh = Number(barHeight) > 0 ? Number(barHeight) : 96;
  const vw = Math.max(0, Number(viewportWidth) || 0);
  const vh = Math.max(0, Number(viewportHeight) || 0);
  let x = 16;
  let y = 14;
  if (position === 'top-center') {
    x = Math.max(12, Math.round((vw - bw) / 2));
    y = 14;
  } else if (position === 'bottom-left') {
    x = 16;
    y = Math.max(12, vh - bh - 16);
  }
  return { x, y };
}

function computeInitialCoords() {
  const el = dockRef.value;
  const raw = computeInitialDockCoords(
    props.initialPosition,
    el ? el.offsetWidth : 0,
    el ? el.offsetHeight : 0,
    window.innerWidth,
    window.innerHeight,
  );
  return clampDockPosition(
    raw.x,
    raw.y,
    el && el.offsetWidth > 0 ? el.offsetWidth : 340,
    el && el.offsetHeight > 0 ? el.offsetHeight : 96,
    window.innerWidth,
    window.innerHeight,
    safeZone.value,
  );
}

function applyInitialPosition() {
  if (hasUserDragged.value) return;
  const coords = computeInitialCoords();
  posX.value = coords.x;
  posY.value = coords.y;
  if (openMenu.value) {
    nextTick(() => {
      updateDropdownPosition();
    });
  }
}

function clampDropdownPosition(
  triggerRect,
  menuWidth,
  menuHeight,
  viewportWidth,
  viewportHeight,
  margin = VIEWPORT_MARGIN,
  barRect = null,
) {
  const vw = Math.max(0, Number(viewportWidth) || 0);
  const vh = Math.max(0, Number(viewportHeight) || 0);
  const mw = Math.max(180, Number(menuWidth) || 220);
  const mh = Math.max(48, Number(menuHeight) || 180);
  const safeMargin = Math.max(0, Number(margin) || 0);
  const gap = barRect ? 2 : 4;

  const anchorTop = barRect ? barRect.top : triggerRect.top;
  const anchorBottom = barRect ? barRect.bottom : triggerRect.bottom;

  const maxLeft = Math.max(safeMargin, vw - mw - safeMargin);
  const left = Math.round(Math.min(Math.max(triggerRect.left, safeMargin), maxLeft));

  const spaceBelow = Math.max(0, vh - anchorBottom - gap - safeMargin);
  const spaceAbove = Math.max(0, anchorTop - gap - safeMargin);
  // Flip viewport-aware: metà viewport come regola base, poi inversione se lo spazio non basta.
  let openUpward = anchorTop >= vh * 0.52;
  if (!openUpward && mh > spaceBelow && spaceAbove > spaceBelow) openUpward = true;
  else if (openUpward && mh > spaceAbove && spaceBelow > spaceAbove) openUpward = false;

  let top;
  let bottom = null;
  let maxHeight;
  let direction;

  if (!openUpward) {
    direction = 'down';
    maxHeight = Math.max(120, Math.floor(spaceBelow));
    const clampedH = Math.min(mh, maxHeight);
    top = Math.round(Math.min(anchorBottom + gap, Math.max(safeMargin, vh - clampedH - safeMargin)));
  } else {
    direction = 'up';
    maxHeight = Math.max(120, Math.floor(spaceAbove));
    const clampedH = Math.min(mh, maxHeight);
    top = Math.round(Math.max(safeMargin, anchorTop - gap - clampedH));
    bottom = Math.round(Math.max(safeMargin, vh - anchorTop + gap));
  }

  const resolvedHeight = Math.round(Math.min(mh, maxHeight));
  const right = Math.round(left + mw);

  return {
    left,
    top,
    right,
    bottom,
    width: Math.round(mw),
    height: resolvedHeight,
    maxHeight,
    direction,
  };
}

function clampSubmenuPosition(itemRect, menuWidth, menuHeight, viewportWidth, viewportHeight, margin = VIEWPORT_MARGIN) {
  const vw = Math.max(0, Number(viewportWidth) || 0);
  const vh = Math.max(0, Number(viewportHeight) || 0);
  const mw = Math.max(180, Number(menuWidth) || 220);
  const mh = Math.max(48, Number(menuHeight) || 180);
  const safeMargin = Math.max(0, Number(margin) || 0);

  let left = Math.round(itemRect.right - 2);
  if (left + mw + safeMargin > vw) {
    left = Math.round(Math.max(safeMargin, itemRect.left - mw + 2));
  }
  const maxLeft = Math.max(safeMargin, vw - mw - safeMargin);
  left = Math.round(Math.min(Math.max(left, safeMargin), maxLeft));

  const maxHeight = Math.max(120, Math.floor(vh - safeMargin * 2));
  const clampedH = Math.min(mh, maxHeight);
  const maxTop = Math.max(safeMargin, vh - clampedH - safeMargin);
  const top = Math.round(Math.min(Math.max(itemRect.top, safeMargin), maxTop));

  return { left, top, maxHeight };
}

function organizeToolItems(items) {
  if (!Array.isArray(items) || items.length === 0) return [];
  const contextual = [];
  const standard = [];
  for (const item of items) {
    if (!item) continue;
    if (item.contextual) {
      contextual.push(item);
    } else {
      standard.push(item);
    }
  }
  if (contextual.length === 0) return standard;
  if (standard.length === 0) return contextual;
  return [...contextual, { separator: true, __contextualDivider: true }, ...standard];
}

function normalizeMenuEntries(items, group) {
  const source = group === 'tools' ? organizeToolItems(items) : (Array.isArray(items) ? items : []);
  const entries = [];
  source.forEach((item, idx) => {
    if (!item) return;
    const isPureSeparator = Boolean(item.separator) && !item.label;
    if (isPureSeparator) {
      entries.push({
        key: `${group}-sep-${idx}`,
        isPureSeparator: true,
      });
      return;
    }
    entries.push({
      key: `${group}-${item.id ?? idx}`,
      isPureSeparator: false,
      item,
      separatorAfter: Boolean(item.separator),
    });
  });
  return entries;
}

const hasActiveContext = computed(() => Boolean(props.activeContextLabel && props.activeContextLabel.trim().length > 0));
const hasActiveDrawer = computed(() => props.activeDrawerId !== null && props.activeDrawerId !== undefined && props.activeDrawerId !== '');
const hasActivePageItem = computed(() => Array.isArray(props.pageItems) && props.pageItems.some((item) => Boolean(item && item.active)));

const renderedMenuEntries = computed(() => {
  if (openMenu.value === 'file') return normalizeMenuEntries(props.fileItems, 'file');
  if (openMenu.value === 'page') return normalizeMenuEntries(props.pageItems, 'page');
  if (openMenu.value === 'tools') return normalizeMenuEntries(props.toolItems, 'tools');
  return [];
});

const activeSubmenuItem = computed(() => {
  if (!openMenu.value || !activeSubmenuId.value) return null;
  const found = renderedMenuEntries.value.find(
    (e) => !e.isPureSeparator && e.item && e.item.id === activeSubmenuId.value && Array.isArray(e.item.children) && e.item.children.length > 0,
  );
  return found ? found.item : null;
});

const renderedSubmenuEntries = computed(() => {
  if (!activeSubmenuItem.value) return [];
  return normalizeMenuEntries(activeSubmenuItem.value.children, `${openMenu.value}-${activeSubmenuItem.value.id}`);
});

const currentMenuAriaLabel = computed(() => {
  if (openMenu.value === 'file') return 'Menu File';
  if (openMenu.value === 'page') return `Menu ${props.pageLabel}`;
  if (openMenu.value === 'tools') return 'Menu Strumenti';
  return 'Menu';
});

const dockStyle = computed(() => ({
  left: `${posX.value}px`,
  top: `${posY.value}px`,
}));

const dropdownStyle = computed(() => {
  const isUp = dropdownCoords.value.direction === 'up' && dropdownCoords.value.bottom != null;
  return {
    left: `${dropdownCoords.value.left}px`,
    top: isUp ? 'auto' : `${dropdownCoords.value.top}px`,
    bottom: isUp ? `${dropdownCoords.value.bottom}px` : 'auto',
    maxHeight: `${dropdownCoords.value.maxHeight}px`,
  };
});

const submenuStyle = computed(() => ({
  left: `${submenuCoords.value.left}px`,
  top: `${submenuCoords.value.top}px`,
  maxHeight: `${submenuCoords.value.maxHeight}px`,
}));

function isIconUrl(icon) {
  if (typeof icon !== 'string' || !icon) return false;
  return /^(https?:\/\/|data:|blob:|\/|\.\/|\.\.\/)/.test(icon) || /\.(svg|png|jpe?g|gif|webp|ico)(\?.*)?$/i.test(icon);
}

function isSvgMarkup(icon) {
  return typeof icon === 'string' && icon.trim().startsWith('<svg');
}

function hasChildren(item) {
  return Boolean(item && Array.isArray(item.children) && item.children.length > 0);
}

function isSubmenuOpen(item) {
  return Boolean(item && activeSubmenuId.value && activeSubmenuId.value === item.id);
}

function isItemActive(item) {
  if (!item) return false;
  if (item.active) return true;
  if (openMenu.value === 'tools' && hasActiveDrawer.value && item.id === props.activeDrawerId) {
    return true;
  }
  return false;
}

function clampCurrentDockPosition() {
  if (typeof window === 'undefined' || !dockRef.value) return;
  const rect = dockRef.value.getBoundingClientRect();
  const clamped = clampDockPosition(
    posX.value,
    posY.value,
    rect.width,
    rect.height,
    window.innerWidth,
    window.innerHeight,
    safeZone.value,
  );
  posX.value = clamped.x;
  posY.value = clamped.y;
  if (openMenu.value) {
    nextTick(() => {
      updateDropdownPosition();
    });
  }
}

function publishDropdownGeometry(open, coords = null) {
  let activeItemTop = null;
  let activeItemHeight = null;
  if (open && dropdownRef.value) {
    const targetId = activeClickedItemId.value || props.activeDrawerId;
    if (targetId) {
      const rowEl = dropdownRef.value.querySelector(`[data-cfb-item-id="${targetId}"]`);
      if (rowEl) {
        const rowRect = rowEl.getBoundingClientRect();
        activeItemTop = Math.round(rowRect.top);
        activeItemHeight = Math.round(rowRect.height);
      }
    }
  }

  const payload = open && coords
    ? {
        open: true,
        group: openMenu.value,
        top: coords.top,
        left: coords.left,
        right: coords.right,
        bottom: coords.bottom,
        width: coords.width,
        height: coords.height,
        direction: coords.direction,
        activeItemTop,
        activeItemHeight,
      }
    : {
        open: false,
        group: null,
        top: 0,
        left: 0,
        right: 0,
        bottom: null,
        width: 0,
        height: 0,
        direction: 'down',
        activeItemTop: null,
        activeItemHeight: null,
      };

  if (typeof document !== 'undefined' && document.documentElement?.style) {
    const rootStyle = document.documentElement.style;
    rootStyle.setProperty('--am-dropdown-top', `${payload.top}px`);
    rootStyle.setProperty('--am-dropdown-left', `${payload.left}px`);
    rootStyle.setProperty('--am-dropdown-right', `${payload.right}px`);
    rootStyle.setProperty('--am-dropdown-direction', payload.direction);
    if (payload.activeItemTop != null) {
      rootStyle.setProperty('--am-dropdown-item-top', `${payload.activeItemTop}px`);
    }
  }
  emit('dropdown-geometry', payload);
}

function updateDropdownPosition() {
  if (typeof window === 'undefined' || !openMenu.value || !activeTriggerEl) return;
  const triggerRect = activeTriggerEl.getBoundingClientRect();
  const barRect = dockRef.value ? dockRef.value.getBoundingClientRect() : null;
  const menuRect = dropdownRef.value ? dropdownRef.value.getBoundingClientRect() : { width: 232, height: 220 };
  const nextCoords = clampDropdownPosition(
    triggerRect,
    menuRect.width,
    menuRect.height,
    window.innerWidth,
    window.innerHeight,
    VIEWPORT_MARGIN,
    barRect,
  );
  dropdownCoords.value = nextCoords;
  publishDropdownGeometry(true, nextCoords);
}

function updateSubmenuPosition() {
  if (typeof window === 'undefined' || !activeSubmenuId.value || !activeSubmenuTriggerEl) return;
  const itemRect = activeSubmenuTriggerEl.getBoundingClientRect();
  const subRect = submenuRef.value ? submenuRef.value.getBoundingClientRect() : { width: 224, height: 180 };
  submenuCoords.value = clampSubmenuPosition(
    itemRect,
    subRect.width,
    subRect.height,
    window.innerWidth,
    window.innerHeight,
  );
}

function resolveConciseTitlebarLabel(item) {
  if (!item) return '';
  const explicit = String(item.shortLabel || item.barLabel || item.infoText || '').trim();
  if (explicit) return explicit;
  const fallback = String(item.tooltip || item.label || '').trim();
  const stripped = fallback.replace(/\s*\([^)]*\)\s*$/u, '').trim();
  return stripped || fallback;
}

function onItemMouseEnter(item, event) {
  if (!item) return;
  hoveredInfoText.value = resolveConciseTitlebarLabel(item);
  if (hasChildren(item)) {
    activeSubmenuId.value = item.id;
    activeSubmenuTriggerEl = event?.currentTarget || null;
    nextTick(() => {
      updateSubmenuPosition();
    });
  } else {
    activeSubmenuId.value = null;
    activeSubmenuTriggerEl = null;
  }
}

function onSubItemMouseEnter(item) {
  if (!item) return;
  hoveredInfoText.value = resolveConciseTitlebarLabel(item);
}

function onItemMouseLeave() {
  hoveredInfoText.value = '';
}

function onDropdownMouseLeave(event) {
  hoveredInfoText.value = '';
  const related = event?.relatedTarget;
  if (related && submenuRef.value && submenuRef.value.contains(related)) {
    return;
  }
  activeSubmenuId.value = null;
  activeSubmenuTriggerEl = null;
}

function onSubmenuMouseLeave(event) {
  hoveredInfoText.value = '';
  const related = event?.relatedTarget;
  if (related && dropdownRef.value && dropdownRef.value.contains(related)) {
    return;
  }
  activeSubmenuId.value = null;
  activeSubmenuTriggerEl = null;
}

function onParentOrLeafClick(group, item, event) {
  if (!item || item.disabled) return;
  if (hasChildren(item)) {
    if (activeSubmenuId.value === item.id) {
      activeSubmenuId.value = null;
      activeSubmenuTriggerEl = null;
    } else {
      activeSubmenuId.value = item.id;
      activeSubmenuTriggerEl = event?.currentTarget || null;
      nextTick(() => {
        updateSubmenuPosition();
      });
    }
    return;
  }
  onSelectItem(group, item, event);
}

function closeMenus() {
  openMenu.value = null;
  activeSubmenuId.value = null;
  activeClickedItemId.value = null;
  activeSubmenuTriggerEl = null;
  hoveredInfoText.value = '';
  activeTriggerEl = null;
  publishDropdownGeometry(false);
}

function closeActiveDrawer() {
  closeMenus();
  emit('close-drawer', props.activeDrawerId);
}

function toggleMenu(group, triggerEl) {
  if (openMenu.value === group) {
    closeMenus();
    return;
  }
  activeSubmenuId.value = null;
  activeSubmenuTriggerEl = null;
  hoveredInfoText.value = '';
  openMenu.value = group;
  activeTriggerEl = triggerEl || null;
  nextTick(() => {
    updateDropdownPosition();
  });
}

function onSelectItem(group, item, event = null) {
  if (!item || item.disabled) return;
  if (item.keepMenuOpen) {
    activeSubmenuId.value = null;
    activeSubmenuTriggerEl = null;
    activeClickedItemId.value = item.id;
    emit('select', { group, id: item.id });
    nextTick(() => {
      updateDropdownPosition();
    });
    return;
  }
  closeMenus();
  emit('select', { group, id: item.id });
}

function onSwitchAdult() {
  closeMenus();
  emit('switch-adult');
}

function onDragPointerDown(event) {
  if (event.button !== undefined && event.button !== 0) return;
  if (!dockRef.value) return;
  hasUserDragged.value = true;

  const rect = dockRef.value.getBoundingClientRect();
  dragState = {
    pointerId: event.pointerId,
    offsetX: event.clientX - rect.left,
    offsetY: event.clientY - rect.top,
    width: rect.width,
    height: rect.height,
  };
  isDragging.value = true;

  if (typeof event.currentTarget?.setPointerCapture === 'function') {
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // Ignore pointer capture errors on synthetic events
    }
  }

  window.addEventListener('pointermove', onDragPointerMove);
  window.addEventListener('pointerup', onDragPointerUp);
  window.addEventListener('pointercancel', onDragPointerUp);
}

function onDragPointerMove(event) {
  if (!dragState) return;
  if (dragState.pointerId !== undefined && event.pointerId !== dragState.pointerId) return;

  const nextX = event.clientX - dragState.offsetX;
  const nextY = event.clientY - dragState.offsetY;
  const clamped = clampDockPosition(
    nextX,
    nextY,
    dragState.width,
    dragState.height,
    window.innerWidth,
    window.innerHeight,
    safeZone.value,
  );
  posX.value = clamped.x;
  posY.value = clamped.y;
  if (openMenu.value) {
    nextTick(() => {
      updateDropdownPosition();
    });
  }
}

function onDragPointerUp() {
  if (dragState && typeof window !== 'undefined') {
    const snapped = snapDockPosition(
      posX.value,
      posY.value,
      dragState.width,
      dragState.height,
      window.innerWidth,
      window.innerHeight,
      safeZone.value,
      props.snapThreshold,
    );
    if (snapped.x !== posX.value || snapped.y !== posY.value) {
      posX.value = snapped.x;
      posY.value = snapped.y;
      if (openMenu.value) {
        nextTick(() => {
          updateDropdownPosition();
        });
      }
    }
  }
  dragState = null;
  isDragging.value = false;
  window.removeEventListener('pointermove', onDragPointerMove);
  window.removeEventListener('pointerup', onDragPointerUp);
  window.removeEventListener('pointercancel', onDragPointerUp);
}

function onHandleKeydown(event) {
  const step = event.shiftKey ? 24 : 8;
  let dx = 0;
  let dy = 0;
  if (event.key === 'ArrowLeft') dx = -step;
  else if (event.key === 'ArrowRight') dx = step;
  else if (event.key === 'ArrowUp') dy = -step;
  else if (event.key === 'ArrowDown') dy = step;
  else return;

  event.preventDefault();
  if (!dockRef.value) return;
  hasUserDragged.value = true;
  const rect = dockRef.value.getBoundingClientRect();
  const clamped = clampDockPosition(
    posX.value + dx,
    posY.value + dy,
    rect.width,
    rect.height,
    window.innerWidth,
    window.innerHeight,
    safeZone.value,
  );
  posX.value = clamped.x;
  posY.value = clamped.y;
  if (openMenu.value) {
    nextTick(() => {
      updateDropdownPosition();
    });
  }
}

function onWindowPointerDown(event) {
  if (!openMenu.value || !dockRef.value) return;
  if (event.target?.closest?.('.is-docked-subbar, .kid-flyout-bar')) return;
  if (!dockRef.value.contains(event.target)) {
    closeMenus();
  }
}

function onWindowKeydown(event) {
  if (event.key !== 'Escape') return;
  if (openMenu.value) {
    closeMenus();
  }
}

function onWindowResize() {
  if (!props.visible) return;
  if (!hasUserDragged.value) {
    applyInitialPosition();
  } else {
    clampCurrentDockPosition();
  }
  if (openMenu.value) {
    updateDropdownPosition();
    if (activeSubmenuId.value) {
      updateSubmenuPosition();
    }
  }
}

function onStageActionStart() {
  if (!props.visible || !props.autoCloseDrawerOnStageAction) return;
  closeMenus();
  if (hasActiveDrawer.value) {
    emit('close-drawer', props.activeDrawerId);
  }
}

watch(
  () => props.visible,
  (isVisible) => {
    if (!isVisible) {
      closeMenus();
      return;
    }
    nextTick(() => {
      if (!hasUserDragged.value) {
        applyInitialPosition();
      } else {
        clampCurrentDockPosition();
      }
    });
  },
);

watch(
  () => props.initialPosition,
  () => {
    hasUserDragged.value = false;
    nextTick(() => {
      applyInitialPosition();
    });
  },
);

watch(
  () => [props.initialX, props.initialY],
  ([nextX, nextY]) => {
    posX.value = nextX;
    posY.value = nextY;
    nextTick(() => {
      clampCurrentDockPosition();
    });
  },
);

onMounted(() => {
  window.addEventListener('pointerdown', onWindowPointerDown, true);
  window.addEventListener('keydown', onWindowKeydown);
  window.addEventListener('resize', onWindowResize);
  window.addEventListener(STAGE_ACTION_EVENT, onStageActionStart);
  if (props.visible) {
    nextTick(() => {
      hasUserDragged.value = false;
      applyInitialPosition();
    });
  }
});

onBeforeUnmount(() => {
  onDragPointerUp();
  window.removeEventListener('pointerdown', onWindowPointerDown, true);
  window.removeEventListener('keydown', onWindowKeydown);
  window.removeEventListener('resize', onWindowResize);
  window.removeEventListener(STAGE_ACTION_EVENT, onStageActionStart);
});

defineExpose({
  closeMenus,
  closeActiveDrawer,
});
</script>

<style scoped>
.am-child-floating-dock {
  position: fixed;
  z-index: 1200;
  display: inline-flex;
  flex-direction: column;
  gap: 4px;
  padding: 4px;
  width: 219px;
  min-width: 219px;
  max-width: min(219px, calc(100vw - 16px));
  background-color: #C0C0C0;
  color: var(--am-text-primary, #111111);
  font-family: var(--am-font-family, 'Chicago', 'Geneva', 'Charcoal', sans-serif);
  font-size: var(--am-font-size-base, 14px);
  -webkit-font-smoothing: var(--am-font-smoothing, none);
  border: 2px solid;
  border-color: #FFFFFF #5A5A5A #5A5A5A #FFFFFF;
  border-radius: var(--am-radius-panel, 0px);
  box-shadow: var(--am-shadow-window, 3px 3px 0px rgba(0, 0, 0, 0.35));
  user-select: none;
  box-sizing: border-box;
}

.am-child-floating-dock.is-dragging {
  cursor: grabbing;
}

/* Barra Titolo Superiore BeOS (font Chicago nitido, font-synthesis: none) */
.am-cfb-titlebar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  width: 100%;
  max-width: 100%;
  height: 26px;
  min-height: 26px;
  padding: 0 8px;
  line-height: 1;
  border: 1px solid #3A3A3A;
  box-shadow: inset 1px 1px 0 rgba(255, 255, 255, 0.45);
  font-family: 'Chicago', var(--am-font-family, 'Geneva', 'Charcoal', sans-serif);
  font-synthesis: none;
  cursor: grab;
  touch-action: none;
  box-sizing: border-box;
  overflow: hidden;
}

.am-cfb-titlebar:active {
  cursor: grabbing;
}

.am-cfb-titlebar.is-author-bar {
  background: #FFD800;
  color: #111111;
}

.am-cfb-titlebar.is-studio-bar {
  height: 26px;
  min-height: 26px;
  padding: 0 8px;
  line-height: 1;
  background: #FFD800;
  color: #111111;
}

.am-cfb-titlebar-icon,
.am-cfb-titlebar-studio-mod-icon {
  width: 16px;
  height: 16px;
  object-fit: contain;
  flex-shrink: 0;
  pointer-events: none;
}

/* Quadratino chiusura BeOS: 12x12 visibile, area hit 24x24 */
.am-cfb-studio-left-icon {
  position: relative;
  width: 12px;
  height: 12px;
  min-width: 12px;
  padding: 0;
  margin: 0;
  background-color: #FFD800;
  border: 1px solid #1A1A1A;
  box-shadow: inset 1px 1px 0 #FFF394, inset -1px -1px 0 #8A7300;
  box-sizing: border-box;
  flex-shrink: 0;
  cursor: pointer;
}

.am-cfb-studio-left-icon::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 24px;
  height: 24px;
  transform: translate(-50%, -50%);
}

.am-cfb-studio-left-icon:active {
  background-color: #8A7300;
}

.am-cfb-titlebar-center {
  flex: 1 1 auto;
  min-width: 0;
  display: inline-flex;
  align-items: center;
  justify-content: flex-start;
  text-align: left;
  gap: 5px;
  overflow: hidden;
}

.am-cfb-titlebar-text {
  flex: 1 1 auto;
  min-width: 0;
  font-family: 'Chicago', 'Apple Chicago', 'Geneva', sans-serif;
  font-size: 13px;
  font-weight: normal;
  font-synthesis: none;
  letter-spacing: 0.5px;
  -webkit-font-smoothing: none;
  line-height: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.am-cfb-status-dot {
  width: 10px;
  height: 10px;
  margin-left: auto;
  border-radius: 50%;
  border: 1px solid rgba(0, 0, 0, 0.45);
  box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.4);
  flex-shrink: 0;
}

.am-cfb-status-dot.is-pulsing {
  box-shadow:
    inset 1px 1px 0 rgba(255, 255, 255, 0.8),
    0 0 6px rgba(255, 216, 0, 0.9);
}

/* 4 Bottoni Perfettamente Quadrati BeOS (Solo Icona, Zero Testo) */
.am-cfb-buttons {
  display: grid;
  grid-template-columns: repeat(4, 48px);
  gap: 5px;
}

.am-cfb-btn {
  position: relative;
  width: 48px;
  height: 48px;
  aspect-ratio: 1 / 1;
  padding: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background-color: #C0C0C0;
  color: var(--am-text-primary, #111111);
  border: 2px solid;
  border-color: #FFFFFF #5A5A5A #5A5A5A #FFFFFF;
  border-radius: var(--am-radius-control, 0px);
  box-shadow:
    inset 1px 1px 0 #E6E6E6,
    inset -1px -1px 0 #808080;
  cursor: pointer;
  box-sizing: border-box;
}

.am-cfb-btn:hover {
  background-color: #D2D2D2;
}

.am-cfb-btn:active,
.am-cfb-btn.is-open {
  background-color: #A8A8A8;
  border-color: #5A5A5A #FFFFFF #FFFFFF #5A5A5A;
  box-shadow:
    inset 1px 1px 0 #787878,
    inset -1px -1px 0 #E6E6E6;
}

.am-cfb-btn:focus-visible,
.am-cfb-titlebar:focus-visible,
.am-cfb-item:focus-visible {
  outline: 2px solid var(--am-selection-bg, #336698);
  outline-offset: -2px;
}

.am-cfb-btn-icon {
  width: 32px;
  height: 32px;
  object-fit: contain;
  flex-shrink: 0;
  pointer-events: none;
}

.am-cfb-btn-tools.has-context {
  background-color: #DFDBB8;
}

.am-cfb-corner-indicator {
  position: absolute;
  top: 3px;
  right: 3px;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: var(--am-selection-bg, #336698);
  border: 1px solid #1A1A1A;
}

.am-cfb-corner-indicator.is-context {
  background-color: #FFD800;
  box-shadow: 0 0 5px rgba(255, 216, 0, 0.9);
}

/* Dropdown a singolo livello BeOS */
.am-cfb-dropdown {
  position: fixed;
  z-index: 1250;
  min-width: 220px;
  max-width: min(320px, calc(100vw - 16px));
  overflow-y: auto;
  padding: 4px;
  background-color: var(--am-bg-panel, #D8D8D8);
  border: 1px solid var(--am-border-outer, #4A4A4A);
  border-radius: var(--am-radius-panel, 0px);
  box-shadow:
    inset 1px 1px 0 var(--am-bevel-light, #FFFFFF),
    inset -1px -1px 0 var(--am-bevel-dark, #787878),
    var(--am-shadow-window, 3px 3px 0px rgba(0, 0, 0, 0.35));
  display: flex;
  flex-direction: column;
  gap: 2px;
  box-sizing: border-box;
}

.am-cfb-dropdown-context-banner {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 5px 8px;
  margin-bottom: 2px;
  background-color: var(--am-tab-accent-light, #FFF394);
  color: #111111;
  font-size: var(--am-font-size-xs, 12px);
  font-weight: 700;
  border: 1px solid var(--am-tab-accent-dark, #8A7300);
}

.am-cfb-context-dot {
  width: 8px;
  height: 8px;
  background-color: var(--am-tab-accent, #FFD800);
  border: 1px solid var(--am-tab-accent-dark, #8A7300);
  flex-shrink: 0;
}

.am-cfb-item {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  min-height: 36px;
  padding: 5px 10px;
  background-color: transparent;
  color: var(--am-text-primary, #111111);
  font-family: inherit;
  font-size: var(--am-font-size-base, 14px);
  font-weight: 600;
  text-align: left;
  border: 1px solid transparent;
  border-radius: var(--am-radius-control, 0px);
  cursor: pointer;
  box-sizing: border-box;
}

.am-cfb-item:hover {
  background-color: var(--am-selection-bg, #336698);
  color: var(--am-selection-fg, #FFFFFF);
}

.am-cfb-item.is-contextual {
  background-color: #F7F1C2;
  border-left: 3px solid var(--am-tab-accent-dark, #8A7300);
}

.am-cfb-item.is-contextual:hover {
  background-color: var(--am-selection-bg, #336698);
  color: var(--am-selection-fg, #FFFFFF);
}

.am-cfb-item.is-active {
  background-color: var(--am-selection-bg, #336698);
  color: var(--am-selection-fg, #FFFFFF);
  border-color: #1E3A5F;
}

.am-cfb-item-icon-wrap {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  flex-shrink: 0;
}

.am-cfb-submenu {
  z-index: 1260;
}

.am-cfb-item.is-disabled {
  opacity: 0.48;
  cursor: not-allowed;
}

.am-cfb-item.is-disabled:hover {
  background-color: transparent;
  color: var(--am-text-primary, #111111);
}

.am-cfb-item.is-danger {
  color: #AA0000;
}

.am-cfb-item.is-danger:hover:not(.is-disabled) {
  background-color: #AA0000;
  color: #FFFFFF;
}

.am-cfb-item-svg {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
}

.am-cfb-item-svg :deep(svg) {
  width: 18px;
  height: 18px;
  display: block;
}

.am-cfb-item-icon {
  width: 20px;
  height: 20px;
  object-fit: contain;
}

.am-cfb-item-glyph {
  font-size: 16px;
  line-height: 1;
}

.am-cfb-item-label {
  flex: 1 1 auto;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.am-cfb-item-badge {
  display: inline-flex;
  align-items: center;
  padding: 1px 6px;
  background-color: var(--am-tab-accent, #FFD800);
  color: #111111;
  font-size: 11px;
  font-weight: 700;
  border: 1px solid var(--am-tab-accent-dark, #8A7300);
  flex-shrink: 0;
}

.am-cfb-item-check {
  font-size: 11px;
  line-height: 1;
  flex-shrink: 0;
}

.am-cfb-separator {
  height: 0;
  margin: 3px 4px;
  border-top: 1px solid var(--am-bevel-dark, #787878);
  border-bottom: 1px solid var(--am-bevel-light, #FFFFFF);
}

.am-cfb-empty {
  padding: 8px 10px;
  color: var(--am-text-muted, #666666);
  font-size: var(--am-font-size-xs, 12px);
}
</style>
