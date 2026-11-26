<template>
  <header class="app-topbar no-print">
    <div class="topbar-left">
      <!-- Botão Hambúrguer Mobile / Tablet -->
      <button
        class="btn-icon mobile-menu-btn"
        :title="t('nav.openMenu')"
        :aria-label="t('nav.openMenu')"
        @click="$emit('open-mobile-menu')"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="3" y1="6" x2="21" y2="6"></line>
          <line x1="3" y1="12" x2="21" y2="12"></line>
          <line x1="3" y1="18" x2="21" y2="18"></line>
        </svg>
      </button>

      <div class="view-indicator">
        <span class="view-title">{{ viewTitle }}</span>
      </div>
    </div>

    <!-- Ações e Controles -->
    <div class="topbar-right">
      <!-- Seletor de Idioma PT / ES -->
      <div class="lang-switcher" role="group" :aria-label="t('topbar.languageLabel')">
        <span class="lang-globe" aria-hidden="true">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="2" y1="12" x2="22" y2="12"></line>
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
          </svg>
        </span>
        <button
          type="button"
          class="lang-btn"
          :class="{ active: locale === 'pt' }"
          @click="setLocale('pt')"
        >
          PT
        </button>
        <button
          type="button"
          class="lang-btn"
          :class="{ active: locale === 'es' }"
          @click="setLocale('es')"
        >
          ES
        </button>
      </div>

      <!-- Menu de Exportação Animado (Dropdown) -->
      <div class="export-dropdown-wrapper" ref="exportDropdownRef">
        <button class="btn btn-primary btn-sm" @click="toggleExportMenu">
          <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          <span class="btn-text-responsive">{{ t('topbar.exportBtn') }}</span>
          <svg class="chevron-mini" :class="{ open: exportMenuOpen }" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
        </button>

        <transition name="fade">
          <div v-if="exportMenuOpen" class="dropdown-menu">
            <button class="dropdown-item" @click="selectExport('csv')">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
              {{ t('topbar.exportCsv') }}
            </button>
            <button class="dropdown-item" @click="selectExport('json')">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="8 17 12 21 16 17"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.88 18.09A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.29"/></svg>
              {{ t('topbar.exportJson') }}
            </button>
            <button class="dropdown-item" @click="selectExport('pdf')">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
              {{ t('topbar.exportPdf') }}
            </button>
          </div>
        </transition>
      </div>

      <!-- Importar JSON -->
      <label class="btn btn-secondary btn-sm upload-label" :title="t('topbar.uploadTitle')">
        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
        <span class="upload-text-responsive">{{ t('topbar.uploadJson') }}</span>
        <input type="file" accept=".json" @change="onFileChange" style="display: none;" />
      </label>

      <!-- Alternador de Tema -->
      <button class="btn-icon" :title="isLight ? t('topbar.themeDark') : t('topbar.themeLight')" @click="$emit('toggle-theme')">
        <span v-if="isLight">🌙</span>
        <span v-else>☀️</span>
      </button>
    </div>
  </header>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { useI18n } from '../utils/i18n.js';

const props = defineProps({
  currentTab: {
    type: String,
    required: true
  },
  isLight: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits([
  'open-mobile-menu',
  'toggle-theme',
  'export-csv',
  'export-json',
  'load-custom-json'
]);

const { locale, setLocale, t } = useI18n();
const exportMenuOpen = ref(false);
const exportDropdownRef = ref(null);

const viewTitle = computed(() => t(`topbar.titles.${props.currentTab}`));

function toggleExportMenu() {
  exportMenuOpen.value = !exportMenuOpen.value;
}

function selectExport(type) {
  exportMenuOpen.value = false;
  if (type === 'csv') emit('export-csv');
  else if (type === 'json') emit('export-json');
  else if (type === 'pdf') window.print();
}

function handleClickOutside(event) {
  if (exportDropdownRef.value && !exportDropdownRef.value.contains(event.target)) {
    exportMenuOpen.value = false;
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside);
});

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside);
});

function onFileChange(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (event) => {
    try {
      const parsed = JSON.parse(event.target.result);
      emit('load-custom-json', parsed);
    } catch (err) {
      alert(t('topbar.uploadError', { message: err.message }));
    }
  };
  reader.readAsText(file);
}
</script>

<style scoped>
.topbar-left {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  min-width: 0;
  flex: 1 1 220px;
}

.mobile-menu-btn {
  display: none;
}

.view-indicator {
  display: flex;
  align-items: center;
  min-width: 0;
}

.view-title {
  font-size: 1.1rem;
  font-weight: 800;
  color: var(--text-primary);
  letter-spacing: -0.01em;
  line-height: 1.25;
}

.topbar-right {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  flex-wrap: wrap;
}

.lang-switcher {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  background: var(--bg-subtle);
  border: 1px solid var(--border-color);
  border-radius: 0.65rem;
  padding: 0.2rem 0.3rem;
  min-height: 36px;
}

.lang-globe {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--text-secondary);
  padding: 0 0.3rem;
}

.lang-btn {
  border: none;
  background: transparent;
  color: var(--text-secondary);
  font-size: 0.75rem;
  font-weight: 800;
  padding: 0.3rem 0.55rem;
  border-radius: 0.45rem;
  cursor: pointer;
  transition: all 0.2s ease;
  font-family: var(--font-mono);
}

.lang-btn:hover {
  color: var(--text-primary);
}

.lang-btn.active {
  background: var(--accent-primary);
  color: white;
  box-shadow: 0 2px 8px rgba(99, 102, 241, 0.35);
}

.export-dropdown-wrapper {
  position: relative;
}

.chevron-mini {
  transition: transform 0.2s ease;
}

.chevron-mini.open {
  transform: rotate(180deg);
}

@media (max-width: 1024px) {
  .mobile-menu-btn {
    display: inline-flex;
  }
}

@media (max-width: 768px) {
  .topbar-left {
    flex: 1 1 100%;
  }

  .view-title {
    font-size: 0.98rem;
  }

  .topbar-right {
    width: 100%;
    justify-content: space-between;
  }
}

@media (max-width: 480px) {
  .upload-text-responsive {
    display: none;
  }

  .upload-label {
    padding: 0.45rem 0.65rem;
  }
}
</style>
