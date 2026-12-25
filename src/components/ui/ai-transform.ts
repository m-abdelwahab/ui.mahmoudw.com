/**
 * Sample AI — a local, deterministic stand-in for an inline writing model.
 *
 * There is no network call and no model here: every "edit" is a small set of
 * fixed rules (sentence trimming, a spelling table, phrase swaps), and the
 * result streams word by word in the UI. The visible copy says "Sample AI" so
 * nobody mistakes it for a real model.
 *
 * Behaviour reference: Kobra's Conversion card (source → result panes) and
 * Image Generation card (forming → done). Rebuilt from the published demos;
 * the Kobra components are paid and carry no permissive licence.
 */

export type AiMode = 'edit' | 'ask'
export type AiTone = 'friendly' | 'professional' | 'confident' | 'concise'
export type AiLanguage = 'French' | 'Spanish' | 'German' | 'Japanese'
export type AiAction =
  | 'improve'
  | 'spelling'
  | 'shorter'
  | 'longer'
  | 'simplify'
  | 'tone'
  | 'translate'
  | 'continue'
  | 'answer'

export interface AiRequest {
  mode: AiMode
  text: string
  prompt?: string
  /** Set by suggestion chips; otherwise inferred from the prompt. */
  action?: AiAction
  tone?: AiTone
  language?: AiLanguage
}

export interface AiSuggestion {
  id: string
  label: string
  /** Submitted verbatim when the chip is pressed. */
  prompt: string
  action: AiAction
}

export const TONE_OPTIONS: Array<{ id: AiTone; label: string; prompt: string }> = [
  { id: 'friendly', label: 'Friendly', prompt: 'Change tone: friendly' },
  { id: 'professional', label: 'Professional', prompt: 'Change tone: professional' },
  { id: 'confident', label: 'Confident', prompt: 'Change tone: confident' },
  { id: 'concise', label: 'Concise', prompt: 'Change tone: concise' },
]

export const LANGUAGE_OPTIONS: Array<{ id: AiLanguage; label: string; prompt: string }> = [
  { id: 'French', label: 'French', prompt: 'Translate to French' },
  { id: 'Spanish', label: 'Spanish', prompt: 'Translate to Spanish' },
  { id: 'German', label: 'German', prompt: 'Translate to German' },
  { id: 'Japanese', label: 'Japanese', prompt: 'Translate to Japanese' },
]

export const SUGGESTIONS: AiSuggestion[] = [
  { id: 'improve', label: 'Improve writing', prompt: 'Improve writing', action: 'improve' },
  {
    id: 'spelling',
    label: 'Fix spelling and grammar',
    prompt: 'Fix spelling and grammar',
    action: 'spelling',
  },
  { id: 'shorter', label: 'Make shorter', prompt: 'Make shorter', action: 'shorter' },
  { id: 'longer', label: 'Make longer', prompt: 'Make longer', action: 'longer' },
  { id: 'simplify', label: 'Simplify', prompt: 'Simplify', action: 'simplify' },
  { id: 'tone', label: 'Change tone', prompt: 'Change tone', action: 'tone' },
  { id: 'translate', label: 'Translate', prompt: 'Translate', action: 'translate' },
  {
    id: 'continue',
    label: 'Continue writing',
    prompt: 'Continue writing',
    action: 'continue',
  },
]

/** Chips that expand a second row instead of submitting immediately. */
export const EXPANDING_SUGGESTIONS = new Set(['tone', 'translate'])

/** Ask mode answers questions; these never edit the document. */
export const ASK_SUGGESTIONS: AiSuggestion[] = [
  {
    id: 'summarise',
    label: 'Summarise',
    prompt: 'Summarise the selection',
    action: 'answer',
  },
  {
    id: 'about',
    label: 'What is this about?',
    prompt: 'What is this about?',
    action: 'answer',
  },
  {
    id: 'key-points',
    label: 'Key points',
    prompt: 'What are the key points?',
    action: 'answer',
  },
  {
    id: 'word-count',
    label: 'Word count',
    prompt: 'How many words is this?',
    action: 'answer',
  },
  {
    id: 'tone-check',
    label: 'Check the tone',
    prompt: 'What tone does this use?',
    action: 'answer',
  },
]

