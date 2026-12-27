import { chromium } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import path from 'node:path'

// IELTS mock exams (components/ielts/Mock*.vue) and counted library downloads: starting a mock,
// Reading under its clock with every kind of answer saved as it changes, handing in, Writing
// with the chart and word counts, marking, the result by skill, a clock that runs out, a
// reload that keeps the answers, Telegram's bottom button, and a library PDF refused when the
// week's file tasks are used. The API is a fixture that answers as the server does
// (document-platform apps/ielts/views.py); any call it does not know fails.
const origin = process.env.IELTS_WEB_ORIGIN || 'http://127.0.0.1:3002'
assert.ok(['127.0.0.1', 'localhost'].includes(new URL(origin).hostname), 'Use the local web server')
const output = path.resolve(process.env.IELTS_ARTIFACT_DIR || '../studio-review/ielts-mock')
await fs.mkdir(output, { recursive: true })
const browser = await chromium.launch({ headless: true, channel: 'chrome' })
const checks = []
const errors = []
const unexpected = []

const account = {
  id: '00000000-0000-4000-8000-888888888888',
  display_name: 'Dilnoza Karimova',
  locale: 'en',
  time_zone: 'UTC',
  mode: 'general',
  plan: 'free',
  preferences: {},
  telegram_user_id: 7700123,
  login_methods: { email: false, google: false, telegram: true },
}
const week = {
  starts_at: '2026-12-20T19:00:00Z',
  resets_at: '2026-12-27T19:00:00Z',
  time_zone: 'Asia/Tashkent',
}
const allowance = (limit, used) => ({ limit, used, remaining: limit - used })
const usage = {
  plan: 'free',
  week,
  resets_at: week.resets_at,
  edits_per_file: 3,
  ai_documents: allowance(5, 1),
  file_jobs: allowance(15, 3),
}
const limits = { weekly_ai_documents: 5, weekly_file_jobs: 15, edits_per_file: 3, saved_workflows: 20 }
const plans = [{ id: 'free', name: 'Free', price_uzs: null, discount: null, limits }]
const PNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
  'base64',
)
const TASKS = [
  { id: 'task2', label: 'Writing Task 2', min_words: 250, minutes: 40, modules: ['academic', 'general'] },
  {
    id: 'task1_academic',
    label: 'Writing Task 1 (Academic)',
    min_words: 150,
    minutes: 20,
    modules: ['academic'],
  },
]
const words = (count) =>
  Array.from(
    { length: count },
    (_, index) => ['cities', 'need', 'better', 'buses', 'and', 'trains'][index % 6],
  ).join(' ') + '.'

// ------------------------------------------------------------------ the paper

const paragraphs = (labels) =>
  labels.map((label) => ({
    label,
    text: `Paragraph ${label} tells how cities grow food on roofs and in old warehouses, and what it costs them to do so.`,
  }))
const options = (labels) => labels.map((label) => ({ label, text: `Option ${label}` }))
const group = (type, first, count, extra = {}) => ({
  type,
  instructions: `Questions ${first}–${first + count - 1}\nAnswer the questions below.`,
  word_limit: 0,
  options: [],
  first,
  last: first + count - 1,
  questions: Array.from({ length: count }, (_, index) => ({
    number: first + index,
    text: `Statement ${first + index} about city farms ____.`,
    options: [],
  })),
  ...extra,
})
const PASSAGES = [
  {
    part: 1,
    title: 'Farms in the sky',
    paragraphs: paragraphs(['A', 'B', 'C', 'D', 'E']),
    groups: [
      group('tfng', 1, 5),
      group('headings', 6, 4, {
        options: ['i', 'ii', 'iii', 'iv', 'v', 'vi'].map((label) => ({ label, text: `Heading ${label}` })),
      }),
      group('sentence_completion', 10, 4, { word_limit: 2 }),
    ],
  },
  {
    part: 2,
    title: 'The cost of light',
    paragraphs: paragraphs(['A', 'B', 'C', 'D', 'E', 'F']),
    groups: [
      {
        ...group('mcq', 14, 4),
        questions: [14, 15, 16, 17].map((number) => ({
          number,
          text: `Question ${number}?`,
          options: options(['A', 'B', 'C', 'D']),
        })),
      },
      group('matching_information', 18, 4),
      group('summary_completion', 22, 5, { options: options(['A', 'B', 'C', 'D', 'E', 'F', 'G']) }),
    ],
  },
  {
    part: 3,
    title: 'Who eats the harvest',
    paragraphs: paragraphs(['A', 'B', 'C', 'D']),
    groups: [group('ynng', 27, 5), group('short_answer', 32, 4, { word_limit: 3 }), group('tfng', 36, 4)],
  },
]
const QUESTIONS = 39
const MOCK_TASKS = [
  {
    key: 'task1',
    task: 'task1_academic',
    label: 'Writing Task 1 (Academic)',
    question: 'The chart shows how people travelled to work in one city.',
    min_words: 150,
    minutes: 20,
    item_slug: 't1-travel-01',
    has_picture: true,
    picture_text: 'The bar chart, "Travel to work" (%):\nCar: 2000 40, 2015 25',
  },
  {
    key: 'task2',
    task: 'task2',
    label: 'Writing Task 2',
    question: 'Some people think cities should grow their own food. Do you agree?',
    min_words: 250,
    minutes: 40,
    item_slug: 't2-food-02',
    has_picture: false,
    picture_text: '',
  },
]
const feedback = (band) => ({
  criteria: [
    { key: 'task', name: 'task_achievement', band, reasons: ['The main trends are there.'], issues: [] },
    { key: 'coherence', name: 'coherence', band, reasons: ['Clear paragraphs.'], issues: [] },
    { key: 'lexical', name: 'lexical', band, reasons: ['Some repetition.'], issues: [] },
    { key: 'grammar', name: 'grammar', band, reasons: ['Mostly accurate.'], issues: [] },
  ],
  fix_first: ['Compare the largest and smallest figures.'],
  vocabulary: [],
  rewrite: [],
  summary: 'A fair answer.',
  progress: [],
  flags: { off_topic: false, memorised: false, not_english: false },
  under_length: 0,
  language: 'en',
})
const TYPES = {
  tfng: 9,
  headings: 4,
  sentence_completion: 4,
  mcq: 4,
  matching_information: 4,
  summary_completion: 5,
  ynng: 5,
  short_answer: 4,
}

