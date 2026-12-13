<script setup lang="ts">
/**
 * Saving an Uzcard or Humo card for «Pay and renew every month» (inPAY API v2),
 * in DocMaster's own form: on the billing page, and in the bot through the
 * mini-app (telegram/billing.py opens /app/billing?plan=…&way=renew).
 *
 * The number, expiry and phone go to the server once, which hands them to inPAY
 * and keeps none of them. inPAY texts a code to the card's phone; the code
 * confirms the card, and the server then pays for the plan once and turns
 * renewal on. The details stay in this form only while a new code may be needed,
 * and are cleared once the card is saved, or when the form goes away.
 */
import type { SavedCardState } from '../../generated/api/types'
const props = defineProps<{ plan: string; price: string }>()
const emit = defineEmits<{ saved: [card: SavedCardState]; refused: [error: any] }>()
const { t } = useLocale()
const ws = useWorkspace()
const number = ref('')
const expiry = ref('')
const phone = ref('')
const code = ref('')
// The card inPAY texted a code for, while that code is awaited.
const card = ref<SavedCardState | null>(null)
const busy = ref(false)
const error = ref('')
// The field the server found wrong, to mark it.
const wrong = ref('')
const wait = ref(0)
let ticker: ReturnType<typeof setInterval> | undefined
const codeInput = ref<HTMLInputElement>()

const digits = (value: string) => value.replace(/\D/g, '')
const numberDigits = computed(() => digits(number.value))
const expiryDigits = computed(() => digits(expiry.value))
const phoneDigits = computed(() => digits(phone.value))
const month = computed(() => Number(expiryDigits.value.slice(0, 2)))
const complete = computed(
  () =>
    numberDigits.value.length === 16 &&
    expiryDigits.value.length === 4 &&
    month.value >= 1 &&
    month.value <= 12 &&
    phoneDigits.value.length === 9,
)

// The fields take whatever is typed or pasted ("+998 90 …", "8600-1234-…"): each keeps its own digits, so none has a
// maxlength that would cut a paste short before it is read.
/** 8600 1234 1234 1234, as it is printed on the card. */
function typeNumber(event: Event) {
  number.value = digits((event.target as HTMLInputElement).value)
    .slice(0, 16)
    .replace(/(\d{4})(?=\d)/g, '$1 ')
  wrong.value = wrong.value === 'card_number' ? '' : wrong.value
}
/** MM/YY. */
function typeExpiry(event: Event) {
  const value = digits((event.target as HTMLInputElement).value).slice(0, 4)
  expiry.value = value.length > 2 ? `${value.slice(0, 2)}/${value.slice(2)}` : value
  wrong.value = wrong.value === 'expiry' ? '' : wrong.value
}
/** The nine digits after +998, as 90 123 45 67; a pasted +998… loses its country code. */
function typePhone(event: Event) {
  let value = digits((event.target as HTMLInputElement).value)
  if (value.length > 9 && value.startsWith('998')) value = value.slice(3)
  value = value.slice(0, 9)
  phone.value = [value.slice(0, 2), value.slice(2, 5), value.slice(5, 7), value.slice(7, 9)].filter(Boolean).join(' ')
  wrong.value = wrong.value === 'phone' ? '' : wrong.value
}

function countDown(seconds: number) {
  if (ticker) clearInterval(ticker)
  wait.value = Math.max(0, Math.round(seconds))
  ticker = setInterval(() => {
    wait.value = Math.max(0, wait.value - 1)
    if (!wait.value && ticker) {
      clearInterval(ticker)
      ticker = undefined
    }
  }, 1000)
}
function failed(e: any) {
  const answer = e?.data?.error
  error.value = answer?.message || t('genericError')
  wrong.value = answer?.code === 'card_details_invalid' ? String(answer.message_params?.field || '') : ''
  emit('refused', e)
}

/** The card to inPAY, which texts a code to its phone. Asked again, it sends a new code. */
async function send() {
  if (!complete.value || busy.value) return
  busy.value = true
  error.value = ''
  try {
    card.value = await ws.api<SavedCardState>('/billing/cards', {
      method: 'POST',
      body: {
        plan: props.plan,
        card_number: numberDigits.value,
        expiry: `${expiryDigits.value.slice(0, 2)}/${expiryDigits.value.slice(2)}`,
        phone: `998${phoneDigits.value}`,
      },
    })
    code.value = ''
    countDown(card.value.resend_in ?? 60)
    await nextTick()
    codeInput.value?.focus()
  } catch (e: any) {
    failed(e)
  } finally {
    busy.value = false
  }
}
/** The code from the SMS: the card is saved, and the plan paid for. */
async function confirm() {
  const current = card.value
  if (!current || !code.value.trim() || busy.value) return
  busy.value = true
  error.value = ''
  try {
    const saved = await ws.api<SavedCardState>(`/billing/cards/${current.id}/verify`, {
      method: 'POST',
      body: { code: code.value.trim() },
    })
    forget()
    emit('saved', saved)
  } catch (e: any) {
    failed(e)
    // An expired code needs a new one at once.
    if (e?.data?.error?.code === 'card_code_expired') wait.value = 0
  } finally {
    busy.value = false
  }
}
/** Back to the card's details, to correct them or use another card. */
function change() {
  card.value = null
  code.value = ''
  error.value = ''
}
function forget() {
  number.value = expiry.value = phone.value = code.value = ''
  card.value = null
  if (ticker) clearInterval(ticker)
  ticker = undefined
}
onBeforeUnmount(forget)
</script>

