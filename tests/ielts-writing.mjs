import { chromium } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import path from 'node:path'

// The IELTS section (components/ielts/*): hidden unless GET /ielts/config says so, the
// three questions, an essay check typed and read from a photo, the under-length warning,
// the result with its marked essay, a check that does not finish, the library, deleting
// the history, and the Mini App's buttons. The API is a fixture that answers as the
// server does (document-platform apps/ielts/views.py); any call it does not know fails.
const origin = process.env.IELTS_WEB_ORIGIN || 'http://127.0.0.1:3002'
assert.ok(['127.0.0.1', 'localhost'].includes(new URL(origin).hostname), 'Use the local web server')
const output = path.resolve(process.env.IELTS_ARTIFACT_DIR || '../studio-review/ielts')
await fs.mkdir(output, { recursive: true })
const browser = await chromium.launch({ headless: true, channel: 'chrome' })
const checks = []
const errors = []
const unexpected = []

const account = {
  id: '00000000-0000-4000-8000-888888888888', display_name: 'Dilnoza Karimova', locale: 'en', time_zone: 'UTC',
  mode: 'general', plan: 'free', preferences: {}, telegram_user_id: 7700123,
  login_methods: { email: false, google: false, telegram: true },
}
const week = { starts_at: '2026-12-13T19:00:00Z', resets_at: '2026-12-20T19:00:00Z', time_zone: 'Asia/Tashkent' }
const allowance = (limit, used) => ({ limit, used, remaining: limit - used })
const usage = { plan: 'free', week, resets_at: week.resets_at, edits_per_file: 3, ai_documents: allowance(5, 1), file_jobs: allowance(15, 3) }
const limits = (documents, files, edits) => ({ weekly_ai_documents: documents, weekly_file_jobs: files, edits_per_file: edits, saved_workflows: 20 })
const plans = [{ id: 'free', name: 'Free', price_uzs: null, discount: null, limits: limits(5, 15, 3) }]
const feature = (id) => ({ id, name: id, category: 'pdf', enabled: true, eligible: true, parameters: {} })
const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==', 'base64')

const QUESTION = 'Some people think governments should spend more on public transport than on roads. To what extent do you agree or disagree?'
const SENTENCES = [
  'Some people believe that the goverment should spend far more money on buses and trains than on new roads.',
  'I largely agree, because public transport moves more people with less space, less noise and less pollution.',
  'A single train can carry hundreds of passengers who would otherwise drive alone in crowded streets.',
  'Cities such as Tashkent have shown that a modern metro line changes how people choose to travel every day.',
  'However, roads remain necessary for deliveries, emergency services and people who live far from any station.',
]
// An emoji before the first mistake: the server's offsets count code points, not UTF-16 units.
const essayOf = (words) => {
  const out = ['🙂']
  for (let i = 0; out.join(' ').split(/\s+/).length < words; i++) out.push(SENTENCES[i % SENTENCES.length])
  return out.join(' ') + ' In conclusion, both matter, but buses and trains deserve the larger share.'
}
const LONG = essayOf(262)
const SHORT = essayOf(110)
const FAIL = `${essayOf(262)} This check fails.`

const TASKS = [
  { id: 'task2', label: 'Writing Task 2', min_words: 250, minutes: 40, modules: ['academic', 'general'] },
  { id: 'task1_academic', label: 'Writing Task 1 (Academic)', min_words: 150, minutes: 20, modules: ['academic'] },
  { id: 'task1_general', label: 'Writing Task 1 (General Training)', min_words: 150, minutes: 20, modules: ['general'] },
]
const item = (slug, title, extra = {}) => ({
  slug, kind: 'writing_t2', skill: 'writing', label: 'Writing Task 2', module: 'both', band: '6.0–7.0',
  topic: 'transport', title, has_key: true, has_picture: false, task: 'task2', question: QUESTION, ...extra,
})
const BANK = [item('t2-transport-01', 'Public transport or roads'), item('t2-cities-02', 'Cities and cars', { has_key: false })]

/** Code-point offsets of `quote` in `text`, as Python's str.find gives them. */
const span = (text, quote) => {
  const at = text.indexOf(quote)
  const start = Array.from(text.slice(0, at)).length
  return [start, start + Array.from(quote).length]
}
const feedbackFor = (essay) => {
  const [s1, e1] = span(essay, 'goverment')
  const [s2, e2] = span(essay, 'In conclusion')
  return {
    criteria: [
      { key: 'task', name: 'task_response', band: 6, reasons: ['Your position is clear, but the second idea needs an example.'], issues: [] },
      { key: 'coherence', name: 'coherence', band: 7, reasons: ['Paragraphs follow on well.'],
        issues: [{ quote: 'In conclusion', start: s2, end: e2, correction: 'To conclude', explanation: 'A less mechanical way to close.', n: 2 }] },
      { key: 'lexical', name: 'lexical', band: 6, reasons: ['Some words repeat.'],
        issues: [{ quote: 'goverment', start: s1, end: e1, correction: 'government', explanation: 'Spelling.', n: 1 }] },
      { key: 'grammar', name: 'grammar', band: 7, reasons: ['Mostly accurate sentences.'], issues: [] },
    ],
    fix_first: ['Give the second idea a real example.'],
    vocabulary: [{ used: 'far more money', better: 'considerably more funding', example: 'Cities need considerably more funding for trains.' }],
    rewrite: ['Governments should invest more in buses and trains than in new roads.'],
    summary: 'A clear essay held back by thin support.',
    progress: [], flags: { off_topic: false, memorised: false, not_english: false }, under_length: 0, language: 'en',
  }
}

