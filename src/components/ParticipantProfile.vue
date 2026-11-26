<template>
  <div class="participant-page">
    <!-- Seletor Espaçoso dos Professores -->
    <div v-if="validParticipants.length > 0" class="glass-card teacher-selector-card">
      <span class="selector-heading">{{ t('profiles.selectTeacher') }}</span>
      <div class="teacher-pill-grid">
        <button
          v-for="p in validParticipants"
          :key="p.code"
          class="teacher-select-btn"
          :class="{ active: currentParticipant?.code === p.code }"
          @click="selectedCode = p.code"
        >
          <div class="teacher-avatar">
            <span>{{ p.code.substring(0, 2) }}</span>
          </div>
          <div class="teacher-info-text">
            <span class="teacher-id-label">{{ t('profiles.teacherTitle', { code: p.code }) }}</span>
            <span class="teacher-sub-meta mono">
              {{ t('profiles.actionsAndTime', { intents: p.totalIntents, min: (p.totalDurationSec / 60).toFixed(1) }) }}
            </span>
          </div>
          <div v-if="currentParticipant?.code === p.code" class="active-dot"></div>
        </button>
      </div>
    </div>

    <div v-else class="glass-card text-muted" style="text-align: center; padding: 2.5rem;">
      {{ t('profiles.emptyParticipants') }}
    </div>

    <!-- Perfil Visual do Professor Selecionado -->
    <div v-if="currentParticipant" class="profile-layout">
      <!-- Barra Rápida -->
      <div class="glass-card summary-metrics-bar">
        <div class="summary-meta-left">
          <div class="avatar-big">👨‍🏫</div>
          <div class="summary-title-wrap">
            <div class="teacher-title-row">
              <h2 class="teacher-name">{{ t('profiles.teacherTitle', { code: currentParticipant.code }) }}</h2>
              <span class="badge badge-valid">{{ t('profiles.validSubjectBadge') }}</span>
              <span class="badge" :style="{ background: archetypeInfo.badgeBg, color: archetypeInfo.badgeColor }">
                {{ archetypeInfo.shortTitle }}
              </span>
            </div>
            <p class="teacher-facilitator text-xs text-muted text-wrap-anywhere">
              {{ t('profiles.facilitatorAndEmail', { facilitator: currentParticipant.sessions[0]?.facilitadorNome || '-', email: currentParticipant.email || '-' }) }}
            </p>
          </div>
        </div>

        <div class="summary-kpis-right">
          <div class="sum-kpi">
            <span class="sum-label">{{ t('profiles.totalActions') }}</span>
            <span class="sum-val mono">{{ currentParticipant.totalIntents }}</span>
          </div>
          <div class="sum-kpi">
            <span class="sum-label">{{ t('profiles.immersiveTime') }}</span>
            <span class="sum-val mono">{{ (currentParticipant.totalDurationSec / 60).toFixed(1) }}m</span>
          </div>
          <div class="sum-kpi">
            <span class="sum-label">{{ t('profiles.avgCadence') }}</span>
            <span class="sum-val mono">{{ averageCadence }}/min</span>
          </div>
        </div>
      </div>

      <!-- Resumo Lado a Lado: TEA vs TDAH -->
      <div class="grid-2col">
        <!-- Coluna TEA -->
        <div class="glass-card session-box tea-border">
          <div class="session-box-header">
            <div>
              <span class="badge badge-tea">🟣 {{ t('profiles.teaSessionBadge') }}</span>
              <h3 class="session-box-title">{{ currentParticipant.byCondition.TEA?.roomName || t('profiles.noSessionRecorded') }}</h3>
            </div>
            <div v-if="currentParticipant.byCondition.TEA" class="session-time-pill mono">
              {{ currentParticipant.byCondition.TEA.duracaoSegundos }}s
              <small>({{ currentParticipant.byCondition.TEA.duracaoMinutos }}m)</small>
            </div>
          </div>

          <div class="session-big-stats">
            <div class="stat-pill-box">
              <span class="stat-pill-num mono">{{ currentParticipant.byCondition.TEA?.totalIntents || 0 }}</span>
              <span class="stat-pill-label">{{ t('profiles.actionsInTea') }}</span>
            </div>
            <div class="stat-pill-box">
              <span class="stat-pill-num mono">{{ currentParticipant.byCondition.TEA?.ratePerMinute || 0 }}</span>
              <span class="stat-pill-label">{{ t('profiles.actionsPerMin') }}</span>
            </div>
          </div>

          <div class="intents-summary-list">
            <span class="stack-label">
              {{ t('profiles.actionsUsedInRoom', { count: Object.keys(currentParticipant.byCondition.TEA?.intentsDetalhadas || {}).length }) }}
            </span>
            <div class="chips-flex">
              <span
                v-for="(count, intent) in (currentParticipant.byCondition.TEA?.intentsDetalhadas || {})"
                :key="intent"
                class="intent-badge-pill"
              >
                {{ getIntentLabel(intent, locale) }} <strong class="mono">&times;{{ count }}</strong>
              </span>
            </div>
          </div>
        </div>

        <!-- Coluna TDAH -->
        <div class="glass-card session-box tdah-border">
          <div class="session-box-header">
            <div>
              <span class="badge badge-tdah">🔵 {{ t('profiles.tdahSessionBadge') }}</span>
              <h3 class="session-box-title">{{ currentParticipant.byCondition.TDAH?.roomName || t('profiles.noSessionRecorded') }}</h3>
            </div>
            <div v-if="currentParticipant.byCondition.TDAH" class="session-time-pill mono">
              {{ currentParticipant.byCondition.TDAH.duracaoSegundos }}s
              <small>({{ currentParticipant.byCondition.TDAH.duracaoMinutos }}m)</small>
            </div>
          </div>

          <div class="session-big-stats">
            <div class="stat-pill-box">
              <span class="stat-pill-num mono">{{ currentParticipant.byCondition.TDAH?.totalIntents || 0 }}</span>
              <span class="stat-pill-label">{{ t('profiles.actionsInTdah') }}</span>
            </div>
            <div class="stat-pill-box">
              <span class="stat-pill-num mono">{{ currentParticipant.byCondition.TDAH?.ratePerMinute || 0 }}</span>
              <span class="stat-pill-label">{{ t('profiles.actionsPerMin') }}</span>
            </div>
          </div>

          <div class="intents-summary-list">
            <span class="stack-label">
              {{ t('profiles.actionsUsedInRoom', { count: Object.keys(currentParticipant.byCondition.TDAH?.intentsDetalhadas || {}).length }) }}
            </span>
            <div class="chips-flex">
              <span
                v-for="(count, intent) in (currentParticipant.byCondition.TDAH?.intentsDetalhadas || {})"
                :key="intent"
                class="intent-badge-pill"
              >
                {{ getIntentLabel(intent, locale) }} <strong class="mono">&times;{{ count }}</strong>
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- TABELA COMPARATIVA DE TODAS AS INTENTS DESTE PROFESSOR -->
      <div class="glass-card teacher-intents-table-card">
        <div class="card-head">
          <h3 class="card-title">{{ t('profiles.comparisonTitle', { code: currentParticipant.code }) }}</h3>
          <span class="card-subtitle">{{ t('profiles.comparisonSubtitle') }}</span>
        </div>

        <!-- Tabela Desktop -->
        <div class="data-table-wrapper desktop-only" style="margin-top: 1.25rem;">
          <table class="data-table">
            <thead>
              <tr>
                <th>{{ t('profiles.colIntent') }}</th>
                <th style="color: #c084fc;" class="text-right">{{ t('profiles.colInTea') }}</th>
                <th style="color: #22d3ee;" class="text-right">{{ t('profiles.colInTdah') }}</th>
                <th class="text-right">{{ t('profiles.colTotal') }}</th>
                <th>{{ t('profiles.colDifference') }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="item in teacherIntentComparison" :key="item.intent">
                <td class="font-bold">
                  {{ getIntentLabel(item.intent, locale) }}
                  <span class="mono text-muted text-xs">({{ item.intent }})</span>
                </td>
                <td class="mono font-bold text-right" style="color: #c084fc;">{{ item.teaCount }}</td>
                <td class="mono font-bold text-right" style="color: #22d3ee;">{{ item.tdahCount }}</td>
                <td class="mono font-bold text-right">{{ item.total }}</td>
                <td>
                  <span v-if="item.teaCount > 0 && item.tdahCount === 0" class="badge badge-tea">
                    🟣 {{ t('profiles.exclusiveTeaDiff', { count: item.teaCount }) }}
                  </span>
                  <span v-else-if="item.tdahCount > 0 && item.teaCount === 0" class="badge badge-tdah">
                    🔵 {{ t('profiles.exclusiveTdahDiff', { count: item.tdahCount }) }}
                  </span>
                  <span v-else-if="item.teaCount === item.tdahCount" class="badge badge-subtle">
                    {{ t('profiles.balancedDiff', { count: item.teaCount }) }}
                  </span>
                  <span v-else-if="item.teaCount > item.tdahCount" class="badge badge-tea">
                    {{ t('profiles.moreTeaDiff', { count: item.teaCount - item.tdahCount }) }}
                  </span>
                  <span v-else class="badge badge-tdah">
                    {{ t('profiles.moreTdahDiff', { count: item.tdahCount - item.teaCount }) }}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Cards Mobile -->
        <div class="mobile-cards-list mobile-only" style="margin-top: 1rem;">
          <div v-for="item in teacherIntentComparison" :key="'pmob-' + item.intent" class="mobile-data-card">
            <div class="mob-row-head">
              <div>
                <strong>{{ getIntentLabel(item.intent, locale) }}</strong>
                <span class="mono text-muted text-xs"> ({{ item.intent }})</span>
              </div>
              <span class="mono font-bold">{{ item.total }}</span>
            </div>
            <div class="mob-row-counts">
              <span class="mono text-xs font-bold" style="color: #c084fc;">TEA: {{ item.teaCount }}</span>
              <span class="mono text-xs font-bold" style="color: #22d3ee;">TDAH: {{ item.tdahCount }}</span>
              <span v-if="item.teaCount > 0 && item.tdahCount === 0" class="badge badge-tea">
                🟣 {{ t('profiles.exclusiveTeaDiff', { count: item.teaCount }) }}
              </span>
              <span v-else-if="item.tdahCount > 0 && item.teaCount === 0" class="badge badge-tdah">
                🔵 {{ t('profiles.exclusiveTdahDiff', { count: item.tdahCount }) }}
              </span>
              <span v-else-if="item.teaCount === item.tdahCount" class="badge badge-subtle">
                {{ t('profiles.balancedDiff', { count: item.teaCount }) }}
              </span>
              <span v-else-if="item.teaCount > item.tdahCount" class="badge badge-tea">
                {{ t('profiles.moreTeaDiff', { count: item.teaCount - item.tdahCount }) }}
              </span>
              <span v-else class="badge badge-tdah">
                {{ t('profiles.moreTdahDiff', { count: item.tdahCount - item.teaCount }) }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue';
import { getIntentLabel } from '../utils/taxonomy.js';
import { useI18n } from '../utils/i18n.js';

const props = defineProps({
  validParticipants: {
    type: Array,
    required: true
  }
});

const { locale, t } = useI18n();
const selectedCode = ref(props.validParticipants[0]?.code || '157722');

watch(
  () => props.validParticipants,
  (list) => {
    if (list.length > 0 && !list.some(p => p.code === selectedCode.value)) {
      selectedCode.value = list[0].code;
    }
  },
  { immediate: true }
);

const currentParticipant = computed(() => {
  return props.validParticipants.find(p => p.code === selectedCode.value) || props.validParticipants[0];
});

const averageCadence = computed(() => {
  if (!currentParticipant.value) return '0.00';
  const sessions = currentParticipant.value.sessions || [];
  if (sessions.length === 0) return '0.00';
  const total = sessions.reduce((acc, s) => acc + s.ratePerMinute, 0);
  return (total / sessions.length).toFixed(2);
});

const teacherIntentComparison = computed(() => {
  if (!currentParticipant.value) return [];
  const teaIntents = currentParticipant.value.byCondition.TEA?.intentsDetalhadas || {};
  const tdahIntents = currentParticipant.value.byCondition.TDAH?.intentsDetalhadas || {};

  const allKeys = new Set([...Object.keys(teaIntents), ...Object.keys(tdahIntents)]);
  const result = [];

  for (const key of allKeys) {
    const teaCount = teaIntents[key] || 0;
    const tdahCount = tdahIntents[key] || 0;
    result.push({
      intent: key,
      teaCount,
      tdahCount,
      total: teaCount + tdahCount
    });
  }

  return result.sort((a, b) => b.total - a.total);
});

const ARCHETYPE_STYLES = {
  '157722': { badgeBg: 'rgba(239, 68, 68, 0.15)', badgeColor: '#f87171' },
  '157730': { badgeBg: 'rgba(168, 85, 247, 0.15)', badgeColor: '#c084fc' },
  '327727': { badgeBg: 'rgba(245, 158, 11, 0.15)', badgeColor: '#fbbf24' },
  '327723': { badgeBg: 'rgba(6, 182, 212, 0.15)', badgeColor: '#22d3ee' },
  default: { badgeBg: 'rgba(99, 102, 241, 0.15)', badgeColor: '#818cf8' }
};

const archetypeInfo = computed(() => {
  const code = currentParticipant.value?.code;
  const style = ARCHETYPE_STYLES[code] || ARCHETYPE_STYLES.default;
  const shortTitle = code && ['157722', '157730', '327727', '327723'].includes(code)
    ? t(`profiles.archetypes.${code}`)
    : t('profiles.archetypes.default');
  return { ...style, shortTitle };
});
</script>

<style scoped>
.participant-page {
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
}

.teacher-selector-card {
  padding: 1.35rem 1.75rem;
}

.selector-heading {
  font-size: 0.775rem;
  font-weight: 750;
  text-transform: uppercase;
  color: var(--text-secondary);
  display: block;
  margin-bottom: 0.9rem;
  letter-spacing: 0.03em;
}

.teacher-pill-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr));
  gap: 1rem;
}

