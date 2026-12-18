import { chromium } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import path from 'node:path'

// A finished task asks how its service did (JobRating.vue; the server decides when,
// document-platform apps/core/ratings.py). The API is a fixture that answers as the
// server does: a star is saved at once and can be changed, below five a comment is
// asked for, "Not now" puts the question off, a task not asked about has no card.
const origin = process.env.RATING_WEB_ORIGIN || 'http://127.0.0.1:3002'
assert.ok(['127.0.0.1', 'localhost'].includes(new URL(origin).hostname), 'Use the local web server')
const output = path.resolve(process.env.RATING_ARTIFACT_DIR || '../studio-review/job-rating')
await fs.mkdir(output, { recursive: true })
const browser = await chromium.launch({ headless: true, channel: 'chrome' })
const checks = []
const errors = []
const unexpected = []

const account = {
  id: '00000000-0000-4000-8000-777777777777', display_name: 'Malika Yusupova', locale: 'en', time_zone: 'UTC',
  mode: 'general', plan: 'free', preferences: {}, telegram_user_id: 7700123,
  login_methods: { email: false, google: false, telegram: true },
}
const week = { starts_at: '2026-11-29T19:00:00Z', resets_at: '2026-12-06T19:00:00Z', time_zone: 'Asia/Tashkent' }
const allowance = (limit, used) => ({ limit, used, remaining: limit === null ? null : limit - used })
const usage = { plan: 'free', week, resets_at: week.resets_at, edits_per_file: 3, ai_documents: allowance(5, 1), file_jobs: allowance(15, 3) }
const limits = (documents, files, edits) => ({ weekly_ai_documents: documents, weekly_file_jobs: files, edits_per_file: edits, saved_workflows: 20 })
const plans = [
  { id: 'free', name: 'Free', price_uzs: null, discount: null, limits: limits(5, 15, 3) },
  { id: 'plus', name: 'Plus', price_uzs: 20000, discount: null, limits: limits(20, null, 10) },
]
const feature = (id) => ({ id, name: id, category: 'pdf', enabled: true, eligible: true, parameters: {} })

// One task per case; its rating is the server's row, changed by what is posted.
const ID = (n) => `00000000-0000-4000-8000-0000000005${String(n).padStart(2, '0')}`
const asked = (service, category = '') =>
  ({ service, category, stars: null, comment: '', rated_at: null, ask: true, asks_comment: false })
const cases = {
  ask: [ID(1), 'pdf.compress', asked('pdf.compress')],
  five: [ID(2), 'pdf.compress', asked('pdf.compress')],
  later: [ID(3), 'pdf.merge', asked('pdf.merge')],
  none: [ID(4), 'pdf.merge', null],
  rated: [ID(5), 'pdf.merge', { ...asked('pdf.merge'), stars: 4, rated_at: '2026-11-30T10:00:00Z', ask: false, asks_comment: true }],
  ratedPhone: [ID(13), 'pdf.merge', { ...asked('pdf.merge'), stars: 2, rated_at: '2026-11-30T10:00:00Z', ask: false, asks_comment: true }],
  keys: [ID(6), 'pdf.compress', asked('pdf.compress')],
  refused: [ID(7), 'pdf.compress', asked('pdf.compress')],
  category: [ID(8), 'ai.pdf_topic', asked('ai.pdf_topic', 'pdf.kurs_ishi')],
  uz: [ID(9), 'pdf.compress', asked('pdf.compress')],
  ru: [ID(10), 'pdf.compress', asked('pdf.compress')],
  dark: [ID(11), 'pdf.compress', asked('pdf.compress')],
  miniApp: [ID(12), 'pdf.compress', asked('pdf.compress')],
}
const jobs = new Map()
for (const [id, featureId, rating] of Object.values(cases)) {
  const artifact = id.replace(/5(\d\d)$/, '6$1')
  jobs.set(id, {
    id, feature_id: featureId, status: 'succeeded', created_at: '2026-12-01T09:00:00Z', started_at: '2026-12-01T09:00:01Z',
    completed_at: '2026-12-01T09:00:04Z', warnings: [], error: null, parameters: {}, origin_channel: 'web', rating,
    artifacts: [{ id: artifact, file_id: artifact, name: 'Quarterly report-compressed.pdf', size_bytes: 182000, role: 'output',
      mime_type: 'application/pdf', state: 'ready', expires_at: '2026-12-02T09:00:04Z',
      download_url: `/api/v1/artifacts/${artifact}/download`, preview_url: null }],
  })
}
/** What each task's rating was sent, in order. */
const posts = new Map()

