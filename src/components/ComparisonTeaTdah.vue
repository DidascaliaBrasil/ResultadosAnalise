<template>
  <div class="comparison-page">
    <!-- 4 Indicadores Visuais Dinâmicos -->
    <div class="grid-kpi">
      <!-- Indicador 1: Gestão Disciplinar -->
      <div class="glass-card glance-card">
        <span class="glance-label">{{ t('comparison.disciplineTitle') }}</span>
        <div class="glance-values">
          <span class="val-tea mono">{{ disciplineTea }}</span>
          <span class="vs-text">{{ t('comparison.vs') }}</span>
          <span class="val-tdah mono">{{ disciplineTdah }}</span>
        </div>
        <div class="dual-bar-track">
          <div class="dual-bar-tea" :style="{ width: getSplitPct(disciplineTea, disciplineTdah).tea + '%' }"></div>
          <div class="dual-bar-tdah" :style="{ width: getSplitPct(disciplineTea, disciplineTdah).tdah + '%' }"></div>
        </div>
        <div class="glance-badge-row">
          <span class="badge" :class="getDiffBadgeClass(disciplineTea, disciplineTdah)">
            {{ getDiffLabel(disciplineTea, disciplineTdah) }}
          </span>
          <span class="text-xs text-muted">{{ t('comparison.disciplineHint') }}</span>
        </div>
      </div>

      <!-- Indicador 2: Mediação e Conflito -->
      <div class="glass-card glance-card">
        <span class="glance-label">{{ t('comparison.mediationTitle') }}</span>
        <div class="glance-values">
          <span class="val-tea mono">{{ mediationTea }}</span>
          <span class="vs-text">{{ t('comparison.vs') }}</span>
          <span class="val-tdah mono">{{ mediationTdah }}</span>
        </div>
        <div class="dual-bar-track">
          <div class="dual-bar-tea" :style="{ width: getSplitPct(mediationTea, mediationTdah).tea + '%' }"></div>
          <div class="dual-bar-tdah" :style="{ width: getSplitPct(mediationTea, mediationTdah).tdah + '%' }"></div>
        </div>
        <div class="glance-badge-row">
          <span class="badge" :class="getDiffBadgeClass(mediationTea, mediationTdah)">
            {{ getDiffLabel(mediationTea, mediationTdah) }}
          </span>
          <span class="text-xs text-muted">{{ t('comparison.mediationHint') }}</span>
        </div>
      </div>

      <!-- Indicador 3: Tempo Médio em Sala -->
      <div class="glass-card glance-card">
        <span class="glance-label">{{ t('comparison.avgTimeTitle') }}</span>
        <div class="glance-values">
          <span class="val-tea mono">{{ Math.round(meanDurTea) }}s</span>
          <span class="vs-text">{{ t('comparison.vs') }}</span>
          <span class="val-tdah mono">{{ Math.round(meanDurTdah) }}s</span>
        </div>
        <div class="dual-bar-track">
          <div class="dual-bar-tea" :style="{ width: getSplitPct(meanDurTea, meanDurTdah).tea + '%' }"></div>
          <div class="dual-bar-tdah" :style="{ width: getSplitPct(meanDurTea, meanDurTdah).tdah + '%' }"></div>
        </div>
        <div class="glance-badge-row">
          <span class="badge" :class="getDiffBadgeClass(meanDurTea, meanDurTdah)">
            {{ getTimeDiffLabel(meanDurTea, meanDurTdah) }}
          </span>
          <span class="text-xs text-muted">{{ t('comparison.avgTimeHint') }}</span>
        </div>
      </div>

      <!-- Indicador 4: Reforço Positivo -->
      <div class="glass-card glance-card">
        <span class="glance-label">{{ t('comparison.reinforcementTitle') }}</span>
        <div class="glance-values">
          <span class="val-tea mono">{{ reinfTea }}</span>
          <span class="vs-text">{{ t('comparison.vs') }}</span>
          <span class="val-tdah mono">{{ reinfTdah }}</span>
        </div>
        <div class="dual-bar-track">
          <div class="dual-bar-tea" :style="{ width: getSplitPct(reinfTea, reinfTdah).tea + '%' }"></div>
          <div class="dual-bar-tdah" :style="{ width: getSplitPct(reinfTea, reinfTdah).tdah + '%' }"></div>
        </div>
        <div class="glance-badge-row">
          <span class="badge" :class="getDiffBadgeClass(reinfTea, reinfTdah)">
            {{ getDiffLabel(reinfTea, reinfTdah) }}
          </span>
          <span class="text-xs text-muted">{{ t('comparison.reinforcementHint') }}</span>
        </div>
      </div>
    </div>

    <!-- Seção Dinâmica: Quais Intents Fizeram a Diferença -->
    <div class="glass-card intent-divergence-card">
      <div class="divergence-header">
        <div>
          <h3 class="card-title">{{ t('comparison.divergenceTitle') }}</h3>
          <span class="card-subtitle">{{ t('comparison.divergenceSubtitle') }}</span>
        </div>
      </div>

      <div class="grid-2col" style="margin-top: 1.5rem; margin-bottom: 0;">
        <!-- Coluna: Exclusivas do TEA -->
        <div class="divergence-col tea-box">
          <div class="col-header-pill tea-header">
            <span class="badge badge-tea">🟣 {{ t('comparison.exclusiveTeaHeader') }}</span>
          </div>
          <div class="exclusive-intents-list">
            <div v-for="item in exclusiveTeaIntents" :key="item.key" class="exclusive-intent-item">
              <div class="intent-meta">
                <strong>{{ getIntentLabel(item.key, locale) }}</strong>
                <span class="mono text-muted text-xs">{{ item.key }}</span>
              </div>
              <span class="intent-qty-tag mono tea-qty">
                {{ item.teaCount }} {{ item.teaCount === 1 ? t('comparison.occurrenceSingular') : t('comparison.occurrencePlural') }}
              </span>
            </div>
            <div v-if="exclusiveTeaIntents.length === 0" class="empty-exclusive text-muted text-xs">
              {{ t('comparison.noExclusiveTea') }}
            </div>
          </div>
        </div>

        <!-- Coluna: Exclusivas do TDAH -->
        <div class="divergence-col tdah-box">
          <div class="col-header-pill tdah-header">
            <span class="badge badge-tdah">🔵 {{ t('comparison.exclusiveTdahHeader') }}</span>
          </div>
          <div class="exclusive-intents-list">
            <div v-for="item in exclusiveTdahIntents" :key="item.key" class="exclusive-intent-item">
              <div class="intent-meta">
                <strong>{{ getIntentLabel(item.key, locale) }}</strong>
                <span class="mono text-muted text-xs">{{ item.key }}</span>
              </div>
              <span class="intent-qty-tag mono tdah-qty">
                {{ item.tdahCount }} {{ item.tdahCount === 1 ? t('comparison.occurrenceSingular') : t('comparison.occurrencePlural') }}
              </span>
            </div>
            <div v-if="exclusiveTdahIntents.length === 0" class="empty-exclusive text-muted text-xs">
              {{ t('comparison.noExclusiveTdah') }}
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Área de Gráficos: Radar e Barras Agrupadas -->
    <div class="grid-2col">
      <!-- Radar das 5 Dimensões -->
      <div class="glass-card">
        <div class="card-head">
          <h3 class="card-title">{{ t('comparison.radarTitle') }}</h3>
          <span class="card-subtitle">{{ t('comparison.radarSubtitle') }}</span>
        </div>
        <div class="chart-container">
          <canvas ref="radarCanvas"></canvas>
        </div>
      </div>

      <!-- Barras Pareadas por Professor -->
      <div class="glass-card">
        <div class="card-head">
          <h3 class="card-title">{{ t('comparison.barsTitle') }}</h3>
          <span class="card-subtitle">{{ t('comparison.barsSubtitle') }}</span>
        </div>
        <div class="chart-container">
          <canvas ref="barCanvas"></canvas>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch, nextTick } from 'vue';
