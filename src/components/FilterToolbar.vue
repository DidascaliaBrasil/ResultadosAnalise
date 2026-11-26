<template>
  <div class="filter-toolbar no-print">
    <!-- Cabeçalho Colapsável no Mobile -->
    <button
      type="button"
      class="mobile-filter-toggle"
      @click="mobileExpanded = !mobileExpanded"
    >
      <div class="mobile-filter-title">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>
        <span>{{ t('filters.mobileToggle') }}</span>
        <span v-if="activeFiltersCount > 0" class="badge badge-tea">{{ t('filters.activeCount', { count: activeFiltersCount }) }}</span>
      </div>
      <svg
        class="accordion-chevron"
        :class="{ open: mobileExpanded }"
        xmlns="http://www.w3.org/2000/svg"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
      >
        <polyline points="6 9 12 15 18 9"></polyline>
      </svg>
    </button>

    <!-- Conteúdo dos Filtros (sempre visível no desktop, expansível no mobile) -->
    <div class="filter-controls-grid" :class="{ 'mobile-open': mobileExpanded }">
      <!-- Filtro de Professor -->
      <div class="filter-group-item">
        <span class="filter-label-text">{{ t('filters.professor') }}:</span>
        <select
          :value="participantCode"
          class="filter-select"
          @change="$emit('update:participantCode', $event.target.value)"
        >
          <option value="ALL">{{ t('filters.allProfessors', { count: participants.length }) }}</option>
          <option v-for="p in participants" :key="p.code" :value="p.code">
            {{ t('filters.professorOption', { code: p.code, intents: p.totalIntents }) }}
          </option>
        </select>
      </div>

      <!-- Filtro de Sala / Condição -->
      <div class="filter-group-item">
        <span class="filter-label-text">{{ t('filters.condition') }}:</span>
        <div class="condition-chips">
          <button
            class="cond-chip"
            :class="{ active: condition === 'ALL' }"
            @click="$emit('update:condition', 'ALL')"
          >
            {{ t('filters.allConditions') }}
          </button>
          <button
            class="cond-chip tea"
            :class="{ active: condition === 'TEA' }"
            @click="$emit('update:condition', 'TEA')"
          >
            <span class="dot-tea"></span> {{ t('filters.tea') }}
          </button>
          <button
            class="cond-chip tdah"
            :class="{ active: condition === 'TDAH' }"
            @click="$emit('update:condition', 'TDAH')"
          >
            <span class="dot-tdah"></span> {{ t('filters.tdah') }}
          </button>
        </div>
      </div>

      <!-- Filtro de Dimensão Pedagógica -->
      <div class="filter-group-item">
        <span class="filter-label-text">{{ t('filters.dimension') }}:</span>
        <select
          :value="dimension"
          class="filter-select"
          @change="$emit('update:dimension', $event.target.value)"
        >
          <option value="ALL">{{ t('filters.allDimensions') }}</option>
          <option v-for="dim in dimensionsList" :key="dim.id" :value="dim.id">
            {{ getDimensionName(dim.id, locale, false) }}
          </option>
        </select>
      </div>

      <!-- Interruptor de Validação Estrita -->
      <div class="filter-group-item validity-toggle-item" @click="$emit('toggle-validity')">
        <span class="filter-label-text">{{ t('filters.onlyNumeric') }}:</span>
        <button type="button" class="anim-switch" :class="{ on: onlyValid }">
          <span class="anim-knob"></span>
        </button>
      </div>

      <!-- Botão Limpar Filtros -->
      <div v-if="hasActiveFilters" class="clear-filters-wrap">
        <button class="btn btn-secondary btn-sm clear-btn-full" @click="$emit('reset-filters')">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          {{ t('filters.clear') }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { DIMENSIONS, getDimensionName } from '../utils/taxonomy.js';
import { useI18n } from '../utils/i18n.js';

const props = defineProps({
  participantCode: {
    type: String,
    default: 'ALL'
  },
  condition: {
    type: String,
    default: 'ALL'
  },
  dimension: {
    type: String,
    default: 'ALL'
  },
  onlyValid: {
    type: Boolean,
    default: true
  },
  participants: {
    type: Array,
    default: () => []
  }
});

defineEmits([
  'update:participantCode',
  'update:condition',
  'update:dimension',
  'toggle-validity',
  'reset-filters'
]);

const { locale, t } = useI18n();
const mobileExpanded = ref(false);
const dimensionsList = Object.values(DIMENSIONS);

const activeFiltersCount = computed(() => {
  let count = 0;
  if (props.participantCode !== 'ALL') count++;
  if (props.condition !== 'ALL') count++;
  if (props.dimension !== 'ALL') count++;
  if (!props.onlyValid) count++;
  return count;
});

const hasActiveFilters = computed(() => activeFiltersCount.value > 0);
</script>

<style scoped>
.filter-toolbar {
  padding: 1.05rem 1.5rem;
  background: var(--bg-card);
  border: 1px solid var(--border-card);
  border-radius: 1rem;
  margin-bottom: 1.75rem;
  box-shadow: var(--shadow-sm);
}

.mobile-filter-toggle {
  display: none;
  width: 100%;
  background: transparent;
  border: none;
  color: var(--text-primary);
  font-size: 0.9rem;
  font-weight: 750;
  cursor: pointer;
  align-items: center;
  justify-content: space-between;
  padding: 0.25rem 0;
}

.mobile-filter-title {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}

.filter-controls-grid {
  display: flex;
  align-items: center;
  gap: 1.25rem;
  flex-wrap: wrap;
}

.filter-group-item {
  display: flex;
  align-items: center;
  gap: 0.65rem;
}

.filter-label-text {
  font-size: 0.775rem;
  font-weight: 750;
  text-transform: uppercase;
  color: var(--text-secondary);
  letter-spacing: 0.03em;
  white-space: nowrap;
}

.condition-chips {
  display: flex;
  gap: 0.35rem;
  background: var(--bg-subtle);
  padding: 0.25rem;
  border-radius: 0.65rem;
  border: 1px solid var(--border-color);
}

.cond-chip {
  padding: 0.35rem 0.75rem;
  border-radius: 0.5rem;
  font-size: 0.8rem;
  font-weight: 700;
  background: transparent;
  border: none;
  color: var(--text-secondary);
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.4rem;
  transition: all 0.15s ease;
}

.cond-chip:hover {
  color: var(--text-primary);
}

.cond-chip.active {
  background: var(--accent-primary);
  color: white;
}

.cond-chip.tea.active {
  background: #a855f7;
  color: white;
}

.cond-chip.tdah.active {
  background: #06b6d4;
  color: white;
}

.dot-tea {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #a855f7;
}

.dot-tdah {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #06b6d4;
}

.validity-toggle-item {
  cursor: pointer;
  user-select: none;
}

.anim-switch {
  width: 36px;
  height: 20px;
  background: var(--bg-subtle);
  border: 1px solid var(--border-color);
  border-radius: 12px;
  position: relative;
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  padding: 2px;
  pointer-events: none;
  flex-shrink: 0;
}

.anim-switch.on {
  background: #10b981;
  border-color: #10b981;
}

.anim-knob {
  display: block;
  width: 14px;
  height: 14px;
  background: white;
  border-radius: 50%;
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

.anim-switch.on .anim-knob {
  transform: translateX(16px);
}

.clear-filters-wrap {
  margin-left: auto;
}

@media (max-width: 768px) {
  .filter-toolbar {
    padding: 0.9rem 1.1rem;
    margin-bottom: 1.25rem;
  }

  .mobile-filter-toggle {
    display: flex;
  }

  .filter-controls-grid {
    display: none;
    flex-direction: column;
    align-items: stretch;
    gap: 0.95rem;
    margin-top: 1rem;
    padding-top: 1rem;
    border-top: 1px solid var(--border-color);
  }

  .filter-controls-grid.mobile-open {
    display: flex;
  }

  .filter-group-item {
    flex-direction: column;
    align-items: stretch;
    gap: 0.4rem;
  }

  .filter-select {
    width: 100%;
  }

  .condition-chips {
    width: 100%;
  }

  .cond-chip {
    flex: 1;
    justify-content: center;
  }

  .validity-toggle-item {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    padding: 0.45rem 0;
  }

  .clear-filters-wrap {
    margin-left: 0;
    width: 100%;
  }

  .clear-btn-full {
    width: 100%;
  }
}
</style>