/** Telegram's WebApp, recording what it is asked (tests/mini-app.mjs has the whole fake). */
function fakeTelegram() {
  const calls = []
  const button = () => ({ setParams() {}, show() {}, hide() {}, showProgress() {}, hideProgress() {}, onClick() {}, offClick() {} })
  window.Telegram = {
    WebApp: {
      initData: 'auth_date=1&hash=fixture&user=%7B%22id%22%3A7700123%7D',
      initDataUnsafe: { user: { id: 7700123, allows_write_to_pm: true } },
      version: '8.0', platform: 'ios', colorScheme: 'light', viewportStableHeight: innerHeight,
      themeParams: { bg_color: '#ffffff', text_color: '#000000', hint_color: '#999999', link_color: '#2481cc',
        button_color: '#2481cc', button_text_color: '#ffffff', secondary_bg_color: '#efeff4', section_bg_color: '#ffffff' },
      isVersionAtLeast: (version) => Number(version) <= 8.0,
      ready() {}, expand() {}, close() {}, setHeaderColor() {}, setBackgroundColor() {}, setBottomBarColor() {},
      openLink() {}, openTelegramLink() {}, onEvent() {}, offEvent() {},
      HapticFeedback: {
        selectionChanged() { calls.push('selection') },
        impactOccurred(kind) { calls.push(kind) },
        notificationOccurred(kind) { calls.push(kind) },
      },
      MainButton: button(), BackButton: button(), SettingsButton: button(), SecondaryButton: button(),
    },
  }
  window.__haptics = calls
}

async function open({ width = 1440, telegram = false } = {}) {
  const context = await browser.newContext({ viewport: { width, height: width < 768 ? 844 : 900 }, reducedMotion: 'reduce' })
  if (telegram) await context.addInitScript(fakeTelegram)
  await context.route('**/*', (route) => {
    const url = new URL(route.request().url())
    if (url.origin === origin || url.protocol === 'data:') return route.continue()
    if (url.hostname === 'telegram.org') return route.fulfill({ contentType: 'application/javascript', body: '' })
    return route.abort('blockedbyclient')
  })
  await context.route(`${origin}/api/v1/**`, async (route) => {
    const request = route.request()
    const url = new URL(request.url())
    const endpoint = url.pathname.replace('/api/v1', '')
    const method = request.method()
    const json = (value, status = 200) => route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(value) })
    if (endpoint === '/auth/session') return json({ user: account, development_login_enabled: false, csrf_token: 'fixture' })
    if (endpoint === '/auth/telegram/miniapp') return json({ user: account })
    if (endpoint === '/me') return json(account)
    if (endpoint === '/catalog') return json({ features: ['pdf.compress', 'pdf.merge'].map(feature), draft: false })
    if (endpoint === '/plans') return json({ plans, currency: 'UZS', period_seconds: 2592000, draft: false })
    if (endpoint === '/usage') return json(usage)
    if (endpoint === '/channels') return json({ required: false, joined: true, channels: [] })
    // IELTS is shown to no account here (tests/ielts-writing.mjs covers it).
    if (endpoint === '/ielts/config') return json({ available: false })
    if (endpoint === '/studio/config')
      return json({ provider: { mode: 'openai', configured: true }, default_pages: 10,
        features: [{ id: 'ai.pdf_topic', name: 'PDF Document', eligible: true }] })
    // The category's own name, in the page's language, as /studio/categories gives it.
    if (endpoint === '/studio/categories') {
      const label = { en: 'Course paper', uz: 'Kurs ishi', ru: 'Курсовая работа' }[url.searchParams.get('locale') || 'en']
      return json({ features: { 'ai.pdf_topic': [{ id: 'pdf.kurs_ishi', kind: 'category', label, hint: null }] } })
    }
    if (endpoint === '/jobs' && method === 'GET') return json({ results: [...jobs.values()], count: jobs.size })
    const rate = endpoint.match(/^\/jobs\/([\w-]+)\/rating$/)
    if (rate && method === 'POST') {
      const job = jobs.get(rate[1])
      const body = request.postDataJSON()
      posts.set(job.id, [...(posts.get(job.id) || []), body])
      if (job.id === cases.refused[0])
        return json({ error: { code: 'job_not_rateable', message: 'Only a finished task with a file can be rated.' } }, 409)
      const row = { ...job.rating }
      if (body.dismiss && row.stars == null) row.ask = false
      if (body.stars != null) Object.assign(row, { stars: body.stars, rated_at: new Date().toISOString(), ask: false })
      if (body.comment != null) row.comment = body.comment
      row.asks_comment = row.stars != null && row.stars < 5
      job.rating = row
      return json(row)
    }
    const detail = endpoint.match(/^\/jobs\/([\w-]+)$/)
    if (detail && jobs.has(detail[1])) return json(jobs.get(detail[1]))
    unexpected.push(`${method} ${endpoint}`)
    return json({})
  })
  const page = await context.newPage()
  page.setDefaultTimeout(10000)
  page.on('pageerror', (error) => errors.push(error.message))
  return { context, page }
}

