<template>
  <div class="intents-detail-page">
    <!-- Banner de Resumo da Exclusividade das Intents -->
    <div class="glass-card header-banner">
      <div class="header-banner-text">
        <h2 class="section-title">{{ t('intents.bannerTitle') }}</h2>
        <p class="section-desc">{{ t('intents.bannerDesc') }}</p>
      </div>

      <!-- 4 Cards Rápidos Dinâmicos -->
      <div class="intent-stat-cards">
        <div class="stat-card" :class="{ active: filterType === 'ALL' }" @click="filterType = 'ALL'">
          <span class="card-num mono">{{ intentComparison.length }}</span>
          <span class="card-txt">{{ t('intents.allActions') }}</span>
          <span class="card-sub mono">{{ t('intents.occurrences', { count: totalOccurrences }) }}</span>
        </div>

        <div class="stat-card tea" :class="{ active: filterType === 'TEA_ONLY' }" @click="filterType = 'TEA_ONLY'">
          <span class="card-num mono" style="color: #c084fc;">{{ exclusiveTeaCount }}</span>
          <span class="card-txt">{{ t('intents.exclusiveTea') }}</span>
          <span class="card-sub">{{ t('intents.exclusiveTeaSub') }}</span>
        </div>

        <div class="stat-card tdah" :class="{ active: filterType === 'TDAH_ONLY' }" @click="filterType = 'TDAH_ONLY'">
          <span class="card-num mono" style="color: #22d3ee;">{{ exclusiveTdahCount }}</span>
          <span class="card-txt">{{ t('intents.exclusiveTdah') }}</span>
          <span class="card-sub">{{ t('intents.exclusiveTdahSub') }}</span>
        </div>

        <div class="stat-card both" :class="{ active: filterType === 'BOTH' }" @click="filterType = 'BOTH'">
          <span class="card-num mono" style="color: #34d399;">{{ bothCount }}</span>
          <span class="card-txt">{{ t('intents.presentInBoth') }}</span>
          <span class="card-sub">{{ t('intents.presentInBothSub') }}</span>
        </div>
      </div>
    </div>

    <!-- Tabela (Desktop) + Cards (Mobile) de Todas as Intents -->
    <div class="glass-card">
      <div class="table-controls-row">
        <h3 class="card-title">
          <span>{{ t('intents.tableTitle') }}</span>
          <span class="badge badge-subtle mono">{{ t('intents.listedCount', { count: filteredIntentList.length }) }}</span>
        </h3>

        <div class="search-wrap">
          <input
            v-model="searchTerm"
            type="text"
            :placeholder="t('intents.searchPlaceholder')"
            class="filter-select search-input-full"
          />
        </div>
      </div>

      <!-- Tabela Desktop -->
      <div class="data-table-wrapper desktop-only">
        <table class="data-table">
          <thead>
            <tr>
              <th>{{ t('intents.colAction') }}</th>
              <th>{{ t('intents.colDimension') }}</th>
              <th style="width: 240px;">{{ t('intents.colDistribution') }}</th>
              <th style="color: #c084fc;" class="mono text-right">{{ t('intents.colQtyTea') }}</th>
              <th style="color: #22d3ee;" class="mono text-right">{{ t('intents.colQtyTdah') }}</th>
              <th class="mono text-right">{{ t('intents.colTotal') }}</th>
              <th>{{ t('intents.colClassification') }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="intent in filteredIntentList" :key="intent.key">
              <td>
                <div class="intent-title-cell">
                  <strong>{{ getIntentLabel(intent.key, locale) }}</strong>
                  <span class="mono text-muted text-xs">({{ intent.key }})</span>
                </div>
                <div class="intent-desc-small text-muted">{{ getIntentDescription(intent.key, locale) }}</div>
              </td>
              <td>
                <span class="badge" :style="{ background: intent.dimensionColor + '22', color: intent.dimensionColor }">
                  {{ getDimensionName(intent.dimensionId, locale, true) }}
                </span>
              </td>
              <td>
                <div class="dual-prog-track">
                  <div
                    class="dual-prog-tea"
                    :style="{ width: ((intent.teaCount / (intent.totalCount || 1)) * 100) + '%' }"
                    :title="`TEA: ${intent.teaCount}`"
                  ></div>
                  <div
                    class="dual-prog-tdah"
                    :style="{ width: ((intent.tdahCount / (intent.totalCount || 1)) * 100) + '%' }"
                    :title="`TDAH: ${intent.tdahCount}`"
                  ></div>
                </div>
              </td>
              <td class="mono font-bold text-right" style="color: #c084fc;">{{ intent.teaCount }}</td>
              <td class="mono font-bold text-right" style="color: #22d3ee;">{{ intent.tdahCount }}</td>
              <td class="mono font-bold text-right">{{ intent.totalCount }}</td>
              <td>
                <span v-if="intent.isExclusiveTea" class="badge badge-tea">🟣 {{ t('intents.onlyTeaBadge') }}</span>
                <span v-else-if="intent.isExclusiveTdah" class="badge badge-tdah">🔵 {{ t('intents.onlyTdahBadge') }}</span>
                <span v-else-if="intent.totalCount > 0" class="badge badge-valid">{{ t('intents.bothBadge') }}</span>
                <span v-else class="badge badge-discarded">{{ t('intents.unusedBadge') }}</span>
              </td>
            </tr>
            <tr v-if="filteredIntentList.length === 0">
              <td colspan="7" class="text-muted" style="text-align: center; padding: 2rem;">
                {{ t('intents.emptyState') }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Cards Mobile (sem scroll horizontal forçado) -->
      <div class="mobile-cards-list mobile-only">
        <div v-for="intent in filteredIntentList" :key="'mob-' + intent.key" class="mobile-data-card">
          <div class="mob-card-top">
            <div>
              <strong class="mob-intent-name">{{ getIntentLabel(intent.key, locale) }}</strong>
              <span class="mono text-muted text-xs">({{ intent.key }})</span>
            </div>
            <span class="mono font-bold mob-total-pill">{{ intent.totalCount }}</span>
          </div>

          <p class="text-xs text-muted">{{ getIntentDescription(intent.key, locale) }}</p>

          <div class="dual-prog-track">
            <div
              class="dual-prog-tea"
              :style="{ width: ((intent.teaCount / (intent.totalCount || 1)) * 100) + '%' }"
            ></div>
            <div
              class="dual-prog-tdah"
              :style="{ width: ((intent.tdahCount / (intent.totalCount || 1)) * 100) + '%' }"
            ></div>
          </div>

          <div class="mob-counts-row">
            <span class="mono text-xs font-bold" style="color: #c084fc;">TEA: {{ intent.teaCount }}</span>
            <span class="mono text-xs font-bold" style="color: #22d3ee;">TDAH: {{ intent.tdahCount }}</span>
          </div>

          <div class="mob-badges-row">
            <span class="badge" :style="{ background: intent.dimensionColor + '22', color: intent.dimensionColor }">
              {{ getDimensionName(intent.dimensionId, locale, true) }}
            </span>
            <span v-if="intent.isExclusiveTea" class="badge badge-tea">🟣 {{ t('intents.onlyTeaBadge') }}</span>
            <span v-else-if="intent.isExclusiveTdah" class="badge badge-tdah">🔵 {{ t('intents.onlyTdahBadge') }}</span>
            <span v-else-if="intent.totalCount > 0" class="badge badge-valid">{{ t('intents.bothBadge') }}</span>
            <span v-else class="badge badge-discarded">{{ t('intents.unusedBadge') }}</span>
          </div>
        </div>

        <div v-if="filteredIntentList.length === 0" class="text-muted text-xs" style="text-align: center; padding: 1.5rem;">
          {{ t('intents.emptyState') }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { getDimensionName, getIntentLabel, getIntentDescription } from '../utils/taxonomy.js';
import { useI18n } from '../utils/i18n.js';

const props = defineProps({
  intentComparison: {
    type: Array,
    required: true
  }
});

const { locale, t } = useI18n();
const filterType = ref('ALL');
const searchTerm = ref('');

const totalOccurrences = computed(() =>
  props.intentComparison.reduce((acc, item) => acc + (item.totalCount || 0), 0)
);
const exclusiveTeaCount = computed(() => props.intentComparison.filter(i => i.isExclusiveTea).length);
const exclusiveTdahCount = computed(() => props.intentComparison.filter(i => i.isExclusiveTdah).length);
const bothCount = computed(() =>
  props.intentComparison.filter(i => !i.isExclusiveTea && !i.isExclusiveTdah && i.totalCount > 0).length
);

const filteredIntentList = computed(() => {
  return props.intentComparison.filter(i => {
    if (filterType.value === 'TEA_ONLY' && !i.isExclusiveTea) return false;
    if (filterType.value === 'TDAH_ONLY' && !i.isExclusiveTdah) return false;
    if (filterType.value === 'BOTH' && (i.isExclusiveTea || i.isExclusiveTdah || i.totalCount === 0)) return false;

    if (searchTerm.value && searchTerm.value.trim() !== '') {
      const q = searchTerm.value.toLowerCase().trim();
      const label = getIntentLabel(i.key, locale.value).toLowerCase();
      const desc = getIntentDescription(i.key, locale.value).toLowerCase();
      const dim = getDimensionName(i.dimensionId, locale.value, false).toLowerCase();
      const match =
        label.includes(q) ||
        i.key.toLowerCase().includes(q) ||
        desc.includes(q) ||
        dim.includes(q);
      if (!match) return false;
    }

    return true;
  });
});
</script>

<style scoped>
.intents-detail-page {
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
}

.header-banner {
  display: flex;
  flex-direction: column;
  gap: 1.35rem;
}

.section-title {
  font-size: 1.3rem;
  font-weight: 800;
  color: var(--text-primary);
}

.section-desc {
  font-size: 0.885rem;
  color: var(--text-secondary);
  margin-top: 0.35rem;
}

.intent-stat-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 190px), 1fr));
  gap: 1rem;
}