// ------------------------------------------------------------------ the fixture server

function server({ available = true, onboarded = false, locale = 'en' } = {}) {
  const user = { ...account, locale }
  const state = {
    available,
    profile: { module: onboarded ? 'academic' : null, target_band: onboarded ? '7.0' : null, exam_window: null, feedback_language: null, onboarded },
    attempts: new Map(), jobs: new Map(), reads: new Map(), quotes: [], submits: [], profiles: [], uploads: [], readPosts: [],
    random: [], library: [], links: [], deletes: [], polls: new Map(), calls: [], slowReads: false,
    keys: new Map(), offline: false, lost: false,
  }
  let n = 0
  const id = (prefix) => `00000000-0000-4000-${prefix}-${String(++n).padStart(12, '0')}`
  const attemptRow = (row) => {
    const { essay, question, feedback, ...bands } = row
    return bands
  }
  async function handle(route) {
    const request = route.request()
    const url = new URL(request.url())
    const endpoint = url.pathname.replace('/api/v1', '')
    const method = request.method()
    // A connection lost before the request, or (state.lost) after the server has taken it.
    if (state.offline) return route.abort('internetdisconnected')
    state.calls.push(`${method} ${endpoint}`)
    const json = (value, status = 200) => route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(value) })
    if (endpoint === '/auth/session') return json({ user, development_login_enabled: false, csrf_token: 'fixture' })
    if (endpoint === '/auth/telegram/miniapp') return json({ user })
    if (endpoint === '/me') return json(user)
    if (endpoint === '/catalog') return json({ features: ['pdf.compress', 'pdf.images_to_pdf'].map(feature), draft: false })
    if (endpoint === '/plans') return json({ plans, currency: 'UZS', period_seconds: 2592000, draft: false })
    if (endpoint === '/usage') return json(usage)
    if (endpoint === '/channels') return json({ required: false, joined: true, channels: [] })
    if (endpoint === '/studio/config')
      return json({ provider: { mode: 'openai', configured: true }, default_pages: 10, features: [{ id: 'ai.pdf_topic', name: 'PDF Document', eligible: true }] })
    if (endpoint === '/studio/categories') return json({ features: {} })
    if (endpoint === '/jobs' && method === 'GET') return json({ results: [], count: 0 })

    // IELTS: every route but config refuses until it is shown to this account.
    if (endpoint === '/ielts/config')
      return json(state.available
        ? { available: true, profile: state.profile, tasks: TASKS, skills: { writing: ['writing_t2'] },
            targets: ['4.0', '4.5', '5.0', '5.5', '6.0', '6.5', '7.0', '7.5', '8.0', '8.5', '9.0'],
            exam_windows: ['month', 'quarter', 'later', 'unbooked'], feedback_languages: ['en', 'uz', 'ru'],
            limits: { essay_min_words: 50, essay_max_words: 1200, read_files: 4, read_pages: 4, reads_per_day: 20 } }
        : { available: false })
    if (endpoint.startsWith('/ielts/') && !state.available)
      return json({ error: { code: 'feature_unavailable', message: 'Not available.' } }, 409)
    if (endpoint === '/ielts/profile' && method === 'PUT') {
      const body = request.postDataJSON()
      state.profiles.push(body)
      for (const key of ['module', 'target_band', 'exam_window', 'feedback_language']) if (key in body) state.profile[key] = body[key]
      if (body.onboarded) state.profile.onboarded = true
      return json(state.profile)
    }
    if (endpoint === '/ielts/mocks' && method === 'GET')
      return json({ mocks: state.mocks || [], open: null, ready: { academic: true, general: false } })
    if (endpoint === '/ielts/attempts' && method === 'GET')
      return json({ attempts: [...state.attempts.values()].reverse().filter((row) => row.status !== 'quoted').map(attemptRow), page: 1, more: false })
    if (endpoint === '/ielts/attempts' && method === 'DELETE') {
      const deleted = state.attempts.size
      state.attempts.clear()
      state.deletes.push('all')
      return json({ deleted })
    }
    const attempt = endpoint.match(/^\/ielts\/attempts\/([\w-]+)$/)
    if (attempt) {
      const row = state.attempts.get(attempt[1])
      if (!row) return json({ error: { code: 'not_found', message: 'Not found.' } }, 404)
      if (method === 'DELETE') {
        state.attempts.delete(row.id)
        state.deletes.push(row.id)
        return json({ deleted: 1 })
      }
      // Scoring on the first look, done on the next; a failing one stays quoted while its job fails.
      const polls = (state.polls.get(row.id) || 0) + 1
      state.polls.set(row.id, polls)
      if (row.status === 'scoring' && polls > 1) {
        Object.assign(row, { status: 'done', overall: '6.5', scores: { task: 6, coherence: 7, lexical: 6, grammar: 7 },
          feedback: feedbackFor(row.essay), finished_at: '2026-12-18T10:01:00Z' })
        state.jobs.get(row.job_id).status = 'succeeded'
      }
      return json(['done', 'failed'].includes(row.status) ? row : attemptRow(row))
    }
    if (endpoint === '/ielts/library' && method === 'GET') {
      state.library.push(Object.fromEntries(url.searchParams))
      return json({ items: url.searchParams.get('skill') === 'writing' ? BANK.map(({ question, ...row }) => row) : [], page: 1, more: false })
    }
    const libraryLink = endpoint.match(/^\/ielts\/library\/([\w-]+)\/(sheet|key)\/link$/)
    if (libraryLink && method === 'POST') {
      state.links.push(`${libraryLink[1]}/${libraryLink[2]}`)
      return json({ url: `/api/v1/ielts/library/${libraryLink[1]}/${libraryLink[2]}?link=signed`, name: `${libraryLink[1]}.pdf`, expires_in: 300 })
    }
    const libraryFile = endpoint.match(/^\/ielts\/library\/([\w-]+)\/(sheet|key|picture)$/)
    if (libraryFile)
      return route.fulfill({ status: 200, contentType: libraryFile[2] === 'picture' ? 'image/png' : 'application/pdf', body: libraryFile[2] === 'picture' ? PNG : '%PDF-1.4' })
    const libraryItem = endpoint.match(/^\/ielts\/library\/([\w-]+)$/)
    if (libraryItem) {
      const found = BANK.find((row) => row.slug === libraryItem[1])
      return found ? json(found) : json({ error: { code: 'not_found', message: 'Not found.' } }, 404)
    }
    if (endpoint === '/ielts/questions/random') {
      const exclude = (url.searchParams.get('exclude') || '').split(',').filter(Boolean)
      state.random.push({ task: url.searchParams.get('task'), exclude })
      return json(BANK.find((row) => !exclude.includes(row.slug)) || BANK[0])
    }
    if (endpoint === '/files/uploads' && method === 'POST') {
      const body = request.postDataBuffer()?.toString('latin1') || ''
      const purpose = body.match(/name="purpose"\r\n\r\n([\w-]+)/)?.[1] || ''
      const file = { id: id('9000'), name: 'page.jpg', size_bytes: 1000, mime_type: 'image/jpeg', state: 'ready', purpose }
      state.uploads.push(file)
      return json(file, 201)
    }
    if (endpoint === '/ielts/essay-reads' && method === 'POST') {
      const body = request.postDataJSON()
      state.readPosts.push(body)
      const read = { id: id('9100'), status: 'queued', ahead: 1, purpose: body.purpose, text: null, words: 0, unreadable: 0, error: null, created_at: '2026-12-18T10:00:00Z' }
      state.reads.set(read.id, read)
      return json(read, 201)
    }
    const read = endpoint.match(/^\/ielts\/essay-reads\/([\w-]+)$/)
    if (read) {
      const row = state.reads.get(read[1])
      if (state.slowReads) return json(Object.assign(row, { status: 'reading', ahead: 0 }))
      Object.assign(row, row.purpose === 'question'
        ? { status: 'done', ahead: 0, text: QUESTION, words: 21 }
        : { status: 'done', ahead: 0, text: LONG, words: 262, unreadable: 1 })
      return json(row)
    }
    if (endpoint === '/ielts/writing/quote' && method === 'POST') {
      const body = request.postDataJSON()
      state.quotes.push(body)
      const words = body.essay_text.trim().split(/\s+/).length
      const row = { id: id('8100'), status: 'quoted', task: body.task, label: 'Writing Task 2', words, overall: null, scores: {},
        target_band: state.profile.target_band, item_slug: body.item_slug || null, job_id: null, previous_id: body.previous_attempt_id || null,
        error: null, created_at: new Date().toISOString(), finished_at: null,
        question: body.item_slug ? QUESTION : body.question_text, essay: body.essay_text }
      state.attempts.set(row.id, row)
      return json({ id: id('8200'), feature_id: 'ielts.writing_check', status: 'quoted', input_ids: [], parameters: {},
        expires_at: '2026-12-18T12:00:00Z', attempt_id: row.id, words, min_words: 250,
        warnings: words < 250 ? ['under_length'] : [] }, 201)
    }
    if (endpoint === '/jobs' && method === 'POST') {
      const body = request.postDataJSON()
      const key = request.headers()['idempotency-key']
      state.submits.push({ body, key })
      // The same key again is the same job, as the server answers it.
      if (state.keys.has(key)) return json(state.jobs.get(state.keys.get(key)), 201)
      const row = [...state.attempts.values()].at(-1)
      const fails = row.essay.includes('This check fails')
      const job = { id: id('8300'), feature_id: 'ielts.writing_check', status: fails ? 'failed' : 'running', origin_channel: body.deliver_to_chat ? 'mini_app' : 'web',
        created_at: '2026-12-18T10:00:00Z', warnings: [], error: null, parameters: {}, rating: null,
        artifacts: [{ id: id('8400'), file_id: id('8500'), name: 'IELTS Writing Task 2 band 6.5.pdf', size_bytes: 90000, role: 'output',
          mime_type: 'application/pdf', state: 'ready', expires_at: '2026-12-19T10:00:00Z', download_url: '/api/v1/artifacts/x/download', preview_url: null }] }
      state.jobs.set(job.id, job)
      state.keys.set(key, job.id)
      if (!fails) Object.assign(row, { status: 'scoring', job_id: job.id })
      if (state.lost) {
        state.lost = false
        return route.abort('connectionreset')
      }
      return json(job, 201)
    }
    const job = endpoint.match(/^\/jobs\/([\w-]+)$/)
    if (job && state.jobs.has(job[1])) {
      const row = state.jobs.get(job[1])
      return json(row.status === 'succeeded' ? row : { ...row, artifacts: [] })
    }
    const artifactLink = endpoint.match(/^\/artifacts\/([\w-]+)\/link$/)
    if (artifactLink && method === 'POST') {
      state.links.push(`artifact/${artifactLink[1]}`)
      return json({ url: `/api/v1/artifacts/${artifactLink[1]}/download?link=signed`, name: 'IELTS Writing Task 2 band 6.5.pdf', expires_in: 300 })
    }
    unexpected.push(`${method} ${endpoint}`)
    return json({})
  }
  return { state, handle }
}

