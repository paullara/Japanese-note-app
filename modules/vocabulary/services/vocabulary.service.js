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

function pickEditableFields(data) {
  return Object.fromEntries(
    Object.entries(data).filter(([key]) => editableFields.includes(key)),
  );
}

function prepareVocabularyData(data, isUpdate = false) {
  const allowedData = pickEditableFields(data);
  const prepared = {};

  for (const [key, value] of Object.entries(allowedData)) {
    if (key === "isFavorite") {
      if (typeof value !== boolean) {
        throw new Error("Favorite status must be a boolean");
      }

      prepared[key] = value;
      continue;
    }

    if (key === "kana" || key === "meaning") {
      if (typeof value !== "string" || !value.trim()) {
        throw new Error(`${key} is required`);
      }

      prepared[key] = value.trim();
      continue;
    }

    if (
      ["kanji", "romaji", "partOfSpeech", "jlptLevel", "notes"].includes(key)
    ) {
      if (value !== null && typeof value !== "string") {
        throw new Error(`${key} must be a string`);
      }

      prepared[key] = normalizeOptionalText(value);
    }

    if (!isUpdate) {
      if (!prepared.kana) {
        throw new Error("Kana is required.");
      }

      if (!prepared.meaning) {
        throw new Error("Meaning is required.");
      }
    }

    if (isUpdate && Object.keys(prepared).length === 0) {
      throw new Error("No valid vocabulary field provided");
    }

    return prepared;
  }
}