.teacher-select-btn {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  padding: 0.85rem 1.1rem;
  background: var(--bg-subtle);
  border: 1px solid var(--border-color);
  border-radius: 0.85rem;
  cursor: pointer;
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
  text-align: left;
  position: relative;
}

.teacher-select-btn:hover {
  background: var(--bg-card-hover);
  border-color: var(--accent-primary);
  transform: translateY(-2px);
}

.teacher-select-btn.active {
  background: var(--accent-primary);
  border-color: var(--accent-primary);
  box-shadow: 0 6px 18px rgba(99, 102, 241, 0.4);
}

.teacher-avatar {
  width: 40px;
  height: 40px;
  background: rgba(255, 255, 255, 0.15);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
  color: var(--text-primary);
  flex-shrink: 0;
  font-size: 0.88rem;
}

.teacher-select-btn.active .teacher-avatar {
  color: white;
}

.teacher-info-text {
  flex: 1;
  display: flex;
  flex-direction: column;
  line-height: 1.3;
  min-width: 0;
}

.teacher-id-label {
  font-size: 0.92rem;
  font-weight: 800;
  color: var(--text-primary);
}

.teacher-sub-meta {
  font-size: 0.74rem;
  color: var(--text-secondary);
}

.teacher-select-btn.active .teacher-id-label {
  color: white;
}