const WORD = /[A-Za-z0-9'’]+/g

export function countWords(text: string): number {
  return text.match(WORD)?.length ?? 0
}

export function sentencesOf(text: string): string[] {
  const trimmed = text.replace(/\s+/g, ' ').trim()
  if (!trimmed) return []
  const parts = trimmed.match(/[^.!?]+[.!?]+(?:["'”’)]*)?|[^.!?]+$/g)
  return (parts ?? [trimmed]).map((part) => part.trim()).filter(Boolean)
}

function capitalizeSentences(text: string): string {
  return text.replace(/(^|[.!?]\s+|^\s*[-*]\s+)([a-z])/g, (_match, prefix: string, letter: string) =>
    prefix + letter.toUpperCase(),
  )
}

function ensureEndStop(text: string): string {
  const trimmed = text.trimEnd()
  if (!trimmed) return trimmed
  return /[.!?…:;,"'”’)]$/.test(trimmed) ? trimmed : `${trimmed}.`
}

/* ------------------------------------------------------------------ spelling */

const SPELLING: Array<[RegExp, string]> = [
  [/\bteh\b/gi, 'the'],
  [/\brecieve(d|s)?\b/gi, 'receive$1'],
  [/\bseperate(d|s|ly)?\b/gi, 'separate$1'],
  [/\bdefinately\b/gi, 'definitely'],
  [/\baccross\b/gi, 'across'],
  [/\balot\b/gi, 'a lot'],
  [/\boccured\b/gi, 'occurred'],
  [/\badress\b/gi, 'address'],
  [/\bwich\b/gi, 'which'],
  [/\bthier\b/gi, 'their'],
  [/\bdont\b/gi, "don't"],
  [/\bcant\b/gi, "can't"],
  [/\bwont\b/gi, "won't"],
  [/\bwouldnt\b/gi, "wouldn't"],
  [/\bcouldnt\b/gi, "couldn't"],
  [/\bim\b/gi, "I'm"],
  [/\bive\b/gi, "I've"],
  [/\bdoesnt\b/gi, "doesn't"],
  [/\bthats\b/gi, "that's"],
  [/\bgoverment\b/gi, 'government'],
  [/\bcomittee\b/gi, 'committee'],
  [/\buntill\b/gi, 'until'],
  [/\bwether\b/gi, 'whether'],
]

export function fixSpellingAndGrammar(text: string): string {
  let out = text.replace(/\r\n/g, '\n').replace(/[ \t]+/g, ' ')
  for (const [pattern, replacement] of SPELLING) {
    out = out.replace(pattern, replacement as string)
  }
  out = out.replace(/\s+([,.;:!?])/g, '$1')
  out = out.replace(/([,.;:!?])([A-Za-z])/g, '$1 $2')
  out = out.replace(/([!?]){2,}/g, '$1')
  out = out.replace(/\bi\b/g, 'I')
  out = capitalizeSentences(out)
  return ensureEndStop(out).replace(/[ \t]+\n/g, '\n').trim()
}

/* ------------------------------------------------------------------- style */

const FILLER: Array<[RegExp, string]> = [
  [/\bin order to\b/gi, 'to'],
  [/\bdue to the fact that\b/gi, 'because'],
  [/\bat this point in time\b/gi, 'now'],
  [/\bthe fact that\b/gi, 'that'],
  [/\ba lot of\b/gi, 'many'],
  [/\bmake sure\b/gi, 'ensure'],
  [/\bkind of\b/gi, ''],
  [/\bsort of\b/gi, ''],
  [/\bjust\b/gi, ''],
  [/\breally\b/gi, ''],
  [/\bvery\b/gi, ''],
  [/\bbasically\b/gi, ''],
  [/\bactually\b/gi, ''],
  [/\bquite\b/gi, ''],
]

function stripFiller(text: string): string {
  let out = text
  for (const [pattern, replacement] of FILLER) out = out.replace(pattern, replacement)
  return out.replace(/\s{2,}/g, ' ').replace(/\s+([,.;:!?])/g, '$1').trim()
}

const SIMPLE_WORDS: Array<[RegExp, string]> = [
  [/\butili[sz]e\b/gi, 'use'],
  [/\bcommence\b/gi, 'start'],
  [/\bterminate\b/gi, 'end'],
  [/\bsufficient\b/gi, 'enough'],
  [/\bapproximately\b/gi, 'about'],
  [/\bnumerous\b/gi, 'many'],
  [/\bdemonstrate\b/gi, 'show'],
  [/\bfacilitate\b/gi, 'help'],
  [/\bsubsequently\b/gi, 'then'],
  [/\btherefore\b/gi, 'so'],
  [/\bhowever\b/gi, 'but'],
  [/\badditional\b/gi, 'extra'],
  [/\bprior to\b/gi, 'before'],
  [/\bin the event that\b/gi, 'if'],
  [/\bascertain\b/gi, 'find out'],
  [/\bnecessitate\b/gi, 'need'],
  [/\bendeavour\b/gi, 'try'],
  [/\bendeavor\b/gi, 'try'],
]

export function simplify(text: string): string {
  let out = text
  for (const [pattern, replacement] of SIMPLE_WORDS) out = out.replace(pattern, replacement)
  out = out.replace(/;\s+/g, '. ')
  out = out.replace(/,\s+and\s+/gi, '. And ')
  out = out.replace(/\s{2,}/g, ' ')
  return ensureEndStop(capitalizeSentences(out)).trim()
}

export function shorten(text: string): string {
  const cleaned = stripFiller(text.replace(/\([^)]*\)/g, ' ').replace(/\s{2,}/g, ' ').trim())
  const list = sentencesOf(cleaned)
  if (list.length <= 1) {
    const words = cleaned.split(/\s+/).filter(Boolean)
    if (words.length <= 14) return ensureEndStop(cleaned)
    return ensureEndStop(words.slice(0, Math.max(8, Math.round(words.length * 0.7))).join(' '))
  }
  const keep = Math.max(1, Math.ceil(list.length / 2))
  return ensureEndStop(list.slice(0, keep).join(' '))
}

const CONTINUATIONS = [
  'In practice, that gives the reader a clearer path from intent to the next step.',
  'The next step is to keep the scope small, ship it, and review what changes.',
  'That keeps the work easy to verify and simple to undo if the direction shifts.',
  'From there, the team can refine the details without reopening the whole decision.',
  'It is a small change with a visible payoff, which makes it easy to justify.',
  'The same pattern applies to the rest of the document, so the result stays consistent.',
]

export function continueWriting(text: string): string {
  const base = text.trim()
  const hash = hashString(base) % CONTINUATIONS.length
  const next = CONTINUATIONS[hash]
  return `${ensureEndStop(base)} ${next}`
}

export function lengthen(text: string): string {
  const expanded = text
    .replace(/\bcan't\b/gi, 'cannot')
    .replace(/\bwon't\b/gi, 'will not')
    .replace(/\bdon't\b/gi, 'do not')
    .replace(/\bwe're\b/gi, 'we are')
    .replace(/\bit's\b/gi, 'it is')
  return continueWriting(expanded)
}

export function improveWriting(text: string): string {
  let out = fixSpellingAndGrammar(text)
  out = out
    .replace(/\bvery important\b/gi, 'important')
    .replace(/\bA lot of\b/g, 'Many')
    .replace(/\bIn order to\b/g, 'To')
    .replace(/\bmake sure\b/gi, 'ensure')
  return ensureEndStop(out)
}

const HEDGES =
  /\b(?:i think|i believe|maybe|perhaps|possibly|probably|just|kind of|sort of|a little|somewhat)\b\s*/gi

export function applyTone(text: string, tone: AiTone): string {
  const base = fixSpellingAndGrammar(text)
  switch (tone) {
    case 'friendly': {
      const warm = base
        .replace(/\bHello\b/g, 'Hi')
        .replace(/\bThank you\b/g, 'Thanks so much')
        .replace(/\bplease\b/gi, 'please')
      return ensureEndStop(
        /hope this helps|happy to help/i.test(warm) ? warm : `${warm} I hope this helps.`,
      )
    }
    case 'professional': {
      const formal = base
        .replace(/\bHi\b/g, 'Hello')
        .replace(/\bHey\b/g, 'Hello')
        .replace(/\bThanks so much\b/g, 'Thank you')
        .replace(/\bThanks\b/g, 'Thank you')
        .replace(/!/g, '.')
      return formal.replace(/\.\s*\./g, '.')
    }
    case 'confident':
      return ensureEndStop(
        capitalizeSentences(
          base
            .replace(HEDGES, '')
            .replace(/\bwe could\b/gi, 'we will')
            .replace(/\bwe might\b/gi, 'we will')
            .replace(/\bshould be able to\b/gi, 'can'),
        ).replace(/\s{2,}/g, ' '),
      )
    case 'concise':
      return shorten(base)
    default:
      return base
  }
}

/* ---------------------------------------------------------------- translate */

const DICTIONARIES: Record<AiLanguage, Record<string, string>> = {
  French: {
    the: 'le',
    a: 'un',
    an: 'un',
    and: 'et',
    or: 'ou',
    but: 'mais',
    is: 'est',
    are: 'sont',
    was: 'était',
    were: 'étaient',
    to: 'à',
    of: 'de',
    in: 'dans',
    on: 'sur',
    for: 'pour',
    with: 'avec',
    we: 'nous',
    you: 'vous',
    i: 'je',
    this: 'ce',
    that: 'ce',
    it: 'cela',
    can: 'pouvons',
    will: 'allons',
    need: 'besoin',
    today: 'aujourd’hui',
    tomorrow: 'demain',
    thank: 'merci',
    thanks: 'merci',
    hello: 'bonjour',
    help: 'aide',
    team: 'équipe',
    work: 'travail',
    good: 'bon',
    new: 'nouveau',
    make: 'faire',
    use: 'utiliser',
    small: 'petit',
    clear: 'clair',
    next: 'prochain',
    step: 'étape',
    idea: 'idée',
    project: 'projet',
    when: 'quand',
    where: 'où',
    because: 'parce que',
    about: 'sur',
  },
  Spanish: {
    the: 'el',
    a: 'un',
    an: 'un',
    and: 'y',
    or: 'o',
    but: 'pero',
    is: 'es',
    are: 'son',
    was: 'era',
    were: 'eran',
    to: 'a',
    of: 'de',
    in: 'en',
    on: 'sobre',
    for: 'para',
    with: 'con',
    we: 'nosotros',
    you: 'usted',
    i: 'yo',
    this: 'este',
    that: 'ese',
    it: 'eso',
    can: 'podemos',
    will: 'vamos a',
    need: 'necesitamos',
    today: 'hoy',
    tomorrow: 'mañana',
    thank: 'gracias',
    thanks: 'gracias',
    hello: 'hola',
    help: 'ayuda',
    team: 'equipo',
    work: 'trabajo',
    good: 'bueno',
    new: 'nuevo',
    make: 'hacer',
    use: 'usar',
    small: 'pequeño',
    clear: 'claro',
    next: 'siguiente',
    step: 'paso',
    idea: 'idea',
    project: 'proyecto',
    when: 'cuándo',
    where: 'dónde',
    because: 'porque',
    about: 'sobre',
  },
  German: {
    the: 'der',
    a: 'ein',
    an: 'ein',
    and: 'und',
    or: 'oder',
    but: 'aber',
    is: 'ist',
    are: 'sind',
    was: 'war',
    were: 'waren',
    to: 'zu',
    of: 'von',
    in: 'in',
    on: 'auf',
    for: 'für',
    with: 'mit',
    we: 'wir',
    you: 'Sie',
    i: 'ich',
    this: 'dies',
    that: 'das',
    it: 'es',
    can: 'können',
    will: 'werden',
    need: 'brauchen',
    today: 'heute',
    tomorrow: 'morgen',
    thank: 'danke',
    thanks: 'danke',
    hello: 'hallo',
    help: 'Hilfe',
    team: 'Team',
    work: 'Arbeit',
    good: 'gut',
    new: 'neu',
    make: 'machen',
    use: 'nutzen',
    small: 'klein',
    clear: 'klar',
    next: 'nächste',
    step: 'Schritt',
    idea: 'Idee',
    project: 'Projekt',
    when: 'wann',
    where: 'wo',
    because: 'weil',
    about: 'über',
  },
  Japanese: {
    the: '',
    a: '',
    an: '',
    and: 'と',
    or: 'または',
    but: 'しかし',
    is: 'です',
    are: 'です',
    to: 'へ',
    of: 'の',
    in: 'で',
    on: 'に',
    for: 'のために',
    with: 'と',
    we: '私たち',
    you: 'あなた',
    i: '私',
    this: 'これ',
    that: 'それ',
    it: 'それ',
    can: 'できます',
    will: 'します',
    need: '必要',
    today: '今日',
    tomorrow: '明日',
    thank: 'ありがとう',
    thanks: 'ありがとう',
    hello: 'こんにちは',
    help: '助け',
    team: 'チーム',
    work: '仕事',
    good: '良い',
    new: '新しい',
    make: '作る',
    use: '使う',
    small: '小さい',
    clear: '明確',
    next: '次の',
    step: 'ステップ',
    idea: 'アイデア',
    project: 'プロジェクト',
    when: 'いつ',
    where: 'どこ',
    because: 'なぜなら',
    about: 'について',
  },
}

/** Word-by-word sample translation; unknown words stay as-is. */
export function translate(text: string, language: AiLanguage): string {
  const dictionary = DICTIONARIES[language]
  const out = text.replace(/[A-Za-z]+/g, (word) => {
    const key = word.toLowerCase()
    const match = dictionary[key]
    if (match == null) return word
    if (!match) return ''
    if (word[0] === word[0]?.toUpperCase()) {
      return match.charAt(0).toUpperCase() + match.slice(1)
    }
    return match
  })
  return out.replace(/\s{2,}/g, ' ').replace(/\s+([,.;:!?])/g, '$1').trim()
}

/* ------------------------------------------------------------------- answer */

function keyPhrase(text: string): string {
  const words = text
    .toLowerCase()
    .replace(/[^a-z0-9\s'-]/g, '')
    .split(/\s+/)
    .filter((word) => word.length > 4 && !STOP_WORDS.has(word))
  const unique: string[] = []
  for (const word of words) if (!unique.includes(word)) unique.push(word)
  return unique.slice(0, 3).join(', ') || 'the main idea'
}

const STOP_WORDS = new Set([
  'about',
  'after',
  'again',
  'because',
  'before',
  'being',
  'between',
  'could',
  'every',
  'first',
  'from',
  'have',
  'into',
  'their',
  'there',
  'these',
  'thing',
  'through',
  'using',
  'which',
  'while',
  'would',
  'where',
  'when',
  'what',
  'this',
  'that',
  'with',
])

function decodeTone(prompt: string): AiTone {
  const p = prompt.toLowerCase()
  if (/friendly|warm|casual/.test(p)) return 'friendly'
  if (/confident|direct|assertive/.test(p)) return 'confident'
  if (/concise|brief|tight/.test(p)) return 'concise'
  return 'professional'
}

function decodeLanguage(prompt: string): AiLanguage {
  const p = prompt.toLowerCase()
  if (/spanish|español/.test(p)) return 'Spanish'
  if (/german|deutsch/.test(p)) return 'German'
  if (/japanese|日本語/.test(p)) return 'Japanese'
  return 'French'
}

export function resolveAction(prompt: string, mode: AiMode): AiAction {
  const p = prompt.toLowerCase()
  if (/spell|grammar|typo|proofread/.test(p)) return 'spelling'
  if (/short|concise|trim|tighten|cut/.test(p) && !/tone/.test(p)) return 'shorter'
  if (/longer|expand|elaborate|add detail/.test(p)) return 'longer'
  if (/simple|plain|easy|clarify/.test(p)) return 'simplify'
  if (/tone|friendly|professional|confident|formal|casual/.test(p)) return 'tone'
  if (/translate|french|spanish|german|japanese/.test(p)) return 'translate'
  if (/continue|keep going|finish|add a sentence/.test(p)) return 'continue'
  if (/improve|rewrite|polish|edit/.test(p)) return 'improve'
  if (mode === 'ask') return 'answer'
  return 'improve'
}

export function answerAbout(text: string, question = ''): string {
  const cleaned = text.replace(/\s+/g, ' ').trim()
  const list = sentencesOf(cleaned)
  const first = list[0] ?? cleaned
  const q = question.toLowerCase()
  const words = countWords(cleaned)

  if (/summar|gist|tl;dr|in short/.test(q)) {
    return `The selection is about ${keyPhrase(cleaned)}. In one line: ${shorten(first)}`
  }
  if (/grammar|spell|typo|fix/.test(q)) {
    const fixed = fixSpellingAndGrammar(cleaned)
    return fixed === cleaned
      ? 'The grammar and spelling already read cleanly. I would only tighten the opening sentence.'
      : `The fixable part is small: ${fixed}`
  }
  if (/short|tight|concise/.test(q)) {
    return `Here is the tight version: ${shorten(cleaned)}`
  }
  if (/long|expand|detail/.test(q)) {
    return `A longer version: ${lengthen(cleaned)}`
  }
  if (/what tone|which tone|tone does|check the tone|how does this sound/.test(q)) {
    const informal = /!|'|’/.test(cleaned) && cleaned.length < 220
    const hedged = /i think|maybe|perhaps|might|could/i.test(cleaned)
    const label = informal ? 'warm and conversational' : hedged ? 'measured and cautious' : 'clear and professional'
    return `It reads as ${label}. ${first} ${
      hedged ? 'The hedges soften the claim, so it sounds more tentative than decisive.' : 'The opening carries the main claim without hedging.'
    }`
  }
  if (/key point|main point|takeaway/.test(q)) {
    const points = keyPhrase(cleaned).split(', ')
    return `The key points are ${points.join(', ')}. The first sentence anchors them: ${first}`
  }
  if (/tone/.test(q)) {
    return `In a ${decodeTone(question)} tone: ${applyTone(cleaned, decodeTone(question))}`
  }
  if (/translate/.test(q)) {
    const language = decodeLanguage(question)
    return `A sample ${language} rendering: ${translate(cleaned, language)}`
  }
  if (/how many|word count|length|how long/.test(q)) {
    const minutes = Math.max(1, Math.round(words / 220))
    return `It is ${words} word${words === 1 ? '' : 's'} across ${list.length} sentence${
      list.length === 1 ? '' : 's'
    } — about a ${minutes}-minute read.`
  }
  if (/why/.test(q)) {
    return `It reads as an explanation: ${first} The rest of the selection supports that point rather than introducing a new one.`
  }
  if (/what|explain|mean|about/.test(q)) {
    return `It is about ${keyPhrase(cleaned)}. ${first} ${
      list.length > 1 ? `It develops the point across ${list.length} sentences.` : ''
    }`
  }
  return `The selection makes one main point: ${first} ${
    list.length > 1 ? `It carries that through ${list.length} sentences.` : ''
  } I can tighten it, fix the grammar, or continue from the last line.`
}

export function transform(request: AiRequest): string {
  const text = request.text.trim()
  if (!text) return ''
  const action = request.action ?? resolveAction(request.prompt ?? '', request.mode)

  switch (action) {
    case 'spelling':
      return fixSpellingAndGrammar(text)
    case 'shorter':
      return shorten(text)
    case 'longer':
      return lengthen(text)
    case 'simplify':
      return simplify(text)
    case 'tone':
      return applyTone(text, request.tone ?? decodeTone(request.prompt ?? ''))
    case 'translate':
      return translate(text, request.language ?? decodeLanguage(request.prompt ?? ''))
    case 'continue':
      return continueWriting(text)
    case 'answer':
      return answerAbout(text, request.prompt)
    case 'improve':
    default:
      return improveWriting(text)
  }
}

/* ---------------------------------------------------------------------- diff */

export type DiffKind = 'same' | 'removed' | 'added'
export interface DiffPart {
  kind: DiffKind
  text: string
}

/** Word-level diff (LCS). Good enough for a selection-sized preview. */
export function diffWords(before: string, after: string): DiffPart[] {
  const a = before.match(/\s+|[^\s]+/g) ?? []
  const b = after.match(/\s+|[^\s]+/g) ?? []
  const rows = a.length
  const cols = b.length
  const table: number[][] = Array.from({ length: rows + 1 }, () => new Array(cols + 1).fill(0))
  for (let i = rows - 1; i >= 0; i--) {
    for (let j = cols - 1; j >= 0; j--) {
      table[i][j] =
        a[i] === b[j] ? table[i + 1][j + 1] + 1 : Math.max(table[i + 1][j], table[i][j + 1])
    }
  }

  const parts: DiffPart[] = []
  const push = (kind: DiffKind, text: string) => {
    const last = parts[parts.length - 1]
    if (last && last.kind === kind) last.text += text
    else parts.push({ kind, text })
  }
  let i = 0
  let j = 0
  while (i < rows && j < cols) {
    if (a[i] === b[j]) {
      push('same', a[i])
      i++
      j++
    } else if (table[i + 1][j] >= table[i][j + 1]) {
      push('removed', a[i])
      i++
    } else {
      push('added', b[j])
      j++
    }
  }
  while (i < rows) push('removed', a[i++])
  while (j < cols) push('added', b[j++])
  return parts
}

export function diffHasChanges(parts: DiffPart[]): boolean {
  return parts.some((part) => part.kind !== 'same')
}

/** Word chunks that keep their trailing whitespace, for stable streaming. */
export function streamChunks(text: string): string[] {
  return text.match(/\S+\s*/g) ?? (text ? [text] : [])
}

export function hashString(input: string): number {
  let hash = 2166136261
  for (let index = 0; index < input.length; index++) {
    hash ^= input.charCodeAt(index)
    hash = Math.imul(hash, 16777619)
  }
  return hash >>> 0
}
