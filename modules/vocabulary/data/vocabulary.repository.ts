import "server-only";

import prisma from "@/app/lib/prisma";
import type { Prisma } from "@/app/generated/prisma/client";

function buildWhere(
  userId: string,
  filters: {
    search?: string;
    jlptLevel?: string;
    partOfSpeech?: string;
    isFavorite?: string;
  } = {},
) {
  const where: Prisma.VocabularyWhereInput = { userId };

  if (filters.search?.trim()) {
    const search = filters.search.trim();

    where.OR = [
      { kanji: { contains: search, mode: "insensitive" } },
      { kana: { contains: search, mode: "insensitive" } },
      { romaji: { contains: search, mode: "insensitive" } },
      { meaning: { contains: search, mode: "insensitive" } },
    ];
  }

  if (filters.jlptLevel) {
    where.jlptLevel = filters.jlptLevel;
  }

  if (filters.partOfSpeech) {
    where.partOfSpeech = filters.partOfSpeech;
  }

  if (typeof filters.isFavorite === "boolean") {
    where.isFavorite = filters.isFavorite;
  }

  return where;
}

export const vocabularyRepository = {};