.stat-card {
  background: var(--bg-subtle);
  border: 1px solid var(--border-color);
  border-radius: 0.85rem;
  padding: 1.15rem 1.3rem;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  cursor: pointer;
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}

.stat-card:hover {
  background: var(--bg-card-hover);
  border-color: var(--accent-primary);
  transform: translateY(-2px);
}

.stat-card.active {
  border-color: var(--accent-primary);
  box-shadow: 0 4px 14px rgba(99, 102, 241, 0.35);
}

.stat-card.tea.active {
  border-color: #a855f7;
  box-shadow: 0 4px 14px rgba(168, 85, 247, 0.35);
}

.stat-card.tdah.active {
  border-color: #06b6d4;
  box-shadow: 0 4px 14px rgba(6, 182, 212, 0.35);
}

.card-num {
  font-size: 1.75rem;
  font-weight: 800;
  color: var(--text-primary);
  line-height: 1;
}

.card-txt {
  font-size: 0.85rem;
  font-weight: 750;
  color: var(--text-primary);
}

.card-sub {
  font-size: 0.725rem;
  color: var(--text-muted);
}

.table-controls-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.35rem;
  flex-wrap: wrap;
  gap: 1rem;
}

.card-title {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.6rem;
  font-size: 1.1rem;
  font-weight: 800;
}

.search-wrap {
  width: auto;
}

.search-input-full {
  width: 260px;
}

.intent-title-cell {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.intent-desc-small {
  font-size: 0.75rem;
  margin-top: 0.2rem;
  max-width: 380px;
}

.dual-prog-track {
  height: 8px;
  background: var(--bg-card);
  border-radius: 4px;
  display: flex;
  overflow: hidden;
  width: 100%;
}

.dual-prog-tea {
  background: #a855f7;
  height: 100%;
}

.dual-prog-tdah {
  background: #06b6d4;
  height: 100%;
}

.mob-card-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 0.5rem;
}

.mob-intent-name {
  font-size: 0.92rem;
  color: var(--text-primary);
  margin-right: 0.35rem;
}

.mob-total-pill {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  padding: 0.2rem 0.55rem;
  border-radius: 0.45rem;
  font-size: 0.85rem;
}

.mob-counts-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.mob-badges-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.text-right {
  text-align: right;
}

.text-xs {
  font-size: 0.725rem;
}

@media (max-width: 768px) {
  .search-wrap,
  .search-input-full {
    width: 100%;
  }
}
</style>
