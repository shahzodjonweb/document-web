import type { components } from '../../generated/api/schema'

/*
 * The IELTS section (/app/ielts…): whether it is shown, the student's profile,
 * and the small pure helpers its screens share. Shown only when the server's
 * GET /ielts/config says `available`; every other /ielts route refuses with
 * `feature_unavailable` otherwise, so nothing of it is drawn until then.
 */
export type IeltsProfile = components['schemas']['IeltsProfile']
export type IeltsItem = components['schemas']['IeltsItem']
export type IeltsAttempt = components['schemas']['IeltsAttempt']
export type IeltsRead = components['schemas']['IeltsEssayRead']
export type IeltsMock = components['schemas']['IeltsMock']
export type IeltsMockSummary = components['schemas']['IeltsMockSummary']
export type IeltsMockPassage = NonNullable<IeltsMock['reading']>['passages'][number]
export type IeltsMockGroup = IeltsMockPassage['groups'][number]
export type IeltsMockTask = NonNullable<IeltsMock['writing']>['tasks'][number]
export type IeltsTask = 'task2' | 'task1_academic' | 'task1_general'
export type IeltsSkill = 'reading' | 'writing' | 'speaking' | 'vocabulary'

export interface IeltsTaskSpec {
  id: IeltsTask
  label: string
  min_words: number
  minutes: number
  modules: string[]
}
export interface IeltsConfig {
  available: boolean
  profile?: IeltsProfile
  tasks?: IeltsTaskSpec[]
  skills?: Record<string, string[]>
  targets?: string[]
  exam_windows?: string[]
  feedback_languages?: string[]
  limits?: {
    essay_min_words: number
    essay_max_words: number
    read_files: number
    read_pages: number
    reads_per_day: number
  }
}

/** This tab's essay in progress (Writing.vue), and the last one sent with its attempt, for "Check it again". */
export const IELTS_DRAFT = 'docmaster-ielts-draft'
export const IELTS_SENT = 'docmaster-ielts-sent'
export const IELTS_SKILLS: IeltsSkill[] = ['reading', 'writing', 'speaking', 'vocabulary']
export const IELTS_TARGETS = ['5.0', '5.5', '6.0', '6.5', '7.0', '7.5', '8.0', '8.5']
// The short names examiners use, as the report prints them.
export const IELTS_SHORT: Record<string, string> = {
  task_response: 'TR',
  task_achievement: 'TA',
  coherence: 'CC',
  lexical: 'LR',
  grammar: 'GRA',
}

/**
 * Words as the server counts them (document-platform apps/ielts/validate.py ESSAY_WORD): "e.g." and
 * "3.4" are one, "ended.Next" is two, a hyphen or an apostrophe of any kind joins, and the [?] left
 * for a word a photo's reader could not read is a word.
 */