import { Chart, registerables } from 'chart.js';
import { DIMENSIONS, getDimensionName, getIntentLabel } from '../utils/taxonomy.js';
import { useI18n } from '../utils/i18n.js';

Chart.register(...registerables);

const props = defineProps({
  teaStats: {
    type: Object,
    required: true
  },
  tdahStats: {
    type: Object,
    required: true
  },
  validParticipants: {
    type: Array,
    required: true
  },
  intentComparison: {
    type: Array,
    default: () => []
  }
});

const { locale, t } = useI18n();

const radarCanvas = ref(null);
const barCanvas = ref(null);
let radarChartInstance = null;
let barChartInstance = null;

const disciplineTea = computed(() => props.teaStats?.dimensionTotals?.GESTAO_DISCIPLINAR || 0);
const disciplineTdah = computed(() => props.tdahStats?.dimensionTotals?.GESTAO_DISCIPLINAR || 0);

const mediationTea = computed(() => props.teaStats?.dimensionTotals?.MEDIACAO_CONFLITO || 0);
const mediationTdah = computed(() => props.tdahStats?.dimensionTotals?.MEDIACAO_CONFLITO || 0);

const meanDurTea = computed(() => props.teaStats?.meanDurationSec || 0);
const meanDurTdah = computed(() => props.tdahStats?.meanDurationSec || 0);