const go = async (page, route) => {
  await page.goto(`${origin}${route}`, { waitUntil: 'domcontentloaded' })
  await page.waitForLoadState('networkidle')
  await page.locator('.result-panel').waitFor()
}
const theme = (page, value) =>
  page.evaluate((next) => {
    localStorage.setItem('docmaster-theme', next)
    document.documentElement.dataset.theme = next
  }, value)
const overflow = (page) => page.evaluate(() => document.documentElement.scrollWidth > innerWidth)
const axe = async (page, label) => {
  const result = await new AxeBuilder({ page }).include('[data-testid="job-rating"]').withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
  assert.deepEqual(
    result.violations.map((item) => `${item.id}: ${item.nodes.map((node) => node.target.join(' ')).join(', ')}`),
    [],
    `${label} accessibility`,
  )
}
const shot = async (page, name, fullPage = true) => {
  await page.mouse.move(0, page.viewportSize().height - 1)
  await page.screenshot({ path: `${output}/${name}.png`, fullPage })
}
const card = (page) => page.getByTestId('job-rating')
// On a phone the bar at the bottom is fixed: a full-page shot draws it over the card, and
// Playwright scrolls an element only just into view, under it. The card goes to the middle first.
const cardShot = async (page, name) => {
  await page.mouse.move(0, 0)
  await card(page).evaluate((node) => node.scrollIntoView({ block: 'center' }))
  await card(page).screenshot({ path: `${output}/card-${name}.png` })
  await page.screenshot({ path: `${output}/${name}.png` })
}
const star = (page, n) => page.getByTestId(`rating-star-${n}`)
const lit = (page) => card(page).locator('.job-rating-star.lit').count()
const checked = (page) =>
  card(page).locator('[role=radio]').evaluateAll((items) => items.map((item) => item.getAttribute('aria-checked')))
const sent = (n) => posts.get(cases[n][0]) || []
const waitPosts = async (name, length) => {
  for (let i = 0; i < 50 && sent(name).length < length; i++) await new Promise((done) => setTimeout(done, 100))
}

