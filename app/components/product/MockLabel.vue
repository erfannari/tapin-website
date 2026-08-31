<template>
  <div class="wrap">
    <div class="pack">
      <aside class="stub">
        <div class="body">
          <p class="kicker">{{ text({ fa: 'خلاصه فاکتور', en: 'Invoice summary' }) }}</p>
          <div class="sum">
            <span>INV-1403-92831</span>
            <strong>{{ digits('147,913') }} {{ text({ fa: 'ریال', en: 'IRR' }) }}</strong>
          </div>
          <p class="sub">TP-92831 · {{ t('mock.post') }} · {{ digits('1,200') }} g</p>
        </div>
        <svg class="edge" viewBox="0 0 440 40" preserveAspectRatio="none" aria-hidden="true">
          <path class="paper" d="M0 0 H440 V4
            C431 4 426 19 418 9
            C410 0 403 24 394 11
            C387 3 381 8 372 22
            C361 36 351 5 340 13
            C332 20 325 2 314 10
            C303 21 294 4 283 16
            C272 31 261 6 249 12
            C239 20 231 1 220 14
            C209 28 198 5 186 11
            C176 18 167 2 155 15
            C143 32 132 6 120 13
            C110 22 102 3 90 10
            C78 21 68 2 56 14
            C44 28 33 5 21 11
            C12 16 6 3 0 18 Z" />
          <path class="sides" d="M0.7 0 V18 M439.3 0 V4" />
            C431 4 426 19 418 9
            C410 0 403 24 394 11
            C387 3 381 8 372 22
            C361 36 351 5 340 13
            C332 20 325 2 314 10
            C303 21 294 4 283 16
            C272 31 261 6 249 12
            C239 20 231 1 220 14
            C209 28 198 5 186 11
            C176 18 167 2 155 15
            C143 32 132 6 120 13
            C110 22 102 3 90 10
            C78 21 68 2 56 14
            C44 28 33 5 21 11
            C12 16 6 3 0 18" />
        </svg>
      </aside>

      <article class="invoice">
        <header>
          <div>
            <b>TAPIN</b>
            <small>{{ text({ fa: 'فاکتور خدمات ارسال', en: 'Shipping invoice' }) }}</small>
          </div>
          <div class="ids">
            <span>INV-1403-92831</span>
            <span>{{ digits('1403/06/09') }} · {{ digits('12:18') }}</span>
          </div>
        </header>

        <dl>
          <div>
            <dt>{{ text({ fa: 'فروشنده', en: 'Seller' }) }}</dt>
            <dd>{{ text({ fa: 'شرکت توسعه تجارت هوشمند ماد', en: 'MAD Intelligent Commerce' }) }}</dd>
            <dd>{{ text({ fa: 'تهران، جمال‌زاده شمالی، پلاک ۱۰', en: 'N. Jamalzadeh 10, Tehran' }) }}</dd>
            <dd>{{ text({ fa: 'شناسه ملی ۱۴۰۰۴۸۳۹۵۲۸', en: 'National ID 14004839528' }) }}</dd>
          </div>
          <div>
            <dt>{{ text({ fa: 'خریدار', en: 'Buyer' }) }}</dt>
            <dd>{{ text({ fa: 'فروشگاه نور', en: 'Noor Store' }) }}</dd>
            <dd>{{ text({ fa: 'علی رضایی · اصفهان، چهارباغ ۱۸', en: 'Ali Rezaei · Chaharbagh 18, Isfahan' }) }}</dd>
            <dd>{{ digits('0913 123 4567') }}</dd>
          </div>
        </dl>

        <ul class="facts">
          <li>{{ text({ fa: 'مبدأ', en: 'From' }) }} تهران</li>
          <li>{{ text({ fa: 'مقصد', en: 'To' }) }} اصفهان</li>
          <li>{{ text({ fa: 'وزن', en: 'Weight' }) }} {{ digits('1,200') }} g</li>
          <li>{{ text({ fa: 'ابعاد', en: 'Size' }) }} {{ digits('30') }}×{{ digits('20') }}×{{ digits('15') }}</li>
          <li>{{ text({ fa: 'پرداخت', en: 'Pay' }) }} {{ text({ fa: 'آنلاین', en: 'Online' }) }}</li>
        </ul>

        <table>
          <thead>
            <tr>
              <th>{{ text({ fa: 'شرح', en: 'Item' }) }}</th>
              <th>{{ text({ fa: 'مبلغ', en: 'Amount' }) }}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>{{ t('mock.post') }} · {{ t('mock.route') }}</td>
              <td>{{ digits('135,700') }}</td>
            </tr>
            <tr>
              <td>{{ text({ fa: 'بیمه مرسوله', en: 'Insurance' }) }}</td>
              <td>{{ digits('0') }}</td>
            </tr>
            <tr>
              <td>{{ text({ fa: 'بسته‌بندی / کارتن', en: 'Packaging' }) }}</td>
              <td>{{ digits('0') }}</td>
            </tr>
            <tr>
              <td>{{ text({ fa: 'مالیات بر ارزش افزوده', en: 'VAT' }) }}</td>
              <td>{{ digits('12,213') }}</td>
            </tr>
          </tbody>
          <tfoot>
            <tr>
              <th>{{ text({ fa: 'قابل پرداخت', en: 'Total due' }) }}</th>
              <th>{{ digits('147,913') }}</th>
            </tr>
          </tfoot>
        </table>
        <p class="foot">{{ text({ fa: 'مرسوله TP-92831 · بارکد ۲۱۲۴۲۰۰۰۵۱۲۷۰۵۵۵۵۲۲۱', en: 'Shipment TP-92831 · Barcode 21242000512705555221' }) }}</p>
      </article>
    </div>
  </div>
