<template>
  <div class="app-layout" :class="{ 'sidebar-collapsed': isSidebarCollapsed }">
    <!-- Backdrop Mobile para o Drawer -->
    <transition name="fade">
      <div
        v-if="isMobileMenuOpen"
        class="sidebar-backdrop no-print"
        @click="closeMobileMenu"
      ></div>
    </transition>

    <!-- Menu Lateral (Desktop retrátil / Mobile off-canvas) -->
    <AppSidebar
      :current-tab="activeTab"
      :is-collapsed="isSidebarCollapsed"
      :is-mobile-open="isMobileMenuOpen"
      :participants-count="processedData.summary?.totalValidParticipants || 0"
      :sessions-count="processedData.summary?.totalFilteredSessions || 0"
      @update:tab="handleSelectTab"
      @toggle-collapse="isSidebarCollapsed = !isSidebarCollapsed"
      @close-mobile="closeMobileMenu"
    />

    <!-- Área Principal de Conteúdo -->
    <div class="app-main">
      <!-- TopBar com Menu Mobile, Título, Seletor de Idioma PT/ES e Exportação -->
      <AppTopBar
        :current-tab="activeTab"
        :is-light="isLight"
        @open-mobile-menu="isMobileMenuOpen = true"
        @toggle-theme="toggleTheme"
        @export-csv="handleExportAllCSV"
        @export-json="handleExportAllJSON"
        @load-custom-json="handleCustomJson"
      />

      <!-- Viewport Principal -->
      <div class="content-viewport">
        <!-- Barra de Filtros Reativa (Colapsável em Mobile) -->
        <FilterToolbar
          v-model:participant-code="filters.participantCode"
          v-model:condition="filters.condition"
          v-model:dimension="filters.dimension"
          :only-valid="filters.onlyValid"
          :participants="processedData.allValidParticipants"
          @toggle-validity="filters.onlyValid = !filters.onlyValid"
          @reset-filters="resetFilters"
        />

        <!-- Cards de Métricas Principais -->
        <KpiMetrics
          v-if="processedData.isValid"
          :summary="processedData.summary"
          :tea-stats="processedData.teaStats"
          :tdah-stats="processedData.tdahStats"
          :valid-participants="processedData.validParticipants"
        />

        <main>
          <transition name="fade" mode="out-in">
            <!-- Aba 1: Comparativo Experimental TEA vs TDAH -->
            <div v-if="activeTab === 'comparison'" key="comparison">
              <ComparisonTeaTdah
                v-if="processedData.teaStats && processedData.tdahStats"
                :tea-stats="processedData.teaStats"
                :tdah-stats="processedData.tdahStats"
                :valid-participants="processedData.validParticipants"
                :intent-comparison="processedData.intentComparison"
              />
            </div>

            <!-- Aba 2: Quais Intents Foram Utilizadas -->
            <div v-else-if="activeTab === 'intents'" key="intents">
              <IntentsDetailedComparison
                :intent-comparison="processedData.intentComparison"
              />
            </div>

            <!-- Aba 3: Perfil por Professor -->
            <div v-else-if="activeTab === 'profiles'" key="profiles">
              <ParticipantProfile
                :valid-participants="processedData.validParticipants"
              />
            </div>

            <!-- Aba 4: Linha do Tempo VR & Conflitos do Facilitador -->
            <div v-else-if="activeTab === 'timeline'" key="timeline">
              <SessionTimeline
                :sessions="processedData.filteredSessions"
              />
            </div>

            <!-- Aba 5: Tabela de Dados Completa & Exportação CSV -->
            <div v-else-if="activeTab === 'table'" key="table">
              <RawDataTable
                :sessions="processedData.filteredSessions"
              />
            </div>

            <!-- Aba 6: Auditoria Metodológica & Descartes -->
            <div v-else-if="activeTab === 'audit'" key="audit">
              <AuditInspector
                :audit-users="processedData.auditUsers"
                :discarded-sessions="processedData.discardedSessions"
                :summary="processedData.summary"
                :tea-stats="processedData.teaStats"
                :tdah-stats="processedData.tdahStats"
              />
            </div>
          </transition>
        </main>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onUnmounted } from 'vue';
import defaultRawData from './data/defaultData.json';
import { processResearchData } from './utils/dataProcessor.js';
import { exportSessionsToCSV, exportCleanedJSON } from './utils/exportUtils.js';
import { useI18n } from './utils/i18n.js';

import AppSidebar from './components/AppSidebar.vue';
import AppTopBar from './components/AppTopBar.vue';
import FilterToolbar from './components/FilterToolbar.vue';
import KpiMetrics from './components/KpiMetrics.vue';
import ComparisonTeaTdah from './components/ComparisonTeaTdah.vue';
import IntentsDetailedComparison from './components/IntentsDetailedComparison.vue';
import ParticipantProfile from './components/ParticipantProfile.vue';
import SessionTimeline from './components/SessionTimeline.vue';
import RawDataTable from './components/RawDataTable.vue';
import AuditInspector from './components/AuditInspector.vue';

const { locale, t } = useI18n();

const rawData = ref(defaultRawData);
const isLight = ref(false);
const activeTab = ref('comparison');
const isSidebarCollapsed = ref(false);
const isMobileMenuOpen = ref(false);

const filters = ref({
  condition: 'ALL',
  participantCode: 'ALL',
  dimension: 'ALL',
  onlyValid: true,
  search: ''
});

function handleSelectTab(tab) {
  activeTab.value = tab;
  isMobileMenuOpen.value = false;
}

function closeMobileMenu() {
  isMobileMenuOpen.value = false;
}

watch(isMobileMenuOpen, (open) => {
  if (typeof document !== 'undefined') {
    document.body.style.overflow = open ? 'hidden' : '';
  }
});

onUnmounted(() => {
  if (typeof document !== 'undefined') {
    document.body.style.overflow = '';
  }
});

function resetFilters() {
  filters.value = {
    condition: 'ALL',
    participantCode: 'ALL',
    dimension: 'ALL',
    onlyValid: true,
    search: ''
  };
}

const processedData = computed(() => {
  return processResearchData(rawData.value, filters.value);
});

function toggleTheme() {
  isLight.value = !isLight.value;
  if (isLight.value) {
    document.body.classList.add('theme-light');
  } else {
    document.body.classList.remove('theme-light');
  }
}

function handleExportAllCSV() {
  exportSessionsToCSV(processedData.value.filteredSessions, t('csv.defaultFilename'), locale.value);
}

function handleExportAllJSON() {
  exportCleanedJSON(processedData.value.filteredSessions, t('csv.jsonFilename'));
}

function handleCustomJson(newJson) {
  rawData.value = newJson;
}
</script>

<style scoped>
.app-layout {
  display: flex;
  min-height: 100vh;
  width: 100%;
}
</style>
