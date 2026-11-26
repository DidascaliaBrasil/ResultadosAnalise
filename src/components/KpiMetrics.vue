<template>
  <section class="grid-kpi">
    <!-- Card 1: Sujeitos Válidos -->
    <div class="glass-card kpi-card">
      <div class="kpi-top-row">
        <span class="kpi-label">{{ t('kpi.validSubjects') }}</span>
        <div class="kpi-icon-pill" style="color: #818cf8; background: rgba(99, 102, 241, 0.15);">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
        </div>
      </div>
      <div class="kpi-main-val mono">{{ summary.totalValidParticipants }}</div>
      <div class="visual-progress-track">
        <div
          class="visual-progress-fill"
          :style="{
            width: summary.totalValidParticipants > 0 ? '100%' : '0%',
            background: 'linear-gradient(90deg, #6366f1, #8b5cf6)'
          }"
        ></div>
      </div>
      <div class="kpi-bottom-tags">
        <span v-for="p in validParticipants" :key="p.code" class="micro-tag mono">{{ p.code }}</span>
        <span v-if="validParticipants.length === 0" class="text-xs text-muted">{{ t('kpi.noSubjects') }}</span>
      </div>
    </div>

    <!-- Card 2: Sessões em VR -->
    <div class="glass-card kpi-card">
      <div class="kpi-top-row">
        <span class="kpi-label">{{ t('kpi.vrSessions') }}</span>
        <div class="kpi-icon-pill" style="color: #c084fc; background: rgba(139, 92, 246, 0.15);">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
        </div>
      </div>
      <div class="kpi-main-val mono">{{ summary.totalFilteredSessions }}</div>
      <div class="visual-progress-track split">
        <div class="visual-progress-fill" :style="{ width: teaSessionPct + '%', background: '#a855f7' }"></div>
        <div class="visual-progress-fill" :style="{ width: tdahSessionPct + '%', background: '#06b6d4' }"></div>
      </div>
      <div class="kpi-bottom-tags space-between">
        <span class="badge badge-tea">{{ teaStats?.sessionCount || 0 }} {{ t('kpi.teaShort') }}</span>
        <span class="badge badge-tdah">{{ tdahStats?.sessionCount || 0 }} {{ t('kpi.tdahShort') }}</span>
      </div>
    </div>

    <!-- Card 3: Ações Pedagógicas -->
    <div class="glass-card kpi-card">
      <div class="kpi-top-row">
        <span class="kpi-label">{{ t('kpi.pedagogicalActions') }}</span>
        <div class="kpi-icon-pill" style="color: #34d399; background: rgba(16, 185, 129, 0.15);">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
        </div>
      </div>
      <div class="kpi-main-val mono">{{ summary.totalValidIntents }}</div>
      <div class="visual-progress-track split">
        <div class="visual-progress-fill" :style="{ width: teaIntentPct + '%', background: '#a855f7' }"></div>
        <div class="visual-progress-fill" :style="{ width: tdahIntentPct + '%', background: '#06b6d4' }"></div>
      </div>
      <div class="kpi-bottom-tags space-between">
        <span class="text-xs font-bold" style="color: #c084fc;">{{ t('kpi.teaShort') }}: {{ teaStats?.totalIntents || 0 }} ({{ teaIntentPct }}%)</span>
        <span class="text-xs font-bold" style="color: #22d3ee;">{{ t('kpi.tdahShort') }}: {{ tdahStats?.totalIntents || 0 }} ({{ tdahIntentPct }}%)</span>
      </div>
    </div>

    <!-- Card 4: Tempo em Simulação -->
    <div class="glass-card kpi-card">
      <div class="kpi-top-row">
        <span class="kpi-label">{{ t('kpi.simulationTime') }}</span>
        <div class="kpi-icon-pill" style="color: #22d3ee; background: rgba(6, 182, 212, 0.15);">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
        </div>
      </div>
      <div class="kpi-main-val mono">{{ totalMinutesFormatted }}</div>
      <div class="visual-progress-track">
        <div
          class="visual-progress-fill"
          :style="{
            width: summary.totalValidDurationSec > 0 ? '100%' : '0%',
            background: 'linear-gradient(90deg, #06b6d4, #10b981)'
          }"
        ></div>
      </div>
      <div class="kpi-bottom-tags space-between">
        <span class="text-xs text-muted">{{ t('kpi.meanPerSession', { min: meanSessionMinutes }) }}</span>
        <span class="micro-tag mono">{{ summary.totalValidDurationSec }}s</span>
      </div>
    </div>

    <!-- Card 5: Cadência de Ações -->
    <div class="glass-card kpi-card">
      <div class="kpi-top-row">
        <span class="kpi-label">{{ t('kpi.actionCadence') }}</span>
        <div class="kpi-icon-pill" style="color: #fbbf24; background: rgba(245, 158, 11, 0.15);">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
        </div>
      </div>
      <div class="kpi-main-val mono">{{ summary.overallMeanRatePerMinute }} <small class="text-xs text-muted">{{ t('kpi.perMin') }}</small></div>
      <div class="visual-progress-track">
        <div class="visual-progress-fill" :style="{ width: cadenceBarWidth + '%', background: '#f59e0b' }"></div>
      </div>
      <div class="kpi-bottom-tags space-between">
        <span class="text-xs font-bold" style="color: #c084fc;">{{ t('kpi.teaShort') }}: {{ teaStats?.meanRatePerMinute || 0 }}/m</span>
        <span class="text-xs font-bold" style="color: #22d3ee;">{{ t('kpi.tdahShort') }}: {{ tdahStats?.meanRatePerMinute || 0 }}/m</span>
      </div>
    </div>

    <!-- Card 6: Amostra Limpa -->
    <div class="glass-card kpi-card">
      <div class="kpi-top-row">
        <span class="kpi-label">{{ t('kpi.cleanSample') }}</span>
        <div class="kpi-icon-pill" style="color: #34d399; background: rgba(16, 185, 129, 0.15);">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
        </div>
      </div>
      <div class="kpi-main-val mono">{{ validPercentage }}%</div>
      <div class="visual-progress-track">
        <div class="visual-progress-fill" :style="{ width: validPercentage + '%', background: '#10b981' }"></div>
      </div>
      <div class="kpi-bottom-tags space-between">
        <span class="badge badge-valid">{{ t('kpi.validCount', { count: summary.totalValidSessions }) }}</span>
        <span class="badge badge-discarded">{{ t('kpi.discardedCount', { count: summary.totalDiscardedSessions }) }}</span>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue';