// ------------------------------------------------------------------ the fixture server

function server({ locale = 'en', readingSeconds = 3600, fileWeekUsed = false } = {}) {
  const user = { ...account, locale }
  const state = {
    mocks: new Map(),
    jobs: new Map(),
    starts: [],
    saves: [],
    submits: [],
    links: [],
    polls: 0,
    calls: [],
    fileWeekUsed,
  }
  let n = 0
  const id = (prefix) => `00000000-0000-4000-${prefix}-${String(++n).padStart(12, '0')}`
  const iso = (ms) => new Date(ms).toISOString()
  const summary = (mock) => ({
    id: mock.id,
    module: mock.module,
    status: mock.status,
    created_at: mock.created_at,
    finished_at: mock.finished_at,
    reading_band: mock.result?.reading?.band || null,
    writing_band: mock.result?.writing?.band || null,
    job_id: mock.job_id,
  })
  const section = (mock, name) => {
    const row = mock.sections[name]
    const state = row.done_at
      ? 'done'
      : row.started_at
        ? 'open'
        : mock.status === name
          ? 'ready'
          : name === 'writing' && mock.status === 'reading'
            ? 'waiting'
            : 'not_taken'
    return { state, minutes: 60, started_at: row.started_at, deadline: row.deadline, done_at: row.done_at }
  }
  const full = (mock) => {
    const sections = { reading: section(mock, 'reading'), writing: section(mock, 'writing') }
    return {
      ...summary(mock),
      now: iso(Date.now()),
      expires_at: iso(Date.parse(mock.created_at) + 86_400_000),
      error: mock.error,
      questions: QUESTIONS,
      sections,
      reading:
        sections.reading.state === 'open' ? { passages: PASSAGES, answers: mock.answers.reading } : null,
      writing:
        sections.writing.state === 'open' ? { tasks: MOCK_TASKS, answers: mock.answers.writing } : null,
      result: mock.status === 'done' ? mock.result : null,
    }
  }
  const marked = (mock) => {
    const given = mock.answers.reading
    const review = PASSAGES.flatMap((passage) =>
      passage.groups.flatMap((row) =>
        row.questions.map((question) => {
          const answer = given[String(question.number)] || ''
          const key = question.number === 1 ? 'TRUE' : question.number === 10 ? 'hydroponic' : 'B'
          return {
            number: question.number,
            passage: passage.part,
            type: row.type,
            text: question.text,
            given: answer,
            right: answer === key || question.number > 30,
            key,
            explanation: `Paragraph B says so (question ${question.number}).`,
          }
        }),
      ),
    )
    return {
      reading: {
        raw: 30,
        total: QUESTIONS,
        band: '7.0',
        review,
        by_type: Object.entries(TYPES).map(([type, total]) => ({ type, right: Math.min(total, 3), total })),
      },
      writing: {
        band: '6.5',
        tasks: MOCK_TASKS.map((task, index) => ({
          key: task.key,
          task: task.task,
          label: task.label,
          words: 180 + index * 90,
          overall: index ? '7.0' : '6.0',
          scores: { task: 6 + index, coherence: 6 + index, lexical: 6 + index, grammar: 6 + index },
          question: task.question,
          essay: mock.answers.writing[task.key] || '',
          feedback: feedback(6 + index),
        })),
      },
    }
  }
  async function handle(route) {
    const request = route.request()
    const url = new URL(request.url())
    const endpoint = url.pathname.replace('/api/v1', '')
    const method = request.method()
    // A connection lost before the request.
    if (state.offline) return route.abort('internetdisconnected')
    state.calls.push(`${method} ${endpoint}`)
    const json = (value, status = 200) =>
      route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(value) })
    const refuse = (code, message, status = 409) => json({ error: { code, message } }, status)
    if (endpoint === '/auth/session')
      return json({ user, development_login_enabled: false, csrf_token: 'fixture' })
    if (endpoint === '/auth/telegram/miniapp') return json({ user })
    if (endpoint === '/me') return json(user)
    if (endpoint === '/catalog') return json({ features: [], draft: false })
    if (endpoint === '/plans') return json({ plans, currency: 'UZS', period_seconds: 2592000, draft: false })
    if (endpoint === '/usage') return json(usage)
    if (endpoint === '/channels') return json({ required: false, joined: true, channels: [] })
    if (endpoint === '/studio/config')
      return json({ provider: { mode: 'openai', configured: true }, default_pages: 10, features: [] })
    if (endpoint === '/studio/categories') return json({ features: {} })
    if (endpoint === '/jobs' && method === 'GET') return json({ results: [], count: 0 })
    if (endpoint === '/ielts/config')
      return json({
        available: true,
        profile: {
          module: 'academic',
          target_band: '7.0',
          exam_window: null,
          feedback_language: null,
          onboarded: true,
        },
        tasks: TASKS,
        skills: { reading: ['reading_set'], writing: ['writing_t2'] },
        targets: ['6.0', '6.5', '7.0'],
        exam_windows: ['month', 'quarter', 'later', 'unbooked'],
        feedback_languages: ['en', 'uz', 'ru'],
        limits: {
          essay_min_words: 50,
          essay_max_words: 1200,
          read_files: 4,
          read_pages: 4,
          reads_per_day: 20,
        },
      })
    if (endpoint === '/ielts/attempts' && method === 'GET')
      return json({ attempts: [], page: 1, more: false })

    // Mock exams.
    if (endpoint === '/ielts/mocks' && method === 'GET') {
      const rows = [...state.mocks.values()].reverse()
      const open = rows.find((row) => ['reading', 'writing'].includes(row.status))
      return json({
        mocks: rows.map(summary),
        open: open ? summary(open) : null,
        ready: { academic: true, general: false },
        week: allowance(5, 1),
        sections: [
          { id: 'reading', minutes: 60 },
          { id: 'writing', minutes: 60 },
        ],
      })
    }
    if (endpoint === '/ielts/mocks' && method === 'POST') {
      const body = request.postDataJSON()
      state.starts.push({ body, channel: request.headers()['x-client-channel'] || null })
      const open = [...state.mocks.values()].find((row) => ['reading', 'writing'].includes(row.status))
      if (open) return json(full(open))
      const mock = {
        id: id('7100'),
        module: body.module || 'academic',
        status: 'reading',
        created_at: iso(Date.now()),
        finished_at: null,
        job_id: null,
        error: null,
        result: null,
        answers: { reading: {}, writing: {} },
        sections: {
          reading: { started_at: null, deadline: null, done_at: null },
          writing: { started_at: null, deadline: null, done_at: null },
        },
      }
      state.mocks.set(mock.id, mock)
      return json(full(mock), 201)
    }
    const one = endpoint.match(
      /^\/ielts\/mocks\/([\w-]{36})(?:\/(again|reading|writing))?(?:\/(start|answers|submit))?$/,
    )
    if (one) {
      const mock = state.mocks.get(one[1])
      if (!mock) return refuse('not_found', 'Not found.', 404)
      const [, , name, action] = one
      if (!name && method === 'GET') {
        if (mock.status === 'scoring' && ++state.polls > 1) {
          Object.assign(mock, { status: 'done', finished_at: iso(Date.now()), result: marked(mock) })
          state.jobs.get(mock.job_id).status = 'succeeded'
        }
        return json(full(mock))
      }
      if (!name && method === 'DELETE') {
        state.mocks.delete(mock.id)
        return json({ deleted: 1 })
      }
      const row = mock.sections[name]
      if (action === 'start' && method === 'POST') {
        if (mock.status !== name) return refuse('ielts_mock_closed', 'This part of the mock exam is closed.')
        if (!row.started_at)
          Object.assign(row, {
            started_at: iso(Date.now()),
            deadline: iso(Date.now() + (name === 'reading' ? readingSeconds : 3600) * 1000),
          })
        return json(full(mock))
      }
      if (!row?.started_at || row.done_at)
        return refuse('ielts_mock_closed', 'This part of the mock exam is closed.')
      const answers = request.postDataJSON()?.answers || {}
      if (action === 'answers' && method === 'PUT') {
        state.saves.push({ name, answers })
        Object.assign(mock.answers[name], answers)
        return json({ saved_at: iso(Date.now()), deadline: row.deadline })
      }
      if (action === 'submit' && method === 'POST') {
        state.submits.push({ name, answers, at: Date.now() })
        Object.assign(mock.answers[name], answers)
        row.done_at = iso(Date.now())
        if (name === 'reading') mock.status = 'writing'
        else {
          mock.status = 'scoring'
          mock.job_id = id('7300')
          state.jobs.set(mock.job_id, {
            id: mock.job_id,
            feature_id: 'ielts.mock_exam',
            status: 'running',
            origin_channel: 'web',
            created_at: mock.created_at,
            warnings: [],
            error: null,
            parameters: {},
            rating: null,
            artifacts: [
              {
                id: id('7400'),
                file_id: id('7500'),
                name: 'IELTS-mock-exam-Reading-7-0-Writing-6-5.pdf',
                size_bytes: 90000,
                role: 'output',
                mime_type: 'application/pdf',
                state: 'ready',
                expires_at: iso(Date.now() + 86_400_000),
                download_url: '/api/v1/artifacts/mock/download',
                preview_url: null,
              },
            ],
          })
        }
        return json(full(mock))
      }
    }
    const job = endpoint.match(/^\/jobs\/([\w-]+)$/)
    if (job && state.jobs.has(job[1])) {
      const row = state.jobs.get(job[1])
      return json(row.status === 'succeeded' ? row : { ...row, artifacts: [] })
    }

    // The library: a PDF is counted when its link is made.
    if (endpoint === '/ielts/library' && method === 'GET')
      return json({
        items: [
          {
            slug: 'r-farms-01',
            kind: 'reading_set',
            skill: 'reading',
            label: 'Reading',
            module: 'academic',
            band: '6.0–7.0',
            topic: 'food',
            title: 'Farms in the sky',
            has_key: true,
            has_picture: false,
            task: null,
          },
        ],
        page: 1,
        more: false,
      })
    const link = endpoint.match(/^\/ielts\/library\/([\w-]+)\/(sheet|key)\/link$/)
    if (link && method === 'POST') {
      state.links.push(`${link[1]}/${link[2]}`)
      if (state.fileWeekUsed && link[2] === 'key')
        return refuse('weekly_file_limit', 'You have used this week’s 15 file tasks.', 429)
      return json({
        url: `/api/v1/ielts/library/${link[1]}/${link[2]}?link=signed`,
        name: `${link[1]}-${link[2]}.pdf`,
        expires_in: 300,
      })
    }
    const file = endpoint.match(/^\/ielts\/library\/([\w-]+)\/(sheet|key|picture)$/)
    if (file)
      return route.fulfill({
        status: 200,
        contentType: file[2] === 'picture' ? 'image/png' : 'application/pdf',
        body: file[2] === 'picture' ? PNG : '%PDF-1.4',
        headers:
          file[2] === 'picture' ? {} : { 'Content-Disposition': `attachment; filename="${file[1]}.pdf"` },
      })
    unexpected.push(`${method} ${endpoint}`)
    return json({})
  }
  return { state, handle }
}