</template>

<script setup lang="ts">
const { t, text, digits } = useCopy()
</script>

<style scoped>
.wrap {
  height: 100%;
  min-height: 360px;
  display: grid;
  place-items: center;
}

.pack {
  width: min(100%, 460px);
}

.stub {
  position: relative;
  z-index: 2;
  margin: 0 12px 18px;
  color: #12151c;
  transform: rotate(-3.2deg) translateY(-10px);
  transform-origin: 86% 0;
  filter: drop-shadow(0 12px 16px rgba(12, 16, 22, 0.12));
}

html[dir='ltr'] .stub {
  transform: rotate(3.2deg) translateY(-10px);
  transform-origin: 14% 0;
}

.body {
  padding: 12px 16px 8px;
  background: #fff8f3;
  border: 1px solid #eadfd3;
  border-bottom: 0;
}

.edge {
  display: block;
  width: calc(100% + 2px);
  height: 40px;
  margin-inline: -1px;
  margin-top: -1px;
}

html[dir='ltr'] .edge {
  transform: scaleX(-1);
}

.paper {
  fill: #fff8f3;
}

.rip {
  fill: none;
  stroke: #b9a48e;
  stroke-width: 1.2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.sides {
  fill: none;
  stroke: #eadfd3;
  stroke-width: 1.2;
}

.kicker {
  margin: 0 0 6px;
  color: var(--tapin-primary);
  font-size: 0.7rem;
  font-weight: 800;
}

.sum {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 12px;
}

.sum span {
  font-size: 0.78rem;
  font-weight: 700;
  color: #5b6573;
}

.sum strong {
  font-size: 1.15rem;
}

.sub {
  margin: 6px 0 0;
  font-size: 0.75rem;
  font-weight: 700;
  color: #5b6573;
}

.invoice {
  padding: 18px 16px 14px;
  background: #fff;
  color: #12151c;
  border: 1px solid #e6dfd4;
  border-radius: 10px;
  box-shadow: 0 18px 28px rgba(12, 16, 22, 0.08);
}

header {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
  padding-bottom: 10px;
  border-bottom: 1px solid #eee7dc;
}

header b {
  display: block;
  letter-spacing: 0.08em;
}

header small,
.ids span {
  display: block;
  color: #6b7380;
  font-size: 0.75rem;
  font-weight: 700;
}

.ids {
  text-align: end;
}

dl {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin: 0 0 10px;
}

dt {
  color: #7a8492;
  font-size: 0.68rem;
  font-weight: 800;
  margin-bottom: 4px;
}

dd {
  margin: 0;
  font-size: 0.78rem;
  line-height: 1.5;
  font-weight: 700;
}

.facts {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  list-style: none;
  margin: 0 0 12px;
  padding: 0;
}

.facts li {
  padding: 4px 8px;
  border: 1px solid #eee7dc;
  border-radius: 999px;
  font-size: 0.7rem;
  font-weight: 700;
  color: #5b6573;
}

table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.78rem;
}

th,
td {
  text-align: start;
  padding: 6px 0;
  border-top: 1px solid #eee7dc;
}

tfoot th {
  font-size: 0.9rem;
}

.foot {
  margin: 10px 0 0;
  color: #6b7380;
  font-size: 0.72rem;
  font-weight: 700;
}

@media (max-width: 520px) {
  dl {
    grid-template-columns: 1fr;
  }
}
</style>
