import { vocabularyRepository } from "@/modules/vocabulary/data/vocabulary.repository";

const editableFields = [
  "kanji",
  "kana",
  "romaji",
  "meaning",
  "partOfSpeech",
  "jlptLevel",
  "notes",
  "isFavorite",
];

function normalizeOptionalText(value) {
  if (value === undefined) return undefined;
  if (value === null) return null;

  const trimmed = value.trim();

  return trimmed || null;
}