// Telegram's WebApp as a client gives it, recording each call (tests/mini-app.mjs has the whole fake).
function fakeTelegram() {
  const calls = []
  const button = (name) => {
    const state = { name, text: '', isVisible: false, isActive: true, isProgressVisible: false, clicks: [] }
    return Object.assign(state, {
      setParams(params) {
        if ('text' in params) state.text = params.text
        if ('is_visible' in params) state.isVisible = params.is_visible
        if ('is_active' in params) state.isActive = params.is_active
      },
      show() { state.isVisible = true },
      hide() { state.isVisible = false },
      showProgress() { state.isProgressVisible = true; state.isActive = false },
      hideProgress() { state.isProgressVisible = false; state.isActive = true },
      onClick(fn) { state.clicks.push(fn) },
      offClick(fn) { state.clicks = state.clicks.filter((item) => item !== fn) },
      press() { state.clicks.forEach((fn) => fn()) },
    })
  }
  const app = {
    initData: 'auth_date=1&hash=fixture&user=%7B%22id%22%3A7700123%7D',
    initDataUnsafe: { user: { id: 7700123, allows_write_to_pm: true } },
    version: '8.0', platform: 'ios', colorScheme: 'light', viewportStableHeight: innerHeight,
    themeParams: { bg_color: '#ffffff', text_color: '#000000', hint_color: '#707579', link_color: '#2481cc',
      button_color: '#2481cc', button_text_color: '#ffffff', secondary_bg_color: '#efeff4', section_bg_color: '#ffffff' },
    isVersionAtLeast: (version) => Number(version) <= 8.0,
    ready() {}, expand() {}, close() {}, setHeaderColor() {}, setBackgroundColor() {}, setBottomBarColor() {},
    openLink() {}, openTelegramLink() {}, onEvent() {}, offEvent() {},
    downloadFile(params, callback) { calls.push(['downloadFile', params]); setTimeout(() => callback(true), 30) },
    showConfirm(message, callback) { calls.push(['confirm', message]); callback(true) },
    HapticFeedback: {
      selectionChanged() { calls.push(['haptic', 'selection']) },
      impactOccurred(kind) { calls.push(['haptic', kind]) },
      notificationOccurred(kind) { calls.push(['haptic', kind]) },
    },
    MainButton: button('MainButton'), BackButton: button('BackButton'), SettingsButton: button('SettingsButton'), SecondaryButton: button('SecondaryButton'),
  }
  window.Telegram = { WebApp: app }
  window.__tg = { calls, app }
}