const reinfTea = computed(() => props.teaStats?.dimensionTotals?.REFORCO_APOIO || 0);
const reinfTdah = computed(() => props.tdahStats?.dimensionTotals?.REFORCO_APOIO || 0);

const exclusiveTeaIntents = computed(() => props.intentComparison.filter(i => i.isExclusiveTea));
const exclusiveTdahIntents = computed(() => props.intentComparison.filter(i => i.isExclusiveTdah));

function getSplitPct(tea, tdah) {
  const total = tea + tdah;
  if (total === 0) return { tea: 50, tdah: 50 };
  const teaPct = Math.round((tea / total) * 100);
  return { tea: teaPct, tdah: 100 - teaPct };
}

function getDiffBadgeClass(tea, tdah) {
  if (tea === 0 && tdah === 0) return 'badge-subtle';
  if (tea === tdah) return 'badge-subtle';
  return tea > tdah ? 'badge-tea' : 'badge-tdah';
}

function getDiffLabel(tea, tdah) {
  if (tea === 0 && tdah === 0) return t('comparison.noData');
  if (tea === tdah) return t('comparison.balanced');
  if (tea > tdah) {
    const pct = Math.round(((tea - tdah) / (tdah || 1)) * 100);
    return t('comparison.moreInTea', { pct });
  }
  const pct = Math.round(((tdah - tea) / (tea || 1)) * 100);
  return t('comparison.moreInTdah', { pct });
}

function getTimeDiffLabel(tea, tdah) {
  if (tea === 0 && tdah === 0) return t('comparison.noData');
  if (Math.round(tea) === Math.round(tdah)) return t('comparison.balanced');
  if (tdah > tea) {
    const pct = Math.round(((tdah - tea) / (tea || 1)) * 100);
    return t('comparison.longerInTdah', { pct });
  }
  const pct = Math.round(((tea - tdah) / (tdah || 1)) * 100);
  return t('comparison.longerInTea', { pct });
}

function renderCharts() {
  nextTick(() => {
    renderRadar();
    renderBars();
  });
}