// Telegram's WebApp as a client gives it (tests/ielts-writing.mjs has the same fake).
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
      show() {
        state.isVisible = true
      },
      hide() {
        state.isVisible = false
      },
      showProgress() {
        state.isProgressVisible = true
        state.isActive = false
      },
      hideProgress() {
        state.isProgressVisible = false
        state.isActive = true
      },
      onClick(fn) {
        state.clicks.push(fn)
      },
      offClick(fn) {
        state.clicks = state.clicks.filter((item) => item !== fn)
      },
      press() {
        state.clicks.forEach((fn) => fn())
      },
    })
  }
  const app = {
    initData: 'auth_date=1&hash=fixture&user=%7B%22id%22%3A7700123%7D',
    initDataUnsafe: { user: { id: 7700123, allows_write_to_pm: true } },
    version: '8.0',
    platform: 'ios',
    colorScheme: 'light',
    viewportStableHeight: innerHeight,
    themeParams: {
      bg_color: '#ffffff',
      text_color: '#000000',
      hint_color: '#707579',
      link_color: '#2481cc',
      button_color: '#2481cc',
      button_text_color: '#ffffff',
      secondary_bg_color: '#efeff4',
      section_bg_color: '#ffffff',
    },
    isVersionAtLeast: (version) => Number(version) <= 8.0,
    ready() {},
    expand() {},
    close() {},
    setHeaderColor() {},
    setBackgroundColor() {},
    setBottomBarColor() {},
    openLink() {},
    openTelegramLink() {},
    onEvent() {},
    offEvent() {},
    enableClosingConfirmation() {
      calls.push(['closing', true])
    },
    disableClosingConfirmation() {
      calls.push(['closing', false])
    },
    downloadFile(params, callback) {
      calls.push(['downloadFile', params])
      setTimeout(() => callback(true), 30)
    },
    showConfirm(message, callback) {
      calls.push(['confirm', message])
      callback(true)
    },
    HapticFeedback: { selectionChanged() {}, impactOccurred() {}, notificationOccurred() {} },
    MainButton: button('MainButton'),
    BackButton: button('BackButton'),
    SettingsButton: button('SettingsButton'),
    SecondaryButton: button('SecondaryButton'),
  }
  window.Telegram = { WebApp: app }
  window.__tg = { calls, app }
}