.teacher-select-btn.active .teacher-sub-meta {
  color: rgba(255, 255, 255, 0.82);
}

.active-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #34d399;
  box-shadow: 0 0 8px #34d399;
  flex-shrink: 0;
}

.profile-layout {
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
}

.summary-metrics-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1.5rem;
  padding: 1.5rem 1.75rem;
}

.summary-meta-left {
  display: flex;
  align-items: center;
  gap: 1.1rem;
  min-width: 0;
  flex: 1 1 320px;
}

.summary-title-wrap {
  min-width: 0;
}

.avatar-big {
  font-size: 2.4rem;
  flex-shrink: 0;
}

.teacher-title-row {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  flex-wrap: wrap;
  margin-bottom: 0.3rem;
}

.teacher-name {
  font-size: 1.35rem;
  font-weight: 800;
  color: var(--text-primary);
}

.summary-kpis-right {
  display: grid;
  grid-template-columns: repeat(3, minmax(105px, 1fr));
  gap: 0.85rem;
}

.sum-kpi {
  background: var(--bg-subtle);
  border: 1px solid var(--border-color);
  padding: 0.75rem 1rem;
  border-radius: 0.75rem;
  text-align: center;
}

.sum-label {
  font-size: 0.68rem;
  font-weight: 750;
  text-transform: uppercase;
  color: var(--text-secondary);
  display: block;
}

