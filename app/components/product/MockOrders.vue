<template>
  <div class="mock">
    <header>
      <h3>{{ t('mock.dash') }}</h3>
    </header>
    <div class="kpis">
      <article>
        <small>{{ t('mock.orders') }}</small>
        <strong>{{ digits('1,284') }}</strong>
      </article>
      <article>
        <small>{{ t('mock.shipments') }}</small>
        <strong>{{ digits('928') }}</strong>
      </article>
      <article class="hot">
        <small>{{ t('mock.inTransit') }}</small>
        <strong>{{ digits('146') }}</strong>
      </article>
    </div>
    <table>
      <thead>
        <tr>
          <th>{{ t('mock.parcel') }}</th>
          <th>{{ t('mock.carrier') }}</th>
          <th>{{ t('mock.status') }}</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td class="code">TP-92831</td>
          <td>{{ t('mock.post') }}</td>
          <td><span class="pill go">{{ t('mock.inTransit') }}</span></td>
        </tr>
        <tr>
          <td class="code">TP-92814</td>
          <td>Tipax</td>
          <td><span class="pill wait">{{ t('mock.hub') }}</span></td>
        </tr>
        <tr>
          <td class="code">TP-92790</td>
          <td>AloPeyk</td>
          <td><span class="pill done">{{ t('mock.delivered') }}</span></td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
const { t, digits } = useCopy()
</script>

<style scoped>
.mock {
  display: flex;
  flex-direction: column;
  gap: 18px;
  height: 100%;
  padding: 22px;
  background:
    radial-gradient(ellipse at 100% 0%, rgba(255, 84, 22, 0.14), transparent 42%),
    linear-gradient(180deg, #141c28, #10141c);
  color: #f4f1ea;
  border: 1px solid #243449;
  border-radius: var(--tapin-radius-lg);
  box-shadow: var(--shadow-lg);
}

header {
  display: flex;
  align-items: center;
  min-height: 28px;
}

h3 {
  margin: 0;
  font-size: 1.05rem;
  font-weight: 900;
  letter-spacing: 0;
}

.kpis {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}

article {
  padding: 14px 14px 12px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.07);
  border-radius: 14px;
}

article.hot {
  background: rgba(255, 84, 22, 0.12);
  border-color: rgba(255, 84, 22, 0.28);
}

small {
  display: block;
  margin-bottom: 8px;
  color: #9aa8bb;
  font-size: 0.78rem;
  font-weight: 800;
}

article.hot small {
  color: #ffc4a8;
}

strong {
  display: block;
  font-size: clamp(1.45rem, 2.4vw, 1.85rem);
  font-weight: 900;
  letter-spacing: 0.01em;
  line-height: 1;
}

table {
  width: 100%;
  flex: 1;
  border-collapse: separate;
  border-spacing: 0;
  font-size: 0.9rem;
}

th,
td {
  text-align: start;
  padding: 11px 10px;
}

th {
  color: #8b96a8;
  font-size: 0.75rem;
  font-weight: 800;
  border-bottom: 1px solid #243449;
}

td {
  font-weight: 700;
  border-bottom: 1px solid rgba(36, 52, 73, 0.85);
}

tbody tr:last-child td {
  border-bottom: 0;
}

.code {
  font-variant-numeric: tabular-nums;
  font-weight: 800;
  color: #fff;
}

.pill {
  display: inline-flex;
  align-items: center;
  padding: 4px 9px;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 800;
  white-space: nowrap;
}

.go {
  color: #ffd8c6;
  background: rgba(255, 84, 22, 0.18);
}

.wait {
  color: #d7e0ea;
  background: rgba(255, 255, 255, 0.08);
}

.done {
  color: #b7f5dd;
  background: rgba(62, 230, 176, 0.14);
}

@media (max-width: 520px) {
  .kpis {
    grid-template-columns: 1fr;
  }

  .mock {
    overflow-x: auto;
  }

  table {
    min-width: 420px;
  }
}
</style>
