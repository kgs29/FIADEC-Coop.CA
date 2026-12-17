import { DEFAULT_SUGGESTION_IDS, ENTRY_BY_ID, KNOWLEDGE_BASE, type KbEntry, type Lang } from "./knowledge";

/** Score minimum pour considérer qu'une entrée répond à la question. */
const MIN_SCORE = 2;
/** Nombre maximal de suggestions de suite affichées. */
const MAX_SUGGESTIONS = 4;
/** Plafond de score des entrées génériques (vues d'ensemble). */
const GENERIC_SCORE_CAP = 4;

export type MatchResult = Readonly<{
  entry: KbEntry | null;
  suggestions: readonly KbEntry[];
}>;

/** Minuscules, sans accents ni ponctuation, espaces simples. */
export function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

export function resolveLang(language: string | undefined | null): Lang {
  return language?.toLowerCase().startsWith("en") ? "en" : "fr";
}

/** Retire un pluriel simple (« virements » → « virement »). */
function stem(word: string): string {
  return word.length > 3 && /[sx]$/.test(word) ? word.slice(0, -1) : word;
}

/** Distance d'édition bornée à 1 (faute de frappe : ajout, oubli, substitution). */
function withinOneEdit(a: string, b: string): boolean {
  if (a === b) return true;
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  let j = 0;
  let edits = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      i += 1;
      j += 1;
      continue;
    }
    edits += 1;
    if (edits > 1) return false;
    if (a.length > b.length) i += 1;
    else if (a.length < b.length) j += 1;
    else {
      i += 1;
      j += 1;
    }
  }
  return edits + (a.length - i) + (b.length - j) <= 1;
}

function wordMatches(keywordWord: string, token: string): boolean {
  if (keywordWord === token) return true;
  const a = stem(keywordWord);
  const b = stem(token);
  if (a === b) return true;
  // Tolérance aux fautes de frappe uniquement sur les mots assez longs.
  return a.length >= 5 && b.length >= 5 && withinOneEdit(a, b);
}

type PreparedKeyword = Readonly<{ phrase: string; words: readonly string[] }>;

const preparedCache = new Map<string, readonly PreparedKeyword[]>();

function prepareKeywords(entry: KbEntry, lang: Lang): readonly PreparedKeyword[] {
  const cacheKey = `${entry.id}:${lang}`;
  const cached = preparedCache.get(cacheKey);
  if (cached) return cached;
  const seen = new Set<string>();
  const prepared: PreparedKeyword[] = [];
  for (const keyword of entry.keywords[lang]) {
    const phrase = normalize(keyword);
    if (phrase.length === 0) continue;
    const words = phrase.split(" ");
    // Les variantes au pluriel d'une même expression ne doivent pas se cumuler.
    const key = words.map(stem).join(" ");
    if (seen.has(key)) continue;
    seen.add(key);
    prepared.push({ phrase, words });
  }
  preparedCache.set(cacheKey, prepared);
  return prepared;
}

function scoreEntry(entry: KbEntry, lang: Lang, normalizedInput: string, tokens: readonly string[]): number {
  const padded = ` ${normalizedInput} `;
  let score = 0;
  for (const { phrase, words } of prepareKeywords(entry, lang)) {
    const allWordsPresent = words.every((word) => tokens.some((token) => wordMatches(word, token)));
    if (!allWordsPresent) continue;
    // 2 points par mot de l'expression, +1 si elle apparaît telle quelle (expression exacte).
    score += words.length * 2 + (padded.includes(` ${phrase} `) ? 1 : 0);
  }
  return score;
}

/**
 * Cherche la meilleure réponse dans la base de connaissances.
 * En cas d'égalité, l'entrée la plus spécifique (listée en premier) l'emporte.
 */
export function findAnswer(input: string, lang: Lang): MatchResult {
  const normalizedInput = normalize(input);
  const tokens = normalizedInput.split(" ").filter((token) => token.length > 0);

  let best: KbEntry | null = null;
  let bestScore = 0;
  if (tokens.length > 0) {
    for (const entry of KNOWLEDGE_BASE) {
      const raw = scoreEntry(entry, lang, normalizedInput, tokens);
      const score = entry.generic ? Math.min(raw, GENERIC_SCORE_CAP) : raw;
      const winsTie = score === bestScore && score > 0 && best?.generic === true && entry.generic !== true;
      if (score > bestScore || winsTie) {
        best = entry;
        bestScore = score;
      }
    }
  }

  if (!best || bestScore < MIN_SCORE) {
    return { entry: null, suggestions: pick(DEFAULT_SUGGESTION_IDS) };
  }
  return { entry: best, suggestions: pick(best.related ?? []) };
}

export function getEntry(id: string): KbEntry | null {
  return ENTRY_BY_ID.get(id) ?? null;
}

function pick(ids: readonly string[]): readonly KbEntry[] {
  return ids
    .map((id) => ENTRY_BY_ID.get(id))
    .filter((entry): entry is KbEntry => entry !== undefined)
    .slice(0, MAX_SUGGESTIONS);
}