const WORD =
  /\[\?\]|(?:\p{L}\.){2,}(?:\p{L}(?![\p{L}\p{N}]))?|(?:\p{N}(?:[.,](?=\p{N}))?|\p{L})+(?:['’‘ʻʼ`´\-‐‑](?:\p{N}(?:[.,](?=\p{N}))?|\p{L})+)*/gu
export function ieltsWords(text: string): number {
  return (text.match(WORD) || []).length
}

/** A timer's seconds as 39:05. */
export function ieltsClock(seconds: number): string {
  const left = Math.max(0, Math.floor(seconds))
  return `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`
}

export interface IeltsMark {
  text: string
  /** The note's number, as the report numbers it; absent for unmarked text. */
  n?: number
  criterion?: string
}

/**
 * The essay cut into plain runs and marked mistakes, by the offsets the server
 * gave. Those count Unicode code points (Python), so the essay is cut by code
 * points too, never by UTF-16 units: an emoji before a mistake would shift it.
 * Marks that overlap or fall outside the essay are left out.
 */
export function ieltsMarks(
  essay: string,
  criteria: { key: string; issues?: { start: number; end: number; n?: number }[] }[],
): IeltsMark[] {
  const points = Array.from(essay)
  const issues = criteria
    .flatMap((criterion) => (criterion.issues || []).map((issue) => ({ ...issue, criterion: criterion.key })))
    .filter((issue) => Number.isInteger(issue.start) && Number.isInteger(issue.end))
    .filter((issue) => issue.start >= 0 && issue.end <= points.length && issue.start < issue.end)
    .sort((a, b) => a.start - b.start)
  const marks: IeltsMark[] = []
  let at = 0
  for (const issue of issues) {
    if (issue.start < at) continue
    if (issue.start > at) marks.push({ text: points.slice(at, issue.start).join('') })
    marks.push({
      text: points.slice(issue.start, issue.end).join(''),
      n: issue.n,
      criterion: issue.criterion,
    })
    at = issue.end
  }
  if (at < points.length) marks.push({ text: points.slice(at).join('') })
  return marks
}

/** The task's criterion name for the `task` key: Task Response for Task 2, Task Achievement for Task 1. */
export function ieltsCriterion(key: string, task: string): string {
  if (key !== 'task') return key
  return task === 'task2' ? 'task_response' : 'task_achievement'
}

/** "TR", "TA", "CC", "LR", "GRA" for a score's key on a task. */
export function ieltsShort(key: string, task: string): string {
  return IELTS_SHORT[ieltsCriterion(key, task)] || key
}

export interface IeltsProgressRow {
  key: string
  short: string
  latest: number | null
  best: number | null
}
export interface IeltsProgressSummary {
  rows: IeltsProgressRow[]
  latest: number | null
  best: number | null
  /** Bands still to go to the target from the latest overall, null without a target or a check. */
  gap: number | null
}

/**
 * Latest and best band per criterion, and overall, over the checks that finished,
 * newest first as GET /ielts/attempts lists them. The task criterion is named for
 * the newest check's task (TR for Task 2, TA for Task 1).
 */
export function ieltsProgress(
  attempts: Pick<IeltsAttempt, 'status' | 'task' | 'overall' | 'scores'>[],
  target: string | null | undefined,
): IeltsProgressSummary {
  const done = attempts.filter((attempt) => attempt.status === 'done' && attempt.overall != null)
  const overalls = done.map((attempt) => Number(attempt.overall))
  const rows = ['task', 'coherence', 'lexical', 'grammar'].map((key) => {
    const bands = done
      .map((attempt) => (attempt.scores as Record<string, number> | undefined)?.[key])
      .filter((band): band is number => typeof band === 'number')
    return {
      key,
      short: ieltsShort(key, done[0]?.task || 'task2'),
      latest: bands.length ? bands[0]! : null,
      best: bands.length ? Math.max(...bands) : null,
    }
  })
  const best = overalls.length ? Math.max(...overalls) : null
  const goal = target ? Number(target) : null
  const latest = overalls.length ? overalls[0]! : null
  // From the latest, as the bot says it: a good result long ago is not where the student stands now.
  return { rows, latest, best, gap: goal != null && latest != null ? Math.max(0, goal - latest) : null }
}

/** A band as IELTS writes it: 6, 6.5 → "6.0", "6.5". */
export function ieltsBand(value: number | string | null | undefined): string {
  if (value == null || value === '') return '–'
  return Number(value).toFixed(1)
}

export interface IeltsChoice {
  value: string
  label: string
}
const FLAGS: Record<string, string[]> = {
  tfng: ['TRUE', 'FALSE', 'NOT GIVEN'],
  ynng: ['YES', 'NO', 'NOT GIVEN'],
}

/**
 * How a mock's question is answered: `choice` from a few buttons (TRUE/FALSE/NOT GIVEN,
 * a multiple-choice letter), `select` from a list (a heading, a paragraph letter, a word
 * from the summary's box), or `text`, written words held to the group's word limit.
 */
export function ieltsAnswerKind(
  group: Pick<IeltsMockGroup, 'type' | 'options'>,
  question: { options?: { label: string; text: string }[] },
  paragraphs: { label: string }[],
): { kind: 'choice' | 'select' | 'text'; choices: IeltsChoice[] } {
  if (FLAGS[group.type])
    return { kind: 'choice', choices: FLAGS[group.type]!.map((value) => ({ value, label: value })) }
  if (group.type === 'mcq')
    return {
      kind: 'choice',
      choices: (question.options || []).map((option) => ({
        value: option.label,
        label: `${option.label}  ${option.text}`,
      })),
    }
  if (group.type === 'matching_information')
    return {
      kind: 'select',
      choices: paragraphs.filter((row) => row.label).map((row) => ({ value: row.label, label: row.label })),
    }
  if (group.options?.length)
    return {
      kind: 'select',
      choices: group.options.map((option) => ({
        value: option.label,
        label: `${option.label}  ${option.text}`,
      })),
    }
  return { kind: 'text', choices: [] }
}

/** A group's instructions without a first line that only repeats "Questions 1–5": its heading says so already. */
export function ieltsInstructions(text: string): string {
  return text.replace(/^\s*Questions?\s+\d+\s*[–—-]\s*\d+\.?\s*(\n|$)/i, '').trim()
}

/** Seconds left to a deadline, by the server's clock: `skew` is the server's time minus this device's, in ms. */
export function ieltsLeft(deadline: string | null | undefined, skew: number, at = Date.now()): number {
  if (!deadline) return 0
  return Math.max(0, Math.round((Date.parse(deadline) - (at + skew)) / 1000))
}

/** A mock's or a check's address the server knows nothing of (deleted, or another account's). */
export function ieltsGone(error: any): boolean {
  return error?.statusCode === 404 || error?.data?.error?.code === 'not_found'
}

/** The server's own message for a refusal, else the generic one. */
export function ieltsError(error: any, fallback: string): string {
  return error?.data?.error?.message || error?.data?.message || fallback
}

let loading: Promise<void> | null = null
export function useIelts() {
  const ws = useWorkspace()
  const config = useState<IeltsConfig | null>('ielts-config', () => null)
  const loaded = useState('ielts-loaded', () => false)
  // The config could not be read, which says nothing of whether IELTS is shown: asked again on the next load().
  const failed = useState('ielts-failed', () => false)
  async function load(force = false) {
    if (!ws.user.value) {
      config.value = null
      failed.value = false
      loaded.value = true
      return
    }
    if (loaded.value && !force) return
    // Just signed in: "not open for your account" was never this account's answer.
    if (!config.value) loaded.value = false
    failed.value = false
    loading ??= (async () => {
      try {
        config.value = await ws.api<IeltsConfig>('/ielts/config')
        loaded.value = true
      } catch {
        config.value = null
        failed.value = true
      } finally {
        loading = null
      }
    })()
    return loading
  }
  const available = computed(() => !!config.value?.available)
  const profile = computed(() => config.value?.profile || null)
  async function saveProfile(values: Partial<Record<keyof IeltsProfile, unknown>>) {
    const saved = await ws.api<IeltsProfile>('/ielts/profile', { method: 'PUT', body: values })
    if (config.value) config.value = { ...config.value, profile: saved }
    return saved
  }
  /** The writing tasks of the student's module, Task 2 first; all three without one. */
  const tasks = computed(() => {
    const module = profile.value?.module
    return (config.value?.tasks || []).filter((task) => !module || task.modules.includes(module))
  })
  const task = (id: string) => (config.value?.tasks || []).find((spec) => spec.id === id)
  return { config, loaded, failed, load, available, profile, saveProfile, tasks, task }
}