async function open(api, { width = 1440, telegram = false, scheme = 'light' } = {}) {
  const context = await browser.newContext({ viewport: { width, height: width < 768 ? 844 : 900 }, reducedMotion: 'reduce', colorScheme: scheme, acceptDownloads: true })
  if (telegram) await context.addInitScript(fakeTelegram)
  await context.route('**/*', (route) => {
    const url = new URL(route.request().url())
    if (url.origin === origin || url.protocol === 'data:' || url.protocol === 'blob:') return route.continue()
    if (url.hostname === 'telegram.org') return route.fulfill({ contentType: 'application/javascript', body: '' })
    return route.abort('blockedbyclient')
  })
  await context.route(`${origin}/api/v1/**`, api.handle)
  const page = await context.newPage()
  page.setDefaultTimeout(10000)
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('dialog', (dialog) => dialog.accept())
  return { context, page }
}

const go = async (page, route) => {
  await page.goto(`${origin}${route}`, { waitUntil: 'domcontentloaded' })
  await page.waitForLoadState('networkidle')
}
const theme = (page, value) =>
  page.evaluate((next) => {
    localStorage.setItem('docmaster-theme', next)
    document.documentElement.dataset.theme = next
  }, value)
const overflow = (page) => page.evaluate(() => document.documentElement.scrollWidth > innerWidth)
const axe = async (page, selector, label) => {
  const result = await new AxeBuilder({ page }).include(selector).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
  const serious = result.violations.filter((item) => ['serious', 'critical'].includes(item.impact))
  assert.deepEqual(serious.map((item) => `${item.id}: ${item.nodes.map((node) => node.target.join(' ')).join(', ')}`), [], `${label} accessibility`)
}
const shot = (page, name) => page.screenshot({ path: `${output}/${name}.png`, fullPage: true })
const mainButton = (page) => page.evaluate(() => {
  const { text, isVisible, isActive } = window.__tg.app.MainButton
  return { text, isVisible, isActive }
})
const ieltsCalls = (api) => api.state.calls.filter((call) => call.includes('/ielts/'))