async function open(api, { width = 1440, telegram = false, scheme = 'light' } = {}) {
  const context = await browser.newContext({
    viewport: { width, height: width < 768 ? 844 : 900 },
    reducedMotion: 'reduce',
    colorScheme: scheme,
    acceptDownloads: true,
  })
  if (telegram) await context.addInitScript(fakeTelegram)
  await context.route('**/*', (route) => {
    const url = new URL(route.request().url())
    if (url.origin === origin || url.protocol === 'data:' || url.protocol === 'blob:') return route.continue()
    if (url.hostname === 'telegram.org')
      return route.fulfill({ contentType: 'application/javascript', body: '' })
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
  const result = await new AxeBuilder({ page })
    .include(selector)
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
    .analyze()
  const serious = result.violations.filter((item) => ['serious', 'critical'].includes(item.impact))
  assert.deepEqual(
    serious.map((item) => `${item.id}: ${item.nodes.map((node) => node.target.join(' ')).join(', ')}`),
    [],
    `${label} accessibility`,
  )
}
const shot = (page, name) => page.screenshot({ path: `${output}/${name}.png`, fullPage: true })
const until = async (check, label, timeout = 8000) => {
  const end = Date.now() + timeout
  while (!(await check())) {
    if (Date.now() > end) throw new Error(`Timed out: ${label}`)
    await new Promise((resolve) => setTimeout(resolve, 100))
  }
}
const chip = (page, number, label) =>
  page.getByTestId(`ielts-q-${number}`).locator('label.ielts-chip', { hasText: label }).first().click()

try {
  // The whole mock in a browser: start, Reading with each kind of answer, Writing, marking, the result.
  {
    const api = server()
    const { context, page } = await open(api)
    await go(page, '/en/app/ielts')
    await page.getByTestId('ielts-mock').click()
    await page.getByTestId('ielts-mock-home').waitFor()
    const about = await page.getByTestId('ielts-mock-home').innerText()
    assert.match(about, /Reading · 60 min[\s\S]*Writing · 60 min/)
    assert.match(about, /Listening and Speaking are not in the mock yet/)
    assert.match(about, /Starting a mock exam uses one of your weekly AI documents/)
    assert.match(about, /AI documents this week/)
    await axe(page, '[data-testid="ielts-mock-home"]', 'mock home')
    await shot(page, 'home-1440')
    await page.getByRole('radio', { name: 'General Training' }).check()
    await page.getByTestId('ielts-mock-unavailable').waitFor()
    assert.equal(await page.getByTestId('ielts-mock-start').isDisabled(), true, 'no General mock yet')
    await page.getByRole('radio', { name: 'Academic' }).check()
    await page.getByTestId('ielts-mock-start').click()
    await page.getByTestId('ielts-mock-intro').waitFor()
    assert.deepEqual(api.state.starts, [{ body: { module: 'academic' }, channel: null }])
    assert.match(page.url(), /\/en\/app\/ielts\/mock\/[\w-]{36}$/)
    assert.match(
      await page.getByTestId('ielts-mock-intro').innerText(),
      /Part 1 of 2[\s\S]*Reading · 60 min[\s\S]*39 questions/,
    )
    checks.push(
      'Hub → Mock exam: what is in it, its cost and the week; no General mock yet; Start sends the module and opens the mock',
    )

    await page.getByTestId('ielts-mock-section-start').click()
    await page.getByTestId('ielts-mock-bar').waitFor()
    assert.match(await page.getByTestId('ielts-mock-clock').innerText(), /^(60:00|59:5\d)$/)
    assert.equal(await page.locator('.ielts-mock-passage h2').innerText(), 'Farms in the sky')
    assert.equal(await page.locator('.ielts-mock-navigator button').count(), QUESTIONS)
    assert.equal(
      await page.locator('.ielts-mock-instructions').first().innerText(),
      'Answer the questions below.',
      'no second "Questions 1–5"',
    )
    const paper = await page.locator('.ielts-mock').innerText()
    assert.doesNotMatch(paper, /explanation|evidence/i)
    await chip(page, 1, 'TRUE')
    await page.getByTestId('ielts-q-6').locator('select').selectOption('iii')
    await page.getByTestId('ielts-q-10').locator('input').fill('hydroponic')
    await until(
      () => api.state.saves.some((save) => save.answers['10'] === 'hydroponic'),
      'the answers are saved',
    )
    assert.deepEqual(api.state.saves.at(-1), {
      name: 'reading',
      answers: { 1: 'TRUE', 6: 'iii', 10: 'hydroponic' },
    })
    await page.getByTestId('ielts-mock-saved').getByText('Saved').waitFor()
    assert.equal(await page.locator('.ielts-mock-navigator .ielts-mock-done').count(), 3)
    assert.match(await page.locator('.ielts-mock-count').innerText(), /3 of 39 answered/)
    await axe(page, '[data-testid="ielts-mock"]', 'reading')
    await shot(page, 'reading-1440')
    // The navigator goes to another passage's question.
    await page.locator('.ielts-mock-navigator button', { hasText: /^18$/ }).click()
    await page.locator('.ielts-mock-passage h2', { hasText: 'The cost of light' }).waitFor()
    await page.getByTestId('ielts-q-18').locator('select').selectOption('C')
    await chip(page, 14, 'B')
    assert.deepEqual(await page.getByTestId('ielts-q-22').locator('option').allInnerTexts(), [
      '–',
      'A  Option A',
      'B  Option B',
      'C  Option C',
      'D  Option D',
      'E  Option E',
      'F  Option F',
      'G  Option G',
    ])
    await page.getByTestId('ielts-q-22').locator('select').selectOption('D')
    await page.getByTestId('ielts-mock-part-3').click()
    await chip(page, 27, 'NOT GIVEN')
    await page.getByTestId('ielts-q-32').locator('input').fill('city councils')
    checks.push(
      'Reading: the clock from the server, every kind of answer (buttons, headings, paragraph letters, the box, words), saved as it changes, the navigator across passages',
    )

    // A reload keeps every answer.
    await page.reload({ waitUntil: 'networkidle' })
    await page.getByTestId('ielts-mock-bar').waitFor()
    assert.equal(await page.getByTestId('ielts-q-1').locator('input[value="TRUE"]').isChecked(), true)
    assert.equal(await page.getByTestId('ielts-q-10').locator('input').inputValue(), 'hydroponic')
    await page.getByTestId('ielts-mock-part-3').click()
    assert.equal(await page.getByTestId('ielts-q-32').locator('input').inputValue(), 'city councils')
    checks.push('A reload keeps every answer, saved or only kept in the tab')

    await page.getByTestId('ielts-mock-submit').click()
    await page.getByTestId('ielts-mock-intro').waitFor()
    assert.equal(api.state.submits.at(-1).name, 'reading')
    const [handed] = api.state.mocks.values()
    assert.deepEqual(
      Object.keys(handed.answers.reading).sort((a, b) => a - b),
      ['1', '6', '10', '14', '18', '22', '27', '32'],
    )
    assert.match(
      await page.getByTestId('ielts-mock-intro').innerText(),
      /Part 2 of 2[\s\S]*Writing · 60 min[\s\S]*Reading is handed in/,
    )

    await page.getByTestId('ielts-mock-section-start').click()
    await page.getByTestId('ielts-mock-task-task1').waitFor()
    // The chart is read off its picture: its numbers are only the picture's text, for a screen reader.
    assert.match(await page.locator('.ielts-mock-task img.ielts-chart').getAttribute('alt'), /Car: 2000 40/)
    assert.ok(!(await page.locator('.ielts-mock-task').innerText()).includes('2000 40'))
    assert.equal(
      await page.locator('.ielts-mock-task img.ielts-chart').getAttribute('src'),
      '/api/v1/ielts/library/t1-travel-01/picture',
    )
    await page.getByTestId('ielts-mock-essay-task1').fill(words(162))
    await page.getByTestId('ielts-mock-tab-task2').click()
    await page.getByTestId('ielts-mock-essay-task2').fill(words(120))
    assert.match(
      (await page.locator('.ielts-mock-task .ielts-count').innerText()).replace(/\s+/g, ' '),
      /^120 words · at least 250$/,
    )
    assert.match(await page.getByTestId('ielts-mock-tab-task1').innerText(), /162 words/)
    await until(
      () => api.state.saves.some((save) => save.name === 'writing' && save.answers.task2),
      'the essays are saved',
    )
    await shot(page, 'writing-1440')
    await axe(page, '[data-testid="ielts-mock"]', 'writing')
    await page.getByTestId('ielts-mock-submit').click()
    await page.getByTestId('ielts-mock-result').waitFor({ timeout: 15000 })
    assert.equal(api.state.submits.at(-1).name, 'writing')
    assert.equal(handed.answers.writing.task1.split(' ').length, 162)
    assert.equal(handed.answers.writing.task2.split(' ').length, 120)
    checks.push(
      'Writing: the chart, both tasks with live word counts, saved as typed, handed in, marked and shown',
    )

    assert.match(
      await page.getByTestId('ielts-mock-reading-band').innerText(),
      /Reading\s+7\.0\s+30 of 39 right/,
    )
    assert.match(
      await page.getByTestId('ielts-mock-writing-band').innerText(),
      /Writing\s+6\.5\s+Task 1 6\.0 · Task 2 7\.0/,
    )
    assert.match(
      await page.getByTestId('ielts-mock-by-type').innerText(),
      /True \/ False \/ Not Given\s+3 \/ 9/,
    )
    await page.locator('.ielts-mock-review summary').first().click()
    assert.match(await page.getByTestId('ielts-review-1').innerText(), /TRUE/)
    assert.match(
      (await page.getByTestId('ielts-review-2').innerText()).replace(/\s+/g, ' '),
      /no answer · answer: B/,
    )
    assert.match(
      await page.getByTestId('ielts-mock-result-task1').innerText(),
      /TA 6[\s\S]*Compare the largest and smallest figures/,
    )
    await page.getByTestId('ielts-mock-pdf').waitFor()
    assert.equal(
      await page.getByTestId('ielts-mock-pdf').getAttribute('href'),
      '/api/v1/artifacts/mock/download',
    )
    assert.equal(await overflow(page), false)
    await axe(page, '[data-testid="ielts-mock-result"]', 'result')
    await shot(page, 'result-1440')
    checks.push(
      'Result: a band per skill, Reading by type and question by question with the key, Writing criteria and what to fix, the PDF',
    )

    await page.getByTestId('ielts-mock-new').click()
    await page.getByTestId('ielts-mock-home').waitFor()
    const [row] = [...api.state.mocks.keys()]
    assert.match(
      await page.getByTestId(`ielts-mock-row-${row}`).innerText(),
      /Academic[\s\S]*Reading 7\.0 · Writing 6\.5/,
    )
    checks.push('Past mocks are listed with their bands')
    await context.close()
  }

  // A clock that runs out hands the section in by itself, with what is there.
  {
    const api = server({ readingSeconds: 3 })
    const { context, page } = await open(api)
    await go(page, '/en/app/ielts/mock')
    await page.getByTestId('ielts-mock-start').click()
    await page.getByTestId('ielts-mock-section-start').click()
    await page.getByTestId('ielts-mock-bar').waitFor()
    await chip(page, 2, 'FALSE')
    await page.getByTestId('ielts-mock-intro').waitFor({ timeout: 10000 })
    assert.equal(api.state.submits.length, 1)
    assert.equal([...api.state.mocks.values()][0].answers.reading['2'], 'FALSE')
    checks.push('Out of time: Reading handed in by itself with the answers given')
    await context.close()
  }

  // The same mock open on a laptop and a phone: each sends only what was changed on it.
  {
    const api = server()
    const { context, page } = await open(api)
    await go(page, '/en/app/ielts/mock')
    await page.getByTestId('ielts-mock-start').click()
    await page.getByTestId('ielts-mock-section-start').click()
    await page.getByTestId('ielts-mock-bar').waitFor()
    const [mock] = api.state.mocks.values()
    await chip(page, 1, 'TRUE')
    await page.getByTestId('ielts-q-10').locator('input').fill('roof')
    await until(() => mock.answers.reading['10'] === 'roof', 'the laptop saved')
    const phone = await open(api, { width: 390 })
    await go(phone.page, new URL(page.url()).pathname)
    await chip(phone.page, 1, 'FALSE')
    await phone.page.getByTestId('ielts-q-10').locator('input').fill('warehouse')
    await until(() => mock.answers.reading['10'] === 'warehouse', 'the phone saved')
    const saves = api.state.saves.length
    await page.reload({ waitUntil: 'networkidle' })
    await page.getByTestId('ielts-mock-bar').waitFor()
    assert.equal(await page.getByTestId('ielts-q-10').locator('input').inputValue(), 'warehouse')
    await new Promise((resolve) => setTimeout(resolve, 1500))
    assert.equal(api.state.saves.length, saves, 'a reload saves nothing by itself')
    assert.deepEqual(mock.answers.reading, { 1: 'FALSE', 10: 'warehouse' })

    // The phone goes on to Writing; the laptop, left on Reading, finds out and shows the essay written there.
    await phone.page.getByTestId('ielts-mock-submit').click()
    await phone.page.getByTestId('ielts-mock-section-start').click()
    await phone.page.getByTestId('ielts-mock-essay-task1').fill(words(162))
    await until(() => mock.answers.writing.task1, 'the phone saved Task 1')
    await page.getByTestId('ielts-q-11').locator('input').fill('late')
    await page.getByTestId('ielts-mock-task-task1').waitFor()
    assert.equal(await page.getByTestId('ielts-mock-essay-task1').inputValue(), words(162))
    await page.getByTestId('ielts-mock-tab-task2').click()
    await page.getByTestId('ielts-mock-essay-task2').fill(words(30))
    await until(() => mock.answers.writing.task2, 'the laptop saved Task 2')
    assert.equal(mock.answers.writing.task1, words(162), 'Task 1 from the phone is still there')
    assert.deepEqual(Object.keys(api.state.saves.at(-1).answers), ['task2'])
    checks.push('A mock open on two devices: each sends only its own changes, a reload overwrites nothing')
    await context.close()
    await phone.context.close()
  }

  // The connection goes for a moment: answers are saved once it is back, and marking is still followed.
  {
    const api = server()
    const { context, page } = await open(api)
    await go(page, '/en/app/ielts/mock')
    await page.getByTestId('ielts-mock-start').click()
    await page.getByTestId('ielts-mock-section-start').click()
    await page.getByTestId('ielts-mock-bar').waitFor()
    const [mock] = api.state.mocks.values()
    api.state.offline = true
    await page.getByTestId('ielts-q-10').locator('input').fill('hydroponic')
    await page.getByTestId('ielts-mock-saved').getByText('Not saved yet').waitFor()
    api.state.offline = false
    await until(() => mock.answers.reading['10'] === 'hydroponic', 'saved again by itself')
    await page.getByTestId('ielts-mock-saved').getByText('Saved', { exact: true }).waitFor()
    await page.getByTestId('ielts-mock-submit').click()
    await page.getByTestId('ielts-mock-section-start').click()
    await page.getByTestId('ielts-mock-essay-task1').fill(words(60))
    await page.getByTestId('ielts-mock-submit').click()
    await page.getByTestId('ielts-mock-scoring').waitFor()
    api.state.offline = true
    await new Promise((resolve) => setTimeout(resolve, 4000))
    api.state.offline = false
    await page.getByTestId('ielts-mock-result').waitFor({ timeout: 15000 })
    assert.equal(await page.locator('.error-banner').count(), 0)
    // The mistakes are numbered, with their notes under the essay, and a missing mock says so.
    await page.locator('[data-testid="ielts-mock-result-task1"] summary').click()
    api.state.mocks.clear()
    await page.reload({ waitUntil: 'networkidle' })
    await page.getByText('This mock exam is not here any more.').waitFor()
    checks.push('Offline for a moment: the answer is saved again by itself, marking is still followed')
    await context.close()
  }

  // Phones, three languages, both themes.
  for (const [locale, scheme] of [
    ['uz', 'light'],
    ['ru', 'dark'],
  ]) {
    const api = server({ locale })
    const { context, page } = await open(api, { width: 390, scheme })
    await go(page, `/${locale}/app/ielts/mock`)
    await theme(page, scheme)
    await page.getByTestId('ielts-mock-start').click()
    await page.getByTestId('ielts-mock-section-start').click()
    await page.getByTestId('ielts-mock-bar').waitFor()
    await chip(page, 1, 'TRUE')
    assert.equal(await overflow(page), false, `${locale} reading fits`)
    await shot(page, `reading-390-${locale}-${scheme}`)
    await page.getByTestId('ielts-mock-submit').click()
    await page.getByTestId('ielts-mock-section-start').click()
    await page.getByTestId('ielts-mock-essay-task1').fill(words(40))
    assert.equal(await overflow(page), false, `${locale} writing fits`)
    await shot(page, `writing-390-${locale}-${scheme}`)
    await page.getByTestId('ielts-mock-submit').click()
    await page.getByTestId('ielts-mock-result').waitFor({ timeout: 15000 })
    assert.equal(await overflow(page), false, `${locale} result fits`)
    await axe(page, '[data-testid="ielts-mock-result"]', `${locale} result`)
    await shot(page, `result-390-${locale}-${scheme}`)
    await context.close()
  }
  checks.push('390 px in UZ light and RU dark: Reading, Writing and the result fit, axe has nothing serious')

  // Inside Telegram: the bottom button starts the mock and each part, the result comes to the chat.
  {
    const api = server({ locale: 'en' })
    const { context, page } = await open(api, { width: 390, telegram: true })
    await go(page, '/en/app/ielts/mock')
    await page.waitForFunction(
      () => window.__tg.app.MainButton.text === 'Start a mock exam' && window.__tg.app.MainButton.isVisible,
    )
    assert.equal(await page.getByTestId('ielts-mock-start').count(), 0, 'Telegram’s button, not the page’s')
    await page.evaluate(() => window.__tg.app.MainButton.press())
    await page.getByTestId('ielts-mock-intro').waitFor()
    assert.equal(api.state.starts[0].channel, 'mini_app', 'the result comes to the chat too')
    await page.waitForFunction(() => window.__tg.app.MainButton.text === 'Start Reading')
    await page.evaluate(() => window.__tg.app.MainButton.press())
    await page.waitForFunction(() => window.__tg.app.MainButton.text === 'Hand in Reading')
    assert.ok(
      await page.evaluate(() => window.__tg.calls.some(([name, on]) => name === 'closing' && on)),
      'Telegram asks before closing',
    )
    checks.push(
      'Mini App: the bottom button starts the mock (with X-Client-Channel: mini_app) and Reading, then hands it in; closing asks first',
    )
    await context.close()
  }

  // The library in a browser: a PDF is counted through its link, then downloaded; a used-up week is said.
  {
    const api = server({ fileWeekUsed: true })
    const { context, page } = await open(api)
    await go(page, '/en/app/ielts/library/reading')
    await page.getByTestId('ielts-item-r-farms-01').waitFor()
    assert.match(
      await page.getByTestId('ielts-library').innerText(),
      /Each PDF you take counts as one file task/,
    )
    const [download] = await Promise.all([
      page.waitForEvent('download'),
      page.getByTestId('ielts-get-r-farms-01-sheet').click(),
    ])
    assert.equal(new URL(download.url()).pathname, '/api/v1/ielts/library/r-farms-01/sheet')
    assert.equal(new URL(download.url()).searchParams.get('link'), 'signed')
    await page.getByTestId('ielts-get-r-farms-01-key').click()
    await page.getByText('You have used this week’s 15 file tasks.').waitFor()
    assert.deepEqual(api.state.links, ['r-farms-01/sheet', 'r-farms-01/key'])
    await axe(page, '[data-testid="ielts-library"]', 'library')
    checks.push(
      'Library: each PDF counted through its link and downloaded from it; a used-up week is said with the plans',
    )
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
