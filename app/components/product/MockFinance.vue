<template>
  <div class="fin">
    <div class="top">
      <span>{{ text({ fa: 'گردش مالی', en: 'Finance' }) }}</span>
      <span class="dot">{{ text({ fa: 'شهریور ۱۴۰۳', en: 'Shahrivar 1403' }) }}</span>
    </div>

    <div class="hero">
      <div>
        <small>{{ text({ fa: 'جمع گردش ماه', en: 'Month volume' }) }}</small>
        <strong>{{ digits('248,500,000') }}</strong>
      </div>
      <em>{{ text({ fa: '+۱۲٪ نسبت به مرداد', en: '+12% vs last month' }) }}</em>
    </div>

    <svg class="chart" viewBox="0 0 320 108" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="revFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ff5416" stop-opacity="0.35" />
          <stop offset="100%" stop-color="#ff5416" stop-opacity="0" />
        </linearGradient>
        <linearGradient id="costFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#3ee6b0" stop-opacity="0.22" />
          <stop offset="100%" stop-color="#3ee6b0" stop-opacity="0" />
        </linearGradient>
      </defs>
      <g class="grid" stroke="#243449" stroke-width="1">
        <line x1="0" y1="22" x2="320" y2="22" />
        <line x1="0" y1="48" x2="320" y2="48" />
        <line x1="0" y1="74" x2="320" y2="74" />
        <line x1="0" y1="100" x2="320" y2="100" />
      </g>
      <path d="M0 86 L 0 58 C 28 54, 46 28, 72 34 S 118 18, 148 30 S 198 14, 232 26 S 288 20, 320 16 L 320 86 Z" fill="url(#revFill)" />
      <path d="M0 86 L 0 70 C 32 66, 58 58, 88 62 S 140 50, 176 56 S 230 44, 268 50 S 300 46, 320 42 L 320 86 Z" fill="url(#costFill)" />
      <path d="M0 58 C 28 54, 46 28, 72 34 S 118 18, 148 30 S 198 14, 232 26 S 288 20, 320 16" fill="none" stroke="#ff5416" stroke-width="2.4" stroke-linecap="round" />
      <path d="M0 70 C 32 66, 58 58, 88 62 S 140 50, 176 56 S 230 44, 268 50 S 300 46, 320 42" fill="none" stroke="#3ee6b0" stroke-width="2" stroke-linecap="round" />
      <circle cx="320" cy="16" r="3.4" fill="#ff5416" />
      <circle cx="320" cy="42" r="3" fill="#3ee6b0" />
    </svg>
    <div class="legend">
      <span class="rev">{{ text({ fa: 'گردش', en: 'Volume' }) }}</span>
      <span class="cst">{{ t('mock.cost') }}</span>
    </div>

    <ul class="kpis">
      <li>
        <small>{{ text({ fa: 'کیف پول', en: 'Wallet' }) }}</small>
        <b>{{ digits('82,400,000') }}</b>
      </li>
      <li>
        <small>{{ text({ fa: 'تسویه شده', en: 'Settled' }) }}</small>
        <b>{{ digits('164,100,000') }}</b>
      </li>
      <li>
        <small>{{ text({ fa: 'در انتظار', en: 'Pending' }) }}</small>
        <b>{{ digits('2,000,000') }}</b>
      </li>
    </ul>

    <ul class="rows">
      <li><span>{{ t('mock.cost') }}</span><b>{{ digits('48,250,000') }}</b></li>
      <li><span>{{ text({ fa: 'پس‌کرایه / COD', en: 'COD' }) }}</span><b>{{ digits('12,800,000') }}</b></li>
      <li><span>{{ t('mock.count') }}</span><b>{{ digits('3,482') }}</b></li>
      <li><span>{{ text({ fa: 'میانگین هر مرسوله', en: 'Avg / shipment' }) }}</span><b>{{ digits('71,367') }}</b></li>
    </ul>

    <ul class="tx">
      <li>
        <span>{{ text({ fa: 'تسویه پست', en: 'Post settlement' }) }}</span>
        <b class="out">− {{ digits('18,400,000') }}</b>
      </li>
      <li>
        <span>{{ text({ fa: 'شارژ کیف پول', en: 'Wallet top-up' }) }}</span>
        <b class="in">+ {{ digits('50,000,000') }}</b>
      </li>
      <li>
        <span>{{ text({ fa: 'تسویه تیپاکس', en: 'Tipax settlement' }) }}</span>
        <b class="out">− {{ digits('9,120,000') }}</b>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
const { t, text, digits } = useCopy()
</script>

<style scoped>
.fin {
  display: grid;
  align-content: start;
  gap: 10px;
  height: 100%;
  padding: 18px 18px 14px;
  background: #07111c;
  color: #f4f1ea;
  border-radius: var(--tapin-radius-lg);
  border: 1px solid #243449;
}

.top {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  font-size: 0.82rem;
  font-weight: 700;
  color: #c5d0dc;
}

.dot {
  color: #9aa8bb;
}

.hero {
  display: flex;
  justify-content: space-between;
  align-items: end;
  gap: 12px;
}

.hero small {
  display: block;
  margin-bottom: 4px;
  color: #9aa8bb;
  font-size: 0.72rem;
  font-weight: 700;
}

.hero strong {
  font-size: clamp(1.45rem, 3vw, 1.85rem);
  line-height: 1;
  letter-spacing: 0.01em;
}

.hero em {
  margin-bottom: 2px;
  padding: 4px 8px;
  border-radius: 999px;
  background: #12362c;
  color: #3ee6b0;
  font-style: normal;
  font-size: 0.72rem;
  font-weight: 800;
  white-space: nowrap;
}

.chart {
  width: 100%;
  height: 92px;
  display: block;
}

.legend {
  display: flex;
  gap: 14px;
  margin-top: -4px;
  font-size: 0.7rem;
  font-weight: 700;
  color: #9aa8bb;
}

.legend span::before {
  content: '';
  display: inline-block;
  width: 8px;
  height: 8px;
  margin-inline-end: 6px;
  border-radius: 99px;
  background: #3ee6b0;
}

.legend .rev::before {
  background: #ff5416;
}

.kpis {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
  list-style: none;
  margin: 0;
  padding: 0;
}

.kpis li {
  padding: 10px 10px 9px;
  background: #102033;
  border: 1px solid #243449;
  border-radius: 10px;
}

.kpis small,
.rows span,
.tx span {
  color: #9aa8bb;
  font-size: 0.7rem;
  font-weight: 700;
}

.kpis small {
  display: block;
  margin-bottom: 6px;
}

.kpis b {
  font-size: 0.92rem;
}

.rows,
.tx {
  list-style: none;
  margin: 0;
  padding: 0;
}

.rows li,
.tx li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 8px 0;
  border-top: 1px solid #243449;
  font-size: 0.82rem;
}

.tx {
  margin-top: 2px;
}

.tx li:first-child {
  border-top: 1px dashed #33465c;
}

.in {
  color: #3ee6b0;
}

.out {
  color: #ff8a62;
}

@media (max-width: 520px) {
  .kpis {
    grid-template-columns: 1fr;
  }

  .hero {
    flex-wrap: wrap;
  }
}
</style>