try {
  // Not shown to this account: no card, no menu entry, and the address says so; nothing else is asked.
  {
    const api = server({ available: false })
    const { context, page } = await open(api)
    await go(page, '/en/app')
    await page.getByTestId('home-files').waitFor()
    assert.equal(await page.getByTestId('home-ielts').count(), 0, 'no Home card')
    assert.equal(await page.locator('a[href="/en/app/ielts"]').count(), 0, 'no menu entry')
    await go(page, '/en/app/ielts')
    await page.getByTestId('ielts-unavailable').waitFor()
    assert.deepEqual([...new Set(ieltsCalls(api))], ['GET /ielts/config'])
    checks.push('Hidden: no Home card or menu entry, /app/ielts says it is not open, only /ielts/config asked')
    await context.close()
  }

  // Shown: the Home card and menu entry, the three questions once, then the hub.
  {
    const api = server()
    const { context, page } = await open(api)
    await go(page, '/en/app')
    await page.getByTestId('home-ielts').click()
    await page.getByTestId('ielts-profile-form').waitFor()
    assert.ok(await page.locator('nav a[href="/en/app/ielts"]').count(), 'the menu has IELTS')
    await page.getByRole('radio', { name: 'Academic' }).check()
    await page.locator('select[name="ielts-target"]').selectOption('7.0')
    await page.getByRole('radio', { name: 'In 1–3 months' }).check()
    await shot(page, 'onboarding-1440')
    await page.getByRole('button', { name: 'Save' }).click()
    await page.getByTestId('ielts-write').waitFor()
    assert.deepEqual(api.state.profiles, [{ module: 'academic', target_band: '7.0', exam_window: 'quarter', onboarded: true }])
    assert.match(await page.locator('.ielts-profile').innerText(), /Academic · target 7\.0 · exam in 1–3 months/)
    assert.match(await page.getByTestId('ielts-progress').innerText(), /No checked essays yet/)
    await axe(page, '[data-testid="ielts-hub"]', 'hub')
    checks.push('Shown: Home card and menu entry; onboarding saves module, target, exam once; the hub shows the profile line')

    // Settings: the same form with the explanation language.
    await page.getByTestId('ielts-change').click()
    await page.locator('select[name="ielts-language"]').selectOption('uz')
    await page.getByRole('button', { name: 'Save' }).click()
    await page.getByTestId('ielts-write').waitFor()
    assert.equal(api.state.profiles.at(-1).feedback_language, 'uz')
    checks.push('Settings change the explanation language')

    // A typed essay on a bank question, too short first: the warning, then "Check anyway".
    await page.getByTestId('ielts-write').click()
    await page.getByTestId('ielts-task-task2').click()
    await page.getByTestId('ielts-give-question').click()
    await page.getByTestId('ielts-bank-question').getByText(QUESTION).waitFor()
    await page.getByTestId('ielts-give-question').click()
    await page.waitForFunction(() => document.querySelector('[data-testid="ielts-bank-question"]'))
    assert.deepEqual(api.state.random.map((row) => row.exclude), [[], ['t2-transport-01']], '"Another question" passes the one shown')
    await page.getByTestId('ielts-use-question').click()
    await page.getByTestId('ielts-essay').fill(SHORT)
    assert.match((await page.getByTestId('ielts-words').innerText()).replace(/\s+/g, ' '), /^\d+ words · at least 250$/)
    await page.getByTestId('ielts-timer').click()
    await page.locator('.ielts-timer [role="timer"]').waitFor()
    assert.match(await page.locator('.ielts-timer [role="timer"]').innerText(), /^(40:00|39:5\d)$/)
    await page.getByTestId('ielts-check').click()
    await page.getByTestId('ielts-short').waitFor()
    assert.match(await page.getByTestId('ielts-short').innerText(), /Under 250 words: the examiner lowers the TR band/)
    assert.equal(api.state.submits.length, 0, 'nothing sent before "Check anyway"')
    await shot(page, 'under-length-1440')
    await page.getByTestId('ielts-check').click()
    await page.getByTestId('ielts-result').waitFor()
    assert.equal(api.state.quotes.length, 1)
    assert.deepEqual(Object.keys(api.state.quotes[0]).sort(), ['essay_text', 'item_slug', 'task'])
    assert.equal(api.state.quotes[0].item_slug, 't2-cities-02')
    assert.equal(api.state.submits.length, 1)
    assert.ok(api.state.submits[0].key?.length >= 8, 'an Idempotency-Key')
    assert.deepEqual(api.state.submits[0].body, { quote_id: api.state.submits[0].body.quote_id })
    await page.getByTestId('ielts-band-card').waitFor()
    assert.match(page.url(), /\/en\/app\/ielts\/writing\/[\w-]{36}\?job=[\w-]{36}$/)
    assert.equal(await page.getByTestId('ielts-overall').innerText(), '6.5')
    checks.push('Typed essay: task, bank question, "Another question" excludes the one shown, word count, timer, under-length warning, then one quote and one job')

    // The result: bands, the essay marked by the server's offsets (an emoji before them), the notes, the PDF.
    const marks = await page.locator('[data-testid="ielts-marked"] mark').evaluateAll((nodes) =>
      nodes.map((node) => [node.querySelector('sup').textContent, node.textContent.replace(/^\d+/, ''), node.dataset.criterion]))
    assert.deepEqual(marks, [['1', 'goverment', 'lexical'], ['2', 'In conclusion', 'coherence']])
    assert.match(await page.getByTestId('ielts-notes').innerText(), /goverment → government/)
    assert.match(await page.getByTestId('ielts-fix-first').innerText(), /Give the second idea a real example/)
    assert.equal(await page.getByTestId('ielts-pdf').getAttribute('href'), '/api/v1/artifacts/x/download')
    assert.equal(await overflow(page), false)
    await axe(page, '[data-testid="ielts-result"]', 'result')
    await shot(page, 'result-1440')
    checks.push('Result: 6.5 with each criterion, both mistakes marked where the server said despite the emoji, notes, fix-first, PDF link')

    // A new version for the same question: compared with this check.
    const first = api.state.quotes.length
    await page.getByTestId('ielts-again').click()
    await page.getByTestId('ielts-essay-step').waitFor()
    assert.equal(await page.getByTestId('ielts-essay').inputValue(), SHORT)
    await page.getByTestId('ielts-essay').fill(LONG)
    await page.getByTestId('ielts-check').click()
    await page.getByTestId('ielts-band-card').waitFor()
    assert.ok(api.state.quotes[first].previous_attempt_id, 'the rewrite names the check it follows')
    checks.push('"Check a new version" keeps the question, sends previous_attempt_id')

    // The hub now has bands; the library; deleting the history.
    await go(page, '/en/app/ielts')
    await page.locator('.ielts-bands').waitFor()
    assert.match(await page.locator('.ielts-bands').innerText(), /TR\s+6\s+6/)
    assert.match(await page.locator('.ielts-gap').innerText(), /Target 7\.0: 0\.5 to go\./)
    await page.getByTestId('ielts-skill-writing').click()
    await page.getByTestId('ielts-item-t2-transport-01').waitFor()
    assert.deepEqual(api.state.library.at(-1), { skill: 'writing', page: '1', module: 'academic' })
    const [download] = await Promise.all([page.waitForEvent('download'), page.getByTestId('ielts-get-t2-transport-01-sheet').click()])
    assert.equal(new URL(download.url()).pathname, '/api/v1/ielts/library/t2-transport-01/sheet', 'counted through its link, then downloaded')
    assert.deepEqual(api.state.links, ['t2-transport-01/sheet'])
    assert.equal(await page.getByTestId('ielts-get-t2-transport-01-key').count(), 1)
    assert.equal(await page.getByTestId('ielts-get-t2-cities-02-key').count(), 0, 'no answer key without one')
    await axe(page, '[data-testid="ielts-library"]', 'library')
    await page.getByTestId('ielts-check-t2-transport-01').click()
    await page.getByTestId('ielts-essay-step').waitFor()
    assert.match(await page.locator('.ielts-question-text').innerText(), /public transport/)
    await go(page, '/en/app/ielts')
    await page.getByTestId('ielts-forget').click()
    await page.getByText('Your IELTS history is deleted.').waitFor()
    assert.deepEqual(api.state.deletes, ['all'])
    checks.push('Hub bands and gap to target; library by module, each PDF counted through its link; check on an item; history deleted after a confirm')
    await context.close()
  }

  // Photos read into the box, own question read from a photo, and a check that does not finish.
  {
    const api = server({ onboarded: true })
    const { context, page } = await open(api)
    await go(page, '/en/app/ielts/writing?task=task2')
    await page.getByTestId('ielts-own').click()
    await page.locator('.ielts-own input[type="file"]').setInputFiles({ name: 'question.png', mimeType: 'image/png', buffer: PNG })
    await page.waitForFunction(() => document.querySelector('[data-testid="ielts-own-question"]')?.value.length > 20)
    await page.getByTestId('ielts-use-question').click()
    await page.getByTestId('ielts-files').setInputFiles([
      { name: 'page-1.png', mimeType: 'image/png', buffer: PNG },
      { name: 'page-2.png', mimeType: 'image/png', buffer: PNG },
    ])
    await page.getByText('This is the text as read.').waitFor()
    assert.equal(await page.getByTestId('ielts-essay').inputValue(), LONG)
    assert.deepEqual(api.state.uploads.map((file) => file.purpose), ['ielts_essay', 'ielts_essay', 'ielts_essay'])
    assert.deepEqual(api.state.readPosts.map((row) => [row.purpose, row.input_ids.length]), [['question', 1], ['essay', 2]])
    // The draft lives through a reload.
    await page.reload({ waitUntil: 'networkidle' })
    await page.getByTestId('ielts-essay-step').waitFor()
    assert.equal(await page.getByTestId('ielts-essay').inputValue(), LONG)
    await page.getByTestId('ielts-essay').fill(FAIL)
    await page.getByTestId('ielts-check').click()
    await page.getByTestId('ielts-failed').waitFor()
    assert.equal(api.state.quotes.at(-1).question_text, QUESTION)
    await page.getByTestId('ielts-retry').click()
    await page.getByTestId('ielts-essay-step').waitFor()
    assert.equal(await page.getByTestId('ielts-essay').inputValue(), FAIL, '"Check it again" brings the essay back')
    checks.push('Own question and essay read from photos (purpose ielts_essay), the draft survives a reload, a failed job shows "Check it again" with the essay kept')
    await context.close()
  }

  // A read that takes past three minutes is kept: "Check again" looks at the same read, nothing is sent again.
  {
    const api = server({ onboarded: true })
    const { context, page } = await open(api)
    await go(page, '/en/app/ielts/writing?item=t2-transport-01')
    await page.getByTestId('ielts-essay-step').waitFor()
    await page.clock.install()
    api.state.slowReads = true
    await page.getByTestId('ielts-files').setInputFiles({ name: 'page-1.png', mimeType: 'image/png', buffer: PNG })
    await page.getByTestId('ielts-reading').waitFor()
    await page.clock.runFor(181_000)
    await page.getByTestId('ielts-read-slow').waitFor()
    assert.equal(await page.getByTestId('ielts-essay').inputValue(), '')
    api.state.slowReads = false
    await page.getByTestId('ielts-read-slow').getByRole('button', { name: 'Check again' }).click()
    await page.clock.runFor(2_000)
    await page.waitForFunction(() => document.querySelector('[data-testid="ielts-essay"]')?.value.length > 100)
    assert.equal(await page.getByTestId('ielts-read-slow').count(), 0)
    assert.equal(api.state.uploads.length, 1, 'the pages are not uploaded again')
    assert.equal(api.state.readPosts.length, 1, 'no second read is started')
    checks.push('A read past three minutes says so; "Check again" follows the same read and fills the box, nothing is sent again')
    await context.close()
  }

  // An essay not sent yet is never lost to another tap, a photo, a dropped connection or a reload.
  {
    const api = server({ onboarded: true })
    const { context, page } = await open(api)
    const asked = []
    page.removeAllListeners('dialog')
    page.on('dialog', (dialog) => (asked.push(dialog.message()), dialog.dismiss()))
    await go(page, '/en/app/ielts/writing?item=t2-transport-01')
    await page.getByTestId('ielts-essay').fill(SHORT)
    // The same question again from the library, then another one (and "no" to the new start).
    await go(page, '/en/app/ielts/writing?item=t2-transport-01')
    await page.getByTestId('ielts-essay-step').waitFor()
    assert.equal(await page.getByTestId('ielts-essay').inputValue(), SHORT)
    assert.deepEqual(asked, [])
    await go(page, '/en/app/ielts/writing?item=t2-cities-02')
    await page.getByTestId('ielts-essay-step').waitFor()
    assert.equal(await page.getByTestId('ielts-essay').inputValue(), SHORT)
    assert.match(asked[0], /You have an unfinished essay/)
    // A photo of the next page goes under what was typed.
    await page.getByTestId('ielts-files').setInputFiles({ name: 'page-2.png', mimeType: 'image/png', buffer: PNG })
    await page.getByText('The text read is added under yours.').waitFor()
    assert.equal(await page.getByTestId('ielts-essay').inputValue(), `${SHORT}\n\n${LONG}`)
    // Left while pages are being read: the same read is followed after a reload, through a moment offline too.
    await page.getByTestId('ielts-essay').fill('')
    api.state.slowReads = true
    await page.getByTestId('ielts-files').setInputFiles({ name: 'page-1.png', mimeType: 'image/png', buffer: PNG })
    await page.getByTestId('ielts-reading').waitFor()
    await page.reload({ waitUntil: 'networkidle' })
    await page.getByTestId('ielts-reading').waitFor()
    api.state.offline = true
    await new Promise((resolve) => setTimeout(resolve, 2500))
    Object.assign(api.state, { offline: false, slowReads: false })
    await page.waitForFunction(() => document.querySelector('[data-testid="ielts-essay"]')?.value.length > 100)
    assert.equal(await page.getByTestId('ielts-essay').inputValue(), LONG)
    assert.equal(api.state.readPosts.length, 2, 'no third read is started')
    // The answer to the check's start is lost: pressed again, it is the same quote and the same job.
    api.state.lost = true
    await page.getByTestId('ielts-check').click()
    await page.locator('.error-banner').waitFor()
    await page.getByTestId('ielts-check').click()
    await page.getByTestId('ielts-band-card').waitFor()
    assert.equal(api.state.quotes.length, 1)
    assert.equal(api.state.jobs.size, 1)
    checks.push('An unsent essay: kept on the same question, asked about before another, added to by a photo, its read followed after a reload; a lost answer never makes a second check')
    await context.close()
  }

  // The result page over a dropped connection, a failed check opened on another device, and mocks alone.
  {
    const api = server({ onboarded: true })
    const { context, page } = await open(api)
    const done = { id: '00000000-0000-4000-8100-0000000000aa', status: 'failed', task: 'task2', label: 'Writing Task 2', words: 100, overall: null,
      scores: {}, target_band: '7.0', item_slug: 't2-transport-01', job_id: null, previous_id: null, error: 'provider_failed',
      created_at: '2026-12-18T10:00:00Z', finished_at: null, question: QUESTION, essay: SHORT }
    api.state.attempts.set(done.id, done)
    await go(page, `/en/app/ielts/writing/${done.id}`)
    await page.getByTestId('ielts-retry').click()
    await page.getByTestId('ielts-essay-step').waitFor()
    assert.equal(await page.getByTestId('ielts-essay').inputValue(), SHORT, 'the essay as the server kept it')
    await page.getByTestId('ielts-essay').fill(LONG)
    await page.getByTestId('ielts-check').click()
    await page.getByTestId('ielts-checking').waitFor()
    api.state.offline = true
    await new Promise((resolve) => setTimeout(resolve, 3000))
    api.state.offline = false
    await page.getByTestId('ielts-band-card').waitFor()
    await page.getByTestId('ielts-pdf').waitFor()
    await go(page, '/en/app/ielts/writing?item=t2-transport-01')
    await page.getByTestId('ielts-essay').fill(SHORT)
    // Only mocks taken: their history can be deleted too.
    api.state.attempts.clear()
    api.state.mocks = [{ id: 'm', status: 'done' }]
    await go(page, '/en/app/ielts')
    await page.getByTestId('ielts-forget').waitFor()
    checks.push('A check is followed over a dropped connection, a failed one is sent again on another device with its essay; mocks alone can be deleted')
    await context.close()
  }

  // Phones: Uzbek and Russian, light and dark, no overflow, axe clean.
  for (const [locale, scheme] of [['uz', 'light'], ['ru', 'dark'], ['en', 'dark']]) {
    const api = server({ onboarded: true })
    const { context, page } = await open(api, { width: 390, scheme })
    await go(page, `/${locale}/app/ielts`)
    await theme(page, scheme)
    await page.getByTestId('ielts-write').waitFor()
    assert.equal(await overflow(page), false, `${locale} hub fits`)
    await axe(page, '[data-testid="ielts-hub"]', `${locale} ${scheme} hub`)
    await shot(page, `hub-390-${locale}-${scheme}`)
    await go(page, `/${locale}/app/ielts/writing?item=t2-transport-01`)
    await page.getByTestId('ielts-essay').fill(LONG)
    await page.getByTestId('ielts-check').click()
    await page.getByTestId('ielts-band-card').waitFor()
    assert.equal(await overflow(page), false, `${locale} result fits`)
    await axe(page, '[data-testid="ielts-result"]', `${locale} ${scheme} result`)
    await shot(page, `result-390-${locale}-${scheme}`)
    await go(page, `/${locale}/app/ielts/library/writing`)
    await page.getByTestId('ielts-item-t2-transport-01').waitFor()
    assert.equal(await overflow(page), false, `${locale} library fits`)
    await shot(page, `library-390-${locale}-${scheme}`)
    await context.close()
  }
  checks.push('390 px in UZ light, RU dark, EN dark: hub, result and library fit, axe has nothing serious')

  // Inside Telegram: the bottom button sends the essay and saves the PDF, Back walks the steps, the library saves through Telegram.
  {
    const api = server({ onboarded: true, locale: 'uz' })
    const { context, page } = await open(api, { width: 390, telegram: true })
    await go(page, '/uz/app/ielts/writing?task=task2')
    await page.getByTestId('ielts-give-question').click()
    await page.getByTestId('ielts-use-question').click()
    await page.getByTestId('ielts-essay-step').waitFor()
    assert.deepEqual(await mainButton(page), { text: 'Inshoni tekshirish', isVisible: true, isActive: false })
    assert.equal(await page.getByTestId('ielts-check').count(), 0, 'Telegram’s button, not the page’s')
    await page.evaluate(() => window.__tg.app.BackButton.press())
    await page.getByTestId('ielts-question-step').waitFor()
    await page.getByTestId('ielts-use-question').click()
    await page.getByTestId('ielts-essay').fill(LONG)
    await page.waitForFunction(() => window.__tg.app.MainButton.isActive)
    await page.evaluate(() => window.__tg.app.MainButton.press())
    await page.getByTestId('ielts-band-card').waitFor()
    assert.equal(api.state.submits.at(-1).body.deliver_to_chat, true, 'the report comes to the chat too')
    await page.waitForFunction(() => window.__tg.app.MainButton.text === 'PDFni saqlash')
    await page.evaluate(() => window.__tg.app.MainButton.press())
    await page.waitForFunction(() => window.__tg.app.MainButton.text === 'Saqlandi')
    const downloadsOf = () => page.evaluate(() =>
      window.__tg.calls.filter(([name]) => name === 'downloadFile').map(([, params]) => new URL(params.url).pathname))
    assert.deepEqual(await downloadsOf(), [`/api/v1/artifacts/${api.state.links[0].split('/')[1]}/download`])
    // A new page load: Telegram's object (and its record) is new too.
    await go(page, '/uz/app/ielts/library/writing')
    await page.getByTestId('ielts-item-t2-transport-01').getByRole('button', { name: 'PDF' }).click()
    await page.waitForFunction(() => window.__tg.calls.some(([name]) => name === 'downloadFile'))
    assert.deepEqual(await downloadsOf(), ['/api/v1/ielts/library/t2-transport-01/sheet'])
    assert.deepEqual(api.state.links.slice(1), ['t2-transport-01/sheet'])
    assert.equal(await overflow(page), false)
    await axe(page, '[data-testid="ielts-library"]', 'mini app library')
    await shot(page, 'mini-app-library-390')
    checks.push('Mini App: bottom button off until an essay, sends with deliver_to_chat, Back walks the steps, PDF and library files saved through Telegram')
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
