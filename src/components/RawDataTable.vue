<template>
  <div class="raw-data-container">
    <div class="glass-card">
      <div class="table-top-bar">
        <div>
          <h3 class="card-title">{{ t('table.title') }}</h3>
          <span class="card-subtitle">{{ t('table.showingCount', { count: filteredSessions.length }) }}</span>
        </div>

        <div class="table-controls">
          <!-- Busca Textual -->
          <div class="search-input-wrap">
            <svg class="search-icon" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input
              v-model="searchTerm"
              type="text"
              :placeholder="t('table.searchPlaceholder')"
              class="search-input"
            />
          </div>

          <!-- Filtro de Condição -->
          <select v-model="conditionFilter" class="select-control">
            <option value="ALL">{{ t('table.allConditions') }}</option>
            <option value="TEA">{{ t('table.onlyTea') }}</option>
            <option value="TDAH">{{ t('table.onlyTdah') }}</option>
          </select>

          <!-- Botões de Ação -->
          <div class="export-btns-row">
            <button class="btn btn-primary btn-sm" @click="exportCSV">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              {{ t('table.exportCsv') }}
            </button>
            <button class="btn btn-secondary btn-sm" @click="exportJSON">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="8 17 12 21 16 17"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.88 18.09A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.29"/></svg>
              {{ t('table.exportJson') }}
            </button>
          </div>
        </div>
      </div>

      <!-- Tabela Desktop -->
      <div class="data-table-wrapper desktop-only">
        <table class="data-table">
          <thead>
            <tr>
              <th @click="sortBy('sessId')" class="sortable-th">
                {{ t('table.colSession') }} <span class="sort-arrow">{{ getSortArrow('sessId') }}</span>
              </th>
              <th @click="sortBy('participantName')" class="sortable-th">
                {{ t('table.colParticipant') }} <span class="sort-arrow">{{ getSortArrow('participantName') }}</span>
              </th>
              <th @click="sortBy('condition')" class="sortable-th">
                {{ t('table.colCondition') }} <span class="sort-arrow">{{ getSortArrow('condition') }}</span>
              </th>
              <th>{{ t('table.colRoom') }}</th>
              <th @click="sortBy('duracaoSegundos')" class="sortable-th text-right">
                {{ t('table.colDuration') }} <span class="sort-arrow">{{ getSortArrow('duracaoSegundos') }}</span>
              </th>
              <th @click="sortBy('totalIntents')" class="sortable-th text-right">
                {{ t('table.colActions') }} <span class="sort-arrow">{{ getSortArrow('totalIntents') }}</span>
              </th>
              <th @click="sortBy('ratePerMinute')" class="sortable-th text-right">
                {{ t('table.colRate') }} <span class="sort-arrow">{{ getSortArrow('ratePerMinute') }}</span>
              </th>
              <th>{{ t('table.colStatus') }}</th>
              <th>{{ t('table.colAction') }}</th>
            </tr>
          </thead>
          <tbody>
            <template v-for="sess in filteredSessions" :key="sess.sessId + sess.roomId">
              <tr>
                <td class="mono font-bold">{{ sess.sessId }}</td>
                <td>
                  <div class="font-bold">{{ sess.participantName }}</div>
                  <div class="mono text-muted text-xs">{{ sess.participantId }}</div>
                </td>
                <td>
                  <span class="badge" :class="sess.condition === 'TEA' ? 'badge-tea' : (sess.condition === 'TDAH' ? 'badge-tdah' : 'badge-subtle')">
                    {{ sess.condition }}
                  </span>
                </td>
                <td>
                  <div>{{ sess.roomName }}</div>
                  <div class="text-muted text-xs">{{ t('table.facilitatorLabel', { name: sess.facilitadorNome }) }}</div>
                </td>
                <td class="mono text-right font-bold">{{ sess.duracaoSegundos }}s ({{ sess.duracaoMinutos }}m)</td>
                <td class="mono text-right font-bold">{{ sess.totalIntents }}</td>
                <td class="mono text-right font-bold">{{ sess.ratePerMinute }}</td>
                <td>
                  <span v-if="sess.isValid" class="badge badge-valid">{{ t('table.validBadge') }}</span>
                  <span v-else class="badge badge-discarded" :title="getDiscardReason(sess)">
                    {{ t('table.discardedBadge') }}
                  </span>
                </td>
                <td>
                  <button class="btn btn-secondary btn-sm" @click="toggleRowDetail(sess)">
                    {{ expandedRowKey === sess.sessId + sess.roomId ? t('table.hideBtn') : t('table.detailsBtn') }}
                  </button>
                </td>
              </tr>

              <!-- Linha de Detalhes Expandida -->
              <tr v-if="expandedRowKey === sess.sessId + sess.roomId" class="detail-row">
                <td colspan="9">
                  <div class="detail-expanded-box">
                    <h4 class="detail-title">{{ t('table.detailTitle') }}</h4>
                    <div class="detail-grid">
                      <div class="detail-col">
                        <span class="detail-subtitle">{{ t('table.dimDistribution') }}</span>
                        <div class="dim-bars-mini">
                          <div class="dim-mini-item">{{ t('table.dimReinforcement') }}: <strong class="mono">{{ sess.dimensionBreakdown.REFORCO_APOIO }}</strong></div>
                          <div class="dim-mini-item">{{ t('table.dimMediation') }}: <strong class="mono">{{ sess.dimensionBreakdown.MEDIACAO_CONFLITO }}</strong></div>
                          <div class="dim-mini-item">{{ t('table.dimDiscipline') }}: <strong class="mono">{{ sess.dimensionBreakdown.GESTAO_DISCIPLINAR }}</strong></div>
                          <div class="dim-mini-item">{{ t('table.dimDynamics') }}: <strong class="mono">{{ sess.dimensionBreakdown.DINAMICA_AULA }}</strong></div>
                          <div class="dim-mini-item">{{ t('table.dimRituals') }}: <strong class="mono">{{ sess.dimensionBreakdown.RITUAIS_SOCIAIS }}</strong></div>
                        </div>
                      </div>
                      <div class="detail-col">
                        <span class="detail-subtitle">{{ t('table.specificIntents') }}</span>
                        <div class="intents-mini-tags">
                          <span
                            v-for="(count, k) in sess.intentsDetalhadas"
                            :key="k"
                            class="intent-spec-tag"
                          >
                            {{ getIntentLabel(k, locale) }}: <strong class="mono">{{ count }}</strong>
                          </span>
                          <span v-if="Object.keys(sess.intentsDetalhadas).length === 0" class="text-muted text-xs">
                            {{ t('table.noIntentsRecorded') }}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </td>
              </tr>
            </template>

            <tr v-if="filteredSessions.length === 0">
              <td colspan="9" class="text-muted" style="text-align: center; padding: 2rem;">
                {{ t('table.emptyState') }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Cards Mobile -->
      <div class="mobile-cards-list mobile-only">
        <div
          v-for="sess in filteredSessions"
          :key="'tmob-' + sess.sessId + sess.roomId"
          class="mobile-data-card"
        >
          <div class="mob-session-head">
            <div>
              <strong class="mono">{{ sess.sessId }}</strong>
              <span class="text-muted text-xs"> &bull; {{ sess.roomName }}</span>
            </div>
            <span class="badge" :class="sess.condition === 'TEA' ? 'badge-tea' : (sess.condition === 'TDAH' ? 'badge-tdah' : 'badge-subtle')">
              {{ sess.condition }}
            </span>
          </div>

          <div class="mob-session-participant">
            <div>
              <strong>{{ sess.participantName }}</strong>
              <span class="mono text-muted text-xs"> ({{ sess.participantId }})</span>
            </div>
            <span v-if="sess.isValid" class="badge badge-valid">{{ t('table.validBadge') }}</span>
            <span v-else class="badge badge-discarded">{{ t('table.discardedBadge') }}</span>
          </div>

          <div class="mob-session-metrics mono">
            <span>⏱ {{ sess.duracaoSegundos }}s</span>
            <span>🎯 {{ sess.totalIntents }}</span>
            <span>⚡ {{ sess.ratePerMinute }}/m</span>
          </div>

          <button class="btn btn-secondary btn-sm" style="width: 100%;" @click="toggleRowDetail(sess)">
            {{ expandedRowKey === sess.sessId + sess.roomId ? t('table.hideBtn') : t('table.detailsBtn') }}
          </button>

          <transition name="slide-down">
            <div v-if="expandedRowKey === sess.sessId + sess.roomId" class="mob-detail-panel">
              <span class="detail-subtitle">{{ t('table.dimDistribution') }}</span>
              <div class="dim-bars-mini" style="margin-bottom: 0.75rem;">
                <div class="dim-mini-item">{{ t('table.dimReinforcement') }}: <strong class="mono">{{ sess.dimensionBreakdown.REFORCO_APOIO }}</strong></div>
                <div class="dim-mini-item">{{ t('table.dimMediation') }}: <strong class="mono">{{ sess.dimensionBreakdown.MEDIACAO_CONFLITO }}</strong></div>
                <div class="dim-mini-item">{{ t('table.dimDiscipline') }}: <strong class="mono">{{ sess.dimensionBreakdown.GESTAO_DISCIPLINAR }}</strong></div>
                <div class="dim-mini-item">{{ t('table.dimDynamics') }}: <strong class="mono">{{ sess.dimensionBreakdown.DINAMICA_AULA }}</strong></div>
                <div class="dim-mini-item">{{ t('table.dimRituals') }}: <strong class="mono">{{ sess.dimensionBreakdown.RITUAIS_SOCIAIS }}</strong></div>
              </div>
              <span class="detail-subtitle">{{ t('table.specificIntents') }}</span>
              <div class="intents-mini-tags">
                <span
                  v-for="(count, k) in sess.intentsDetalhadas"
                  :key="k"
                  class="intent-spec-tag"
                >
                  {{ getIntentLabel(k, locale) }}: <strong class="mono">{{ count }}</strong>
                </span>
                <span v-if="Object.keys(sess.intentsDetalhadas).length === 0" class="text-muted text-xs">
                  {{ t('table.noIntentsRecorded') }}
                </span>
              </div>
            </div>
          </transition>
        </div>

        <div v-if="filteredSessions.length === 0" class="text-muted text-xs" style="text-align: center; padding: 1.5rem;">
          {{ t('table.emptyState') }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { exportSessionsToCSV, exportCleanedJSON } from '../utils/exportUtils.js';
import { getIntentLabel } from '../utils/taxonomy.js';
import { useI18n } from '../utils/i18n.js';

const props = defineProps({
  sessions: {
    type: Array,
    required: true
  }
});

const { locale, t } = useI18n();

const searchTerm = ref('');
const conditionFilter = ref('ALL');
const sortKey = ref('duracaoSegundos');
const sortAsc = ref(false);
const expandedRowKey = ref(null);

function toggleRowDetail(sess) {
  const key = sess.sessId + sess.roomId;
  expandedRowKey.value = expandedRowKey.value === key ? null : key;
}

function sortBy(key) {
  if (sortKey.value === key) {
    sortAsc.value = !sortAsc.value;
  } else {
    sortKey.value = key;
    sortAsc.value = true;
  }
}

function getSortArrow(key) {
  if (sortKey.value !== key) return '↕';
  return sortAsc.value ? '↑' : '↓';
}

function getDiscardReason(sess) {
  if (sess.discardReasonCode) {
    return t(`audit.reasons.${sess.discardReasonCode}`);
  }
  return sess.discardReason || '';
}

const filteredSessions = computed(() => {
  return props.sessions
    .filter(s => {
      if (conditionFilter.value !== 'ALL' && s.condition !== conditionFilter.value) {
        return false;
      }
      if (searchTerm.value) {
        const term = searchTerm.value.toLowerCase();
        const matches =
          s.participantName.toLowerCase().includes(term) ||
          s.participantId.toLowerCase().includes(term) ||
          s.roomName.toLowerCase().includes(term) ||
          s.facilitadorNome.toLowerCase().includes(term) ||
          s.sessId.toLowerCase().includes(term);
        if (!matches) return false;
      }
      return true;
    })
    .sort((a, b) => {
      let valA = a[sortKey.value];
      let valB = b[sortKey.value];
      if (typeof valA === 'string') valA = valA.toLowerCase();
      if (typeof valB === 'string') valB = valB.toLowerCase();
      if (valA < valB) return sortAsc.value ? -1 : 1;
      if (valA > valB) return sortAsc.value ? 1 : -1;
      return 0;
    });
});

function exportCSV() {
  exportSessionsToCSV(filteredSessions.value, t('csv.tableFilename'), locale.value);
}

function exportJSON() {
  exportCleanedJSON(filteredSessions.value, t('csv.tableJsonFilename'));
}
</script>

<style scoped>
.raw-data-container {
  display: flex;
  flex-direction: column;
}

.card-title {
  font-size: 1.15rem;
  font-weight: 800;
  color: var(--text-primary);
}

.card-subtitle {
  font-size: 0.85rem;
  color: var(--text-secondary);
}

.table-top-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1.25rem;
  margin-bottom: 1.35rem;
}

.table-controls {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.export-btns-row {
  display: flex;
  gap: 0.65rem;
  flex-wrap: wrap;
}

.search-input-wrap {
  position: relative;
  display: flex;
  align-items: center;
}

.search-icon {
  position: absolute;
  left: 0.75rem;
  color: var(--text-muted);
}

.search-input {
  background: var(--bg-subtle);
  border: 1px solid var(--border-color);
  border-radius: 0.65rem;
  padding: 0.5rem 0.85rem 0.5rem 2.2rem;
  font-size: 0.825rem;
  color: var(--text-primary);
  outline: none;
  width: 240px;
  min-height: 38px;
}

.search-input:focus {
  border-color: var(--accent-primary);
}

.select-control {
  background: var(--bg-subtle);
  border: 1px solid var(--border-color);
  border-radius: 0.65rem;
  padding: 0.5rem 0.85rem;
  font-size: 0.825rem;
  color: var(--text-primary);
  outline: none;
  cursor: pointer;
  min-height: 38px;
}

.sortable-th {
  cursor: pointer;
  user-select: none;
}

.sortable-th:hover {
  color: var(--text-primary);
}

.sort-arrow {
  font-size: 0.75rem;
  opacity: 0.6;
}

.text-right {
  text-align: right;
}

.text-xs {
  font-size: 0.725rem;
}

.detail-row td {
  background: rgba(15, 23, 42, 0.75);
  padding: 1.25rem 1.5rem;
}

.detail-expanded-box {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.detail-title {
  font-size: 0.85rem;
  font-weight: 750;
  color: #38bdf8;
}

.detail-grid {
  display: flex;
  gap: 2rem;
  flex-wrap: wrap;
}

.detail-col {
  flex: 1;
  min-width: 250px;
}

.detail-subtitle {
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--text-secondary);
  text-transform: uppercase;
  margin-bottom: 0.45rem;
  display: block;
}

.dim-bars-mini {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.dim-mini-item {
  background: var(--bg-subtle);
  border: 1px solid var(--border-color);
  padding: 0.25rem 0.6rem;
  border-radius: 0.45rem;
  font-size: 0.75rem;
  color: var(--text-secondary);
}

.dim-mini-item strong {
  color: var(--text-primary);
}

.intents-mini-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.intent-spec-tag {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: 0.45rem;
  padding: 0.2rem 0.55rem;
  font-size: 0.75rem;
  color: var(--text-primary);
}

.mob-session-head,
.mob-session-participant,
.mob-session-metrics {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.mob-session-metrics {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: 0.55rem;
  padding: 0.55rem 0.85rem;
  font-size: 0.8rem;
  font-weight: 700;
}

.mob-detail-panel {
  border-top: 1px solid var(--border-color);
  padding-top: 0.75rem;
}

@media (max-width: 768px) {
  .table-controls {
    width: 100%;
    flex-direction: column;
    align-items: stretch;
  }

  .search-input-wrap,
  .search-input,
  .select-control {
    width: 100%;
  }

  .export-btns-row {
    width: 100%;
  }

  .export-btns-row .btn {
    flex: 1;
  }
}
</style>