function renderRadar() {
  if (!radarCanvas.value) return;
  if (radarChartInstance) radarChartInstance.destroy();

  const isSmall = typeof window !== 'undefined' && window.innerWidth <= 480;
  const labels = Object.values(DIMENSIONS).map(d => getDimensionName(d.id, locale.value, true));
  const teaData = Object.values(DIMENSIONS).map(d => props.teaStats?.dimensionTotals?.[d.id] || 0);
  const tdahData = Object.values(DIMENSIONS).map(d => props.tdahStats?.dimensionTotals?.[d.id] || 0);

  radarChartInstance = new Chart(radarCanvas.value, {
    type: 'radar',
    data: {
      labels,
      datasets: [
        {
          label: t('comparison.teaDatasetLabel'),
          data: teaData,
          fill: true,
          backgroundColor: 'rgba(168, 85, 247, 0.25)',
          borderColor: '#a855f7',
          pointBackgroundColor: '#a855f7',
          pointBorderColor: '#fff',
          pointRadius: 4,
          borderWidth: 2.5
        },
        {
          label: t('comparison.tdahDatasetLabel'),
          data: tdahData,
          fill: true,
          backgroundColor: 'rgba(6, 182, 212, 0.25)',
          borderColor: '#06b6d4',
          pointBackgroundColor: '#06b6d4',
          pointBorderColor: '#fff',
          pointRadius: 4,
          borderWidth: 2.5
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        r: {
          angleLines: { color: 'rgba(255, 255, 255, 0.1)' },
          grid: { color: 'rgba(255, 255, 255, 0.1)' },
          pointLabels: {
            font: { size: isSmall ? 10 : 12, family: 'Plus Jakarta Sans', weight: '700' },
            color: '#94a3b8'
          },
          ticks: { backdropColor: 'transparent', color: '#64748b', stepSize: 3 }
        }
      },
      plugins: {
        legend: {
          position: 'top',
          labels: {
            color: '#94a3b8',
            font: { size: isSmall ? 11 : 12, family: 'Plus Jakarta Sans', weight: '700' }
          }
        }
      }
    }
  });
}

function renderBars() {
  if (!barCanvas.value) return;
  if (barChartInstance) barChartInstance.destroy();

  const isSmall = typeof window !== 'undefined' && window.innerWidth <= 480;
  const labels = props.validParticipants.map(p => t('comparison.profPrefix', { code: p.code }));
  const teaValues = props.validParticipants.map(p => p.byCondition.TEA?.totalIntents || 0);
  const tdahValues = props.validParticipants.map(p => p.byCondition.TDAH?.totalIntents || 0);

  barChartInstance = new Chart(barCanvas.value, {
    type: 'bar',
    data: {
      labels,
      datasets: [
        {
          label: t('comparison.teaIntentsLabel'),
          data: teaValues,
          backgroundColor: '#a855f7',
          borderRadius: 6
        },
        {
          label: t('comparison.tdahIntentsLabel'),
          data: tdahValues,
          backgroundColor: '#06b6d4',
          borderRadius: 6
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: {
          grid: { display: false },
          ticks: {
            color: '#94a3b8',
            font: { size: isSmall ? 10 : 12, family: 'Plus Jakarta Sans', weight: '700' }
          }
        },
        y: {
          grid: { color: 'rgba(255, 255, 255, 0.08)' },
          ticks: { color: '#64748b', stepSize: 4 }
        }
      },
      plugins: {
        legend: {
          position: 'top',
          labels: {
            color: '#94a3b8',
            font: { size: isSmall ? 11 : 12, family: 'Plus Jakarta Sans', weight: '700' }
          }
        }
      }
    }
  });
}

onMounted(() => {
  renderCharts();
});

watch(
  () => [props.teaStats, props.tdahStats, props.validParticipants, locale.value],
  () => {
    renderCharts();
  },
  { deep: true }
);
</script>

<style scoped>
.comparison-page {
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
}

.glance-card {
  padding: 1.5rem 1.65rem;
  display: flex;
  flex-direction: column;
}

.glance-label {
  font-size: 0.775rem;
  font-weight: 750;
  text-transform: uppercase;
  color: var(--text-secondary);
  letter-spacing: 0.03em;
}

.glance-values {
  display: flex;
  align-items: baseline;
  gap: 0.75rem;
  margin: 0.55rem 0 0.9rem 0;
  flex-wrap: wrap;
}

.val-tea {
  font-size: 1.75rem;
  font-weight: 800;
  color: #c084fc;
}

.val-tdah {
  font-size: 1.75rem;
  font-weight: 800;
  color: #22d3ee;
}

.vs-text {
  font-size: 0.85rem;
  color: var(--text-muted);
  font-weight: 600;
}

.dual-bar-track {
  height: 8px;
  background: var(--bg-subtle);
  border-radius: 4px;
  display: flex;
  overflow: hidden;
  margin-bottom: 1rem;
}

.dual-bar-tea {
  background: #a855f7;
  height: 100%;
  transition: width 0.4s ease;
}

.dual-bar-tdah {
  background: #06b6d4;
  height: 100%;
  transition: width 0.4s ease;
}

.glance-badge-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.intent-divergence-card {
  padding: 1.65rem 1.85rem;
}

.card-head {
  margin-bottom: 1.15rem;
}

.card-title {
  font-size: 1.12rem;
  font-weight: 800;
  color: var(--text-primary);
}

.card-subtitle {
  font-size: 0.84rem;
  color: var(--text-secondary);
  margin-top: 0.25rem;
  display: block;
}

.divergence-col {
  background: var(--bg-subtle);
  border: 1px solid var(--border-color);
  border-radius: 0.85rem;
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.divergence-col.tea-box {
  border-top: 4px solid #a855f7;
}

.divergence-col.tdah-box {
  border-top: 4px solid #06b6d4;
}

.exclusive-intents-list {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.exclusive-intent-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  padding: 0.75rem 1rem;
  border-radius: 0.65rem;
}

.intent-meta {
  display: flex;
  flex-direction: column;
}

.intent-meta strong {
  font-size: 0.875rem;
  color: var(--text-primary);
}

.intent-qty-tag {
  font-size: 0.775rem;
  font-weight: 700;
  padding: 0.25rem 0.65rem;
  border-radius: 0.45rem;
}

.tea-qty {
  background: rgba(168, 85, 247, 0.15);
  color: #c084fc;
}

.tdah-qty {
  background: rgba(6, 182, 212, 0.15);
  color: #22d3ee;
}

.empty-exclusive {
  padding: 0.75rem 0.5rem;
  font-style: italic;
}

.text-xs {
  font-size: 0.725rem;
}

@media (max-width: 768px) {
  .glance-card,
  .intent-divergence-card {
    padding: 1.2rem 1.1rem;
  }

  .divergence-col {
    padding: 1rem;
  }
}
</style>
