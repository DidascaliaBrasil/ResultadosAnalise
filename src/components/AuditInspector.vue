<template>
  <div class="audit-container">
    <!-- Banner de Metodologia de Filtragem -->
    <div class="glass-card audit-methodology-card">
      <div class="audit-badge-row">
        <span class="badge badge-valid">{{ t('audit.methodologyBadge') }}</span>
        <span class="badge" style="background: rgba(99, 102, 241, 0.2); color: #818cf8;">{{ t('audit.regexBadge') }}</span>
      </div>
      <h2 class="audit-title">{{ t('audit.title') }}</h2>
      <p class="audit-desc">{{ t('audit.description') }}</p>

      <div class="audit-summary-boxes">
        <div class="audit-box success">
          <span class="box-num mono">{{ validNumericUsersCount }}</span>
          <span class="box-label">{{ t('audit.validSubjectsBox') }}</span>
          <span class="box-sub mono">157722, 157730, 327727, 327723</span>
        </div>
        <div class="audit-box info">
          <span class="box-num mono">{{ summary.totalValidSessions }}</span>
          <span class="box-label">{{ t('audit.pairedSessionsBox') }}</span>
          <span class="box-sub">
            {{ t('audit.pairedSessionsSub', { tea: teaStats?.sessionCount || 0, tdah: tdahStats?.sessionCount || 0, intents: summary.totalValidIntents }) }}
          </span>
        </div>
        <div class="audit-box warning">
          <span class="box-num mono">{{ nominalUsersCount }}</span>
          <span class="box-label">{{ t('audit.nominalUsersBox') }}</span>
          <span class="box-sub">{{ t('audit.nominalUsersSub') }}</span>
        </div>
        <div class="audit-box danger">
          <span class="box-num mono">{{ discardedSessions.length }}</span>
          <span class="box-label">{{ t('audit.discardedSessionsBox') }}</span>
          <span class="box-sub">{{ t('audit.discardedSessionsSub') }}</span>
        </div>
      </div>
    </div>

    <div class="grid-2col">
      <!-- Tabela de Sessões Descartadas -->
      <div class="glass-card">
        <div class="card-head">
          <h3 class="card-title">{{ t('audit.discardedTableTitle') }}</h3>
          <span class="card-subtitle">{{ t('audit.discardedTableSubtitle') }}</span>
        </div>

        <div class="data-table-wrapper desktop-only">
          <table class="data-table">
            <thead>
              <tr>
                <th>{{ t('audit.colSession') }}</th>
                <th>{{ t('audit.colUserParticipant') }}</th>
                <th>{{ t('audit.colDuration') }}</th>
                <th>{{ t('audit.colIntents') }}</th>
                <th>{{ t('audit.colDiscardReason') }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="sess in discardedSessions" :key="sess.sessId + sess.roomId">
                <td class="mono font-bold">{{ sess.sessId }}</td>
                <td>
                  <div>{{ sess.participantName }}</div>
                  <div class="mono text-muted text-xs">{{ sess.participantId }}</div>
                </td>
                <td class="mono">{{ sess.duracaoSegundos }}s</td>
                <td class="mono">{{ sess.totalIntents }}</td>
                <td>
                  <span class="badge badge-discarded">{{ getDiscardReason(sess) }}</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="mobile-cards-list mobile-only">
          <div v-for="sess in discardedSessions" :key="'dmob-' + sess.sessId + sess.roomId" class="mobile-data-card">
            <div class="mob-audit-row">
              <strong class="mono">{{ sess.sessId }}</strong>
              <span class="mono text-xs text-muted">{{ sess.duracaoSegundos }}s &bull; {{ sess.totalIntents }} {{ t('audit.colIntents').toLowerCase() }}</span>
            </div>
            <div>
              <div class="font-bold">{{ sess.participantName }}</div>
              <div class="mono text-muted text-xs">{{ sess.participantId }}</div>
            </div>
            <span class="badge badge-discarded">{{ getDiscardReason(sess) }}</span>
          </div>
        </div>
      </div>

      <!-- Óculos e Dispositivos de VR Registrados -->
      <div class="glass-card">
        <div class="card-head">
          <h3 class="card-title">{{ t('audit.hardwareTitle') }}</h3>
          <span class="card-subtitle">{{ t('audit.hardwareSubtitle') }}</span>
        </div>
        <div class="headsets-list">
          <div class="headset-item">
            <div class="headset-icon">🥽</div>
            <div class="headset-info">
              <span class="headset-model">Meta / Oculus Quest 3</span>
              <span class="headset-id mono text-muted text-wrap-anywhere">ID: 11efa6eed840ae871b6ea0aeb52521dc</span>
              <span class="headset-date text-xs">{{ t('audit.registryPrefix', { date: '26/10/2026', institution: 'WilliamAcademy' }) }}</span>
            </div>
            <span class="badge badge-tea">Quest 3</span>
          </div>

          <div class="headset-item">
            <div class="headset-icon">🥽</div>
            <div class="headset-info">
              <span class="headset-model">Meta / Oculus Quest 3</span>
              <span class="headset-id mono text-muted text-wrap-anywhere">ID: 1e0d1b3680fb8b3614367dc38705fd90</span>
              <span class="headset-date text-xs">{{ t('audit.registryPrefix', { date: '23/10/2026', institution: 'WilliamAcademy' }) }}</span>
            </div>
            <span class="badge badge-tea">Quest 3</span>
          </div>

          <div class="headset-item">
            <div class="headset-icon">🥽</div>
            <div class="headset-info">
              <span class="headset-model">Meta / Oculus Quest 3</span>
              <span class="headset-id mono text-muted text-wrap-anywhere">ID: 6d99cb975e73120a127814c2a3ffc85e</span>
              <span class="headset-date text-xs">{{ t('audit.registryPrefix', { date: '05/10/2026', institution: 'WilliamAcademy' }) }}</span>
            </div>
            <span class="badge badge-tea">Quest 3</span>
          </div>

          <div class="headset-item">
            <div class="headset-icon">💻</div>
            <div class="headset-info">
              <span class="headset-model">{{ t('audit.controlStationLenovo') }}</span>
              <span class="headset-id mono text-muted text-wrap-anywhere">ID: 4c8232942794b40c7546b02ab8f27d750ecc8569</span>
              <span class="headset-date text-xs">{{ t('audit.registryPrefix', { date: '09/10/2026', institution: 'WilliamAcademy' }) }}</span>
            </div>
            <span class="badge" style="background: rgba(99, 102, 241, 0.2); color: #818cf8;">Lenovo</span>
          </div>

          <div class="headset-item">
            <div class="headset-icon">💻</div>
            <div class="headset-info">
              <span class="headset-model">Samsung 750QFG</span>
              <span class="headset-id mono text-muted text-wrap-anywhere">ID: 0e2bbe6dbfbe185d7e747e9eaa9ef492fdb2e10f</span>
              <span class="headset-date text-xs">{{ t('audit.registryPrefix', { date: '19/09/2026', institution: 'WilliamAcademy' }) }}</span>
            </div>
            <span class="badge" style="background: rgba(99, 102, 241, 0.2); color: #818cf8;">Samsung</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Tabela Geral de Usuários e Status de Auditoria -->
    <div class="glass-card">
      <div class="card-head">
        <h3 class="card-title">{{ t('audit.usersInventoryTitle') }}</h3>
        <span class="card-subtitle">{{ t('audit.usersInventorySubtitle', { count: auditUsers.length }) }}</span>
      </div>

      <div class="data-table-wrapper desktop-only">
        <table class="data-table">
          <thead>
            <tr>
              <th>{{ t('audit.colShortId') }}</th>
              <th>{{ t('audit.colRegisteredName') }}</th>
              <th>{{ t('audit.colEmail') }}</th>
              <th>{{ t('audit.colFormat') }}</th>
              <th>{{ t('audit.colLinkedSessions') }}</th>
              <th>{{ t('audit.colResearchStatus') }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="user in auditUsers" :key="user.id">
              <td class="mono font-bold">{{ user.id }}</td>
              <td class="font-bold">{{ user.nome || t('audit.unnamed') }}</td>
              <td class="mono text-muted text-xs text-wrap-anywhere">{{ user.email }}</td>
              <td>
                <span v-if="user.isNumeric" class="badge badge-valid">{{ t('audit.numericFormat') }}</span>
                <span v-else class="badge badge-discarded">{{ t('audit.nominalFormat') }}</span>
              </td>
              <td class="mono font-bold">{{ user.sessionsCount }}</td>
              <td>
                <span
                  class="badge"
                  :class="getStatusBadgeClass(user.statusCode)"
                >
                  {{ getUserStatus(user) }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="mobile-cards-list mobile-only">
        <div v-for="user in auditUsers" :key="'umob-' + user.id" class="mobile-data-card">
          <div class="mob-audit-row">
            <strong>{{ user.nome || t('audit.unnamed') }}</strong>
            <span class="mono text-xs text-muted">{{ user.id }}</span>
          </div>
          <div class="mono text-xs text-muted text-wrap-anywhere">{{ user.email }}</div>
          <div class="mob-audit-badges">
            <span v-if="user.isNumeric" class="badge badge-valid">{{ t('audit.numericFormat') }}</span>
            <span v-else class="badge badge-discarded">{{ t('audit.nominalFormat') }}</span>
            <span class="badge" :class="getStatusBadgeClass(user.statusCode)">
              {{ getUserStatus(user) }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useI18n } from '../utils/i18n.js';

const props = defineProps({
  auditUsers: {
    type: Array,
    required: true
  },
  discardedSessions: {
    type: Array,
    required: true
  },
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
  }
});

const { t } = useI18n();

const validNumericUsersCount = computed(() =>
  props.auditUsers.filter(u => u.statusCode === 'valid_with_sessions').length
);

const nominalUsersCount = computed(() =>
  props.auditUsers.filter(u => !u.isNumeric).length
);

function getDiscardReason(sess) {
  if (sess.discardReasonCode) {
    return t(`audit.reasons.${sess.discardReasonCode}`);
  }
  return sess.discardReason || '';
}

function getUserStatus(user) {
  if (user.statusCode) {
    return t(`audit.statuses.${user.statusCode}`);
  }
  return user.status || '';
}

function getStatusBadgeClass(code) {
  if (code === 'valid_with_sessions') return 'badge-valid';
  if (code === 'numeric_no_session') return 'badge-tdah';
  return 'badge-discarded';
}
</script>

<style scoped>
.audit-container {
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
}

.audit-methodology-card {
  background: linear-gradient(135deg, rgba(20, 30, 51, 0.95), rgba(15, 23, 42, 0.95));
}

body.theme-light .audit-methodology-card {
  background: var(--bg-card);
}

.audit-badge-row {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  margin-bottom: 0.65rem;
}

.audit-title {
  font-size: 1.35rem;
  font-weight: 800;
  color: var(--text-primary);
}

.audit-desc {
  font-size: 0.875rem;
  color: var(--text-secondary);
  line-height: 1.65;
  max-width: 950px;
  margin: 0.5rem 0 1.5rem 0;
}

.audit-summary-boxes {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 210px), 1fr));
  gap: 1rem;
}