try {
  // Asked: the question, five stars that preview on hover, then a rating below five asks what to improve.
  {
    const { context, page } = await open()
    await go(page, `/en/app/jobs/${cases.ask[0]}`)
    await card(page).waitFor()
    assert.equal(await card(page).locator('h2').innerText(), 'How was Compress PDF?')
    assert.equal(await card(page).locator('.job-rating-head p').innerText(), 'Your rating helps us improve this service.')
    const radios = card(page).getByRole('radiogroup', { name: 'How was Compress PDF?' }).getByRole('radio')
    assert.equal(await radios.count(), 5)
    for (let n = 1; n <= 5; n++)
      assert.equal(await radios.nth(n - 1).getAttribute('aria-label'), n === 1 ? '1 star' : `${n} stars`)
    assert.deepEqual(await checked(page), ['false', 'false', 'false', 'false', 'false'])
    for (const n of [1, 2, 3, 4, 5]) {
      const box = await star(page, n).boundingBox()
      assert.ok(box.width >= 44 && box.height >= 44, `star ${n} is a 44 px target`)
    }
    // Under the result, over "change it".
    const order = await page.evaluate(() => {
      const result = document.querySelector('.result-panel')
      const rating = document.querySelector('[data-testid="job-rating"]')
      return !!(result.compareDocumentPosition(rating) & Node.DOCUMENT_POSITION_FOLLOWING)
    })
    assert.equal(order, true, 'the card follows the result')
    await star(page, 4).hover()
    assert.equal(await lit(page), 4, 'hovering the fourth star fills four')
    await page.mouse.move(0, 0)
    assert.equal(await lit(page), 0, 'leaving the stars empties them')
    for (const mode of ['light', 'dark']) {
      await theme(page, mode)
      assert.equal(await overflow(page), false, `ask 1440 ${mode} overflow`)
      await axe(page, `ask 1440 ${mode}`)
      await shot(page, `ask-1440-${mode}`)
    }
    await theme(page, 'light')
    checks.push('Asked: “How was Compress PDF?”, a radio group of 1–5 stars (44 px targets), hover fills up to the star, under the result')

    await star(page, 3).click()
    await card(page).locator('h2', { hasText: 'Thanks for your rating!' }).waitFor()
    assert.deepEqual(sent('ask'), [{ stars: 3 }])
    assert.deepEqual(await checked(page), ['false', 'false', 'true', 'false', 'false'])
    assert.equal(await lit(page), 3)
    assert.equal(await page.getByTestId('rating-not-now').count(), 0, 'Not now goes once rated')
    const field = card(page).locator('label.form-field')
    assert.match(await field.innerText(), /^What should we improve\?/)
    assert.equal(await page.getByTestId('rating-comment').getAttribute('maxlength'), '1000')
    assert.equal(await page.getByTestId('rating-send').isDisabled(), true, 'nothing to send yet')
    // Four asks what would make five; back to two asks what to improve. Each change is saved.
    await star(page, 4).click()
    await waitPosts('ask', 2)
    await page.waitForFunction(() => /5 stars\?/.test(document.querySelector('[data-testid="job-rating"] label.form-field')?.textContent || ''))
    assert.match(await field.innerText(), /^What would make it 5 stars\?/)
    await star(page, 2).click()
    await waitPosts('ask', 3)
    await page.waitForFunction(() => /improve\?/.test(document.querySelector('[data-testid="job-rating"] label.form-field')?.textContent || ''))
    assert.deepEqual(sent('ask'), [{ stars: 3 }, { stars: 4 }, { stars: 2 }])
    await page.getByTestId('rating-comment').fill('The images lost too much detail.')
    await axe(page, 'comment 1440')
    await shot(page, 'comment-1440-light')
    await page.getByTestId('rating-send').click()
    await page.getByTestId('rating-note').filter({ hasText: 'Thank you — we read every comment.' }).waitFor()
    assert.deepEqual(sent('ask').at(-1), { comment: 'The images lost too much detail.' })
    assert.equal(await page.getByTestId('rating-comment').count(), 0, 'the comment box goes once sent')
    await axe(page, 'comment sent 1440')
    await shot(page, 'comment-sent-1440-light')
    checks.push('A star click POSTs {stars} and thanks; 1–3 ask “What should we improve?”, 4 “What would make it 5 stars?”; Send POSTs {comment}, thanks, box goes')

    // Opened again: rated before, so one quiet line.
    await go(page, `/en/app/jobs/${cases.ask[0]}`)
    await card(page).waitFor()
    assert.match(await card(page).innerText(), /^Your rating:/)
    assert.deepEqual(await checked(page), ['false', 'true', 'false', 'false', 'false'])
    assert.equal(await page.getByTestId('rating-add-comment').count(), 0, 'a comment given is not asked again')
    await context.close()
  }

  // Five stars: glad, and nothing more to ask.
  {
    const { context, page } = await open()
    await go(page, `/en/app/jobs/${cases.five[0]}`)
    await star(page, 5).click()
    await page.getByTestId('rating-note').filter({ hasText: 'Glad it helped!' }).waitFor()
    assert.deepEqual(sent('five'), [{ stars: 5 }])
    assert.equal(await card(page).locator('h2').innerText(), 'Thanks for your rating!')
    assert.equal(await page.getByTestId('rating-comment-form').count(), 0, 'five stars ask nothing more')
    await axe(page, 'five 1440')
    await shot(page, 'five-1440-light')
    checks.push('Five stars: POST {stars:5}, “Glad it helped!”, no comment box')

    // Not now: put off, and the card goes.
    await go(page, `/en/app/jobs/${cases.later[0]}`)
    await card(page).waitFor()
    assert.equal(await card(page).locator('h2').innerText(), 'How was Merge PDFs?')
    await page.getByTestId('rating-not-now').click()
    await card(page).waitFor({ state: 'detached' })
    await waitPosts('later', 1)
    assert.deepEqual(sent('later'), [{ dismiss: true }])
    assert.equal(await page.locator('.artifact-row a[download]').count(), 1, 'the file stays')
    checks.push('Not now: POST {dismiss:true} and the card goes; the file stays')

    // Not asked about: no card.
    await go(page, `/en/app/jobs/${cases.none[0]}`)
    assert.equal(await card(page).count(), 0)
    assert.equal(sent('none').length, 0)
    checks.push('A task with rating null has no card')

    // Rated before (in the bot or an earlier visit): one line, stars still change it, a comment on request.
    await go(page, `/en/app/jobs/${cases.rated[0]}`)
    await card(page).waitFor()
    assert.equal(await card(page).locator('h2').count(), 0)
    assert.equal(await card(page).getByRole('radiogroup', { name: 'Your rating:' }).count(), 1)
    assert.deepEqual(await checked(page), ['false', 'false', 'false', 'true', 'false'])
    assert.equal(await page.getByTestId('rating-comment-form').count(), 0, 'quiet: no box until asked for')
    for (const mode of ['light', 'dark']) {
      await theme(page, mode)
      await axe(page, `rated 1440 ${mode}`)
      await shot(page, `rated-1440-${mode}`)
    }
    await theme(page, 'light')
    await page.getByTestId('rating-add-comment').click()
    assert.match(await card(page).locator('label.form-field').innerText(), /^What would make it 5 stars\?/)
    await star(page, 5).click()
    await page.getByTestId('rating-note').filter({ hasText: 'Thanks for your rating!' }).waitFor()
    assert.deepEqual(sent('rated'), [{ stars: 5 }])
    assert.equal(await page.getByTestId('rating-comment-form').count(), 0, 'five needs no comment')
    checks.push('Rated before: “Your rating:” line with 4 checked; Add a comment opens the box; changing to 5 POSTs and thanks')

    // Arrow keys walk the stars; only where they stop is sent.
    await go(page, `/en/app/jobs/${cases.keys[0]}`)
    await star(page, 1).focus()
    assert.equal(await lit(page), 1, 'focus previews the star')
    await page.keyboard.press('ArrowRight')
    await page.keyboard.press('ArrowRight')
    await page.keyboard.press('ArrowRight')
    await page.keyboard.press('ArrowLeft')
    assert.equal(await page.evaluate(() => document.activeElement?.dataset.testid), 'rating-star-3')
    await card(page).locator('h2', { hasText: 'Thanks for your rating!' }).waitFor()
    assert.deepEqual(sent('keys'), [{ stars: 3 }])
    assert.equal(await star(page, 3).getAttribute('tabindex'), '0')
    assert.equal(await star(page, 1).getAttribute('tabindex'), '-1')
    checks.push('Keyboard: arrows move along the radio group, one POST where they stop, the checked star takes the tab stop')

    // Refused: said in the card, the stars go back, the file stays.
    await go(page, `/en/app/jobs/${cases.refused[0]}`)
    await star(page, 2).click()
    await card(page).locator('.error-banner', { hasText: 'Only a finished task with a file can be rated.' }).waitFor()
    assert.deepEqual(await checked(page), ['false', 'false', 'false', 'false', 'false'])
    assert.equal(await card(page).locator('h2').innerText(), 'How was Compress PDF?')
    assert.equal(await page.locator('.artifact-row a[download]').count(), 1)
    await axe(page, 'refused 1440')
    checks.push('A refusal shows in the card with the server’s words; the stars go back and the download stays')

    // An AI category is named by its own label.
    await go(page, `/en/app/jobs/${cases.category[0]}`)
    await card(page).locator('h2', { hasText: 'How was Course paper?' }).waitFor()
    checks.push('An AI category task asks about the category: “How was Course paper?”')
    await context.close()
  }

  // Phones: the card in both themes and three languages, asked and answered.
  {
    const { context, page } = await open({ width: 390 })
    for (const mode of ['light', 'dark']) {
      await go(page, `/en/app/jobs/${cases.dark[0]}`)
      await theme(page, mode)
      await card(page).waitFor()
      assert.equal(await overflow(page), false, `ask 390 ${mode} overflow`)
      const row = await card(page).locator('.job-rating-row').boundingBox()
      const later = await page.getByTestId('rating-not-now').boundingBox()
      assert.ok(Math.abs(later.y + later.height / 2 - (row.y + row.height / 2)) < 4, `Not now sits beside the stars at 390 ${mode}`)
      await axe(page, `ask 390 ${mode}`)
      await cardShot(page, `ask-390-${mode}`)
    }
    await theme(page, 'light')
    await star(page, 2).click()
    await page.getByTestId('rating-comment').waitFor()
    for (const mode of ['light', 'dark']) {
      await theme(page, mode)
      assert.equal(await overflow(page), false, `comment 390 ${mode} overflow`)
      await axe(page, `comment 390 ${mode}`)
      await cardShot(page, `comment-390-${mode}`)
    }
    await theme(page, 'light')
    await go(page, `/en/app/jobs/${cases.ratedPhone[0]}`)
    await card(page).waitFor()
    for (const mode of ['light', 'dark']) {
      await theme(page, mode)
      assert.equal(await overflow(page), false, `rated 390 ${mode} overflow`)
      await axe(page, `rated 390 ${mode}`)
      await cardShot(page, `rated-390-${mode}`)
    }
    await theme(page, 'light')
    await page.getByTestId('rating-add-comment').click()
    await page.getByTestId('rating-comment').waitFor()
    await cardShot(page, 'rated-comment-390-light')
    await theme(page, 'light')
    const words = {
      uz: ['«PDF hajmini kamaytirish» xizmatini baholang', 'Hozir emas', '5 yulduz bo‘lishi uchun nima yetishmadi?'],
      ru: ['Как вам «Сжать PDF»?', 'Не сейчас', 'Чего не хватило до 5 звёзд?'],
    }
    for (const locale of ['uz', 'ru']) {
      await go(page, `/${locale}/app/jobs/${cases[locale][0]}`)
      await card(page).waitFor()
      assert.equal(await card(page).locator('h2').innerText(), words[locale][0])
      assert.equal(await page.getByTestId('rating-not-now').innerText(), words[locale][1])
      assert.equal(await overflow(page), false, `${locale} 390 overflow`)
      await cardShot(page, `ask-390-${locale}`)
      await star(page, 4).click()
      await page.getByTestId('rating-comment').waitFor()
      assert.match(await card(page).locator('label.form-field').innerText(), new RegExp(`^${words[locale][2].replace('?', '\\?')}`))
      await axe(page, `${locale} 390`)
      await cardShot(page, `comment-390-${locale}`)
    }
    checks.push('390 px: no overflow, Not now beside the stars, axe clean, light and dark, EN/UZ/RU copy fits')
    await context.close()
  }

  // Inside Telegram's Mini App the phone answers the tap and the comment.
  {
    const { context, page } = await open({ width: 390, telegram: true })
    await go(page, `/en/app/jobs/${cases.miniApp[0]}`)
    await card(page).waitFor()
    await star(page, 3).click()
    await page.getByTestId('rating-comment').fill('Smaller, please.')
    await page.getByTestId('rating-send').click()
    await page.getByTestId('rating-note').filter({ hasText: 'Thank you' }).waitFor()
    assert.deepEqual(await page.evaluate(() => window.__haptics.filter((kind) => kind !== 'light')), ['selection', 'success'])
    await axe(page, 'mini app 390')
    await cardShot(page, 'mini-app-390')
    checks.push('Mini App: a selection haptic on the star, success on the comment')
    await context.close()
  }

  assert.deepEqual(errors, [])
  assert.deepEqual([...new Set(unexpected)], [], 'Every API call is covered by the fixture')
  const report = { status: 'passed', checks }
  await fs.writeFile(`${output}/report.json`, JSON.stringify(report, null, 2) + '\n')
  console.log(JSON.stringify(report, null, 2))
} finally {
  await browser.close()
}