.sum-val {
  font-size: 1.25rem;
  font-weight: 800;
  color: var(--text-primary);
  display: block;
  margin-top: 0.2rem;
}

.session-box {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  padding: 1.65rem 1.75rem;
}

.session-box.tea-border { border-top: 4px solid #a855f7; }
.session-box.tdah-border { border-top: 4px solid #06b6d4; }

.session-box-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 0.75rem;
  border-bottom: 1px solid var(--border-color);
  padding-bottom: 0.9rem;
}

.session-box-title {
  font-size: 1.1rem;
  font-weight: 800;
  margin-top: 0.45rem;
}

.session-time-pill {
  font-size: 0.95rem;
  font-weight: 800;
  color: var(--text-primary);
}

.session-big-stats {
  display: flex;
  gap: 1rem;
}

.stat-pill-box {
  flex: 1;
  background: var(--bg-subtle);
  border: 1px solid var(--border-color);
  border-radius: 0.75rem;
  padding: 0.9rem;
  text-align: center;
}

.stat-pill-num {
  font-size: 1.65rem;
  font-weight: 800;
  color: var(--text-primary);
  display: block;
}

.stat-pill-label {
  font-size: 0.75rem;
  color: var(--text-secondary);
  font-weight: 600;
}

.stack-label {
  font-size: 0.75rem;
  font-weight: 750;
  text-transform: uppercase;
  color: var(--text-secondary);
  margin-bottom: 0.75rem;
  display: block;
}

.chips-flex {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.intent-badge-pill {
  background: var(--bg-subtle);
  border: 1px solid var(--border-color);
  padding: 0.35rem 0.7rem;
  border-radius: 0.55rem;
  font-size: 0.78rem;
  color: var(--text-primary);
}

.card-title {
  font-size: 1.1rem;
  font-weight: 800;
  color: var(--text-primary);
}

.card-subtitle {
  font-size: 0.84rem;
  color: var(--text-secondary);
  display: block;
  margin-top: 0.25rem;
}

.mob-row-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
}

.mob-row-counts {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.65rem;
  justify-content: space-between;
}

.text-right {
  text-align: right;
}

.text-xs {
  font-size: 0.725rem;
}

@media (max-width: 768px) {
  .teacher-selector-card,
  .summary-metrics-bar,
  .session-box {
    padding: 1.2rem 1.1rem;
  }

  .summary-kpis-right {
    width: 100%;
    gap: 0.6rem;
  }

  .sum-kpi {
    padding: 0.65rem 0.5rem;
  }

  .sum-val {
    font-size: 1.05rem;
  }
}
</style>