.audit-box {
  background: var(--bg-subtle);
  border: 1px solid var(--border-color);
  border-radius: 0.75rem;
  padding: 1.1rem;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.audit-box.success { border-left: 4px solid #10b981; }
.audit-box.info { border-left: 4px solid #6366f1; }
.audit-box.warning { border-left: 4px solid #f59e0b; }
.audit-box.danger { border-left: 4px solid #ef4444; }

.box-num {
  font-size: 1.6rem;
  font-weight: 800;
  color: var(--text-primary);
}

.box-label {
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--text-primary);
}

.box-sub {
  font-size: 0.75rem;
  color: var(--text-muted);
}

.card-head {
  margin-bottom: 1.15rem;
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
  margin-top: 0.2rem;
}

.headsets-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.headset-item {
  display: flex;
  align-items: center;
  gap: 0.9rem;
  padding: 0.8rem 1rem;
  background: var(--bg-subtle);
  border: 1px solid var(--border-color);
  border-radius: 0.65rem;
  flex-wrap: wrap;
}

.headset-icon {
  font-size: 1.4rem;
  flex-shrink: 0;
}

.headset-info {
  flex: 1 1 200px;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.headset-model {
  font-weight: 700;
  font-size: 0.875rem;
  color: var(--text-primary);
}

.headset-id {
  font-size: 0.72rem;
}

.mob-audit-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.mob-audit-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.text-xs {
  font-size: 0.725rem;
}
</style>