import { useI18n } from '../utils/i18n.js';

const props = defineProps({
  summary: {
    type: Object,
    required: true
  },
  teaStats: {
    type: Object,
    default: null
  },
  tdahStats: {
    type: Object,
    default: null
  },
  validParticipants: {
    type: Array,
    default: () => []
  }
});

const { t } = useI18n();

const totalMinutesFormatted = computed(() => {
  const min = (props.summary.totalValidDurationSec / 60).toFixed(1);
  return `${min} min`;
});

const meanSessionMinutes = computed(() => {
  if (!props.summary.totalFilteredSessions) return '0.0';
  const avgSec = props.summary.totalValidDurationSec / props.summary.totalFilteredSessions;
  return (avgSec / 60).toFixed(1);
});

const validPercentage = computed(() => {
  if (!props.summary.totalAllSessions) return 0;
  return Math.round((props.summary.totalValidSessions / props.summary.totalAllSessions) * 100);
});

const teaSessionPct = computed(() => {
  const tea = props.teaStats?.sessionCount || 0;
  const tdah = props.tdahStats?.sessionCount || 0;
  const total = tea + tdah;
  if (!total) return 0;
  return Math.round((tea / total) * 100);
});

const tdahSessionPct = computed(() => {
  const tea = props.teaStats?.sessionCount || 0;
  const tdah = props.tdahStats?.sessionCount || 0;
  if (tea + tdah === 0) return 0;
  return 100 - teaSessionPct.value;
});

const teaIntentPct = computed(() => {
  const tea = props.teaStats?.totalIntents || 0;
  const tdah = props.tdahStats?.totalIntents || 0;
  const total = tea + tdah;
  if (!total) return 0;
  return Math.round((tea / total) * 100);
});

const tdahIntentPct = computed(() => {
  const tea = props.teaStats?.totalIntents || 0;
  const tdah = props.tdahStats?.totalIntents || 0;
  if (tea + tdah === 0) return 0;
  return 100 - teaIntentPct.value;
});

const cadenceBarWidth = computed(() => {
  const rate = props.summary.overallMeanRatePerMinute || 0;
  return Math.min(100, Math.round((rate / 5) * 100));
});
</script>

<style scoped>
.kpi-card {
  display: flex;
  flex-direction: column;
  padding: 1.25rem 1.35rem;
  background: var(--bg-card);
  position: relative;
  overflow: hidden;
}

.kpi-top-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
}

.kpi-label {
  font-size: 0.75rem;
  font-weight: 750;
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.kpi-icon-pill {
  width: 28px;
  height: 28px;
  border-radius: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.kpi-main-val {
  font-size: 1.85rem;
  font-weight: 800;
  color: var(--text-primary);
  margin: 0.45rem 0 0.55rem 0;
  line-height: 1.05;
}

.visual-progress-track {
  width: 100%;
  height: 6px;
  border-radius: 3px;
  background: var(--bg-subtle);
  overflow: hidden;
  margin-bottom: 0.75rem;
}

.visual-progress-track.split {
  display: flex;
}

.visual-progress-fill {
  height: 100%;
  border-radius: 3px;
  transition: width 0.5s ease;
}

.kpi-bottom-tags {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  flex-wrap: wrap;
}

.kpi-bottom-tags.space-between {
  justify-content: space-between;
}

.micro-tag {
  background: var(--bg-subtle);
  color: var(--text-primary);
  padding: 0.15rem 0.45rem;
  border-radius: 0.35rem;
  font-size: 0.7rem;
  font-weight: 600;
  border: 1px solid var(--border-color);
}

.text-xs {
  font-size: 0.725rem;
}

.font-bold {
  font-weight: 700;
}
</style>