<template>
  <div class="card-save" data-testid="card-form">
    <ErrorBanner v-if="error" :message="error" />
    <!-- The card's details: sent once, never kept here or on the server. -->
    <form v-if="!card" class="card-save-form" autocomplete="on" @submit.prevent="send">
      <label class="form-field card-save-number"
        ><span>{{ t('cardFormNumber') }}</span
        ><input
          :value="number"
          name="cc-number"
          autocomplete="cc-number"
          inputmode="numeric"
          placeholder="8600 0000 0000 0000"
          :aria-invalid="wrong === 'card_number' || undefined"
          data-testid="card-number"
          @input="typeNumber"
      /></label>
      <div class="card-save-row">
        <label class="form-field"
          ><span>{{ t('cardFormExpiry') }}</span
          ><input
            :value="expiry"
            name="cc-exp"
            autocomplete="cc-exp"
            inputmode="numeric"
            :placeholder="t('cardFormExpiryHint')"
            :aria-invalid="wrong === 'expiry' || undefined"
            data-testid="card-expiry"
            @input="typeExpiry"
        /></label>
        <label class="form-field"
          ><span>{{ t('cardFormPhone') }}</span
          ><span class="card-save-phone"
            ><span aria-hidden="true">+998</span
            ><input
              :value="phone"
              name="tel-national"
              type="tel"
              autocomplete="tel-national"
              inputmode="tel"
              placeholder="90 123 45 67"
              :aria-label="t('cardFormPhone')"
              :aria-invalid="wrong === 'phone' || undefined"
              data-testid="card-phone"
              @input="typePhone" /></span
        ></label>
      </div>
      <p class="field-hint">{{ t('cardFormNote') }}</p>
      <button class="button primary" :disabled="busy || !complete" data-testid="card-send">
        {{ busy ? t('working') : t('cardFormSend') }}<AppIcon name="right" :size="17" />
      </button>
    </form>

    <!-- The code inPAY texted to the card's phone. -->
    <form v-else class="card-save-form" @submit.prevent="confirm">
      <p class="card-save-sent" data-testid="card-code-sent">
        {{ t('cardCodeSent', { phone: card.phone || '+998 ' + phone, last4: card.last4 }) }}
      </p>
      <label class="form-field"
        ><span>{{ t('cardCodeLabel') }}</span
        ><input
          ref="codeInput"
          v-model="code"
          name="one-time-code"
          autocomplete="one-time-code"
          maxlength="10"
          spellcheck="false"
          data-testid="card-code"
      /></label>
      <button class="button primary" :disabled="busy || !code.trim()" data-testid="card-verify">
        {{ busy ? t('working') : t('cardCodePay', { price }) }}<AppIcon name="right" :size="17" />
      </button>
      <div class="card-save-again">
        <button
          class="text-link"
          type="button"
          :disabled="busy || wait > 0"
          data-testid="card-resend"
          @click="send"
        >
          {{ wait > 0 ? t('cardCodeResendIn', { seconds: wait }) : t('cardCodeResend') }}
        </button>
        <button class="text-link" type="button" :disabled="busy" data-testid="card-change" @click="change">
          {{ t('cardChangeCard') }}
        </button>
      </div>
    </form>
  </div>
</template>

<style scoped>
.card-save-form {
  display: grid;
  gap: var(--space-3);
}
.card-save-form .form-field {
  margin-bottom: 0;
}
.card-save-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.4fr);
  gap: var(--space-3);
}
.card-save-phone {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}
.card-save-phone > span {
  color: var(--muted);
  font-variant-numeric: tabular-nums;
}
.card-save-phone input {
  flex: 1;
  min-width: 0;
}
.card-save-form input {
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.02em;
}
.card-save-form input[aria-invalid='true'] {
  border-color: var(--error);
}
.card-save-form .field-hint,
.card-save-sent {
  margin: 0;
}
.card-save-again {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-4);
}
@media (max-width: 420px) {
  .card-save-row {
    grid-template-columns: 1fr;
  }
}
</style>
