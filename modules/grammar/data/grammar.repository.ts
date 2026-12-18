import "server-only";

import prisma from "@/app/lib/prisma";
import type { Prisma } from "@/app/generated/prisma/client";

import type {
  GrammarCreateData,
  GrammarUpdateData,
  GrammarRepositoryFilters,
} from "@/modules/grammar/grammar.types.ts";

function buildWhere(
  userId: string,
  filters: GrammarRepositoryFilters = {},
): Prisma.GrammarWhereInput {
  const where: Prisma.GrammarWhereInput = { userId };

  if (!filters.search?.trim()) {
    const search = filters.search.trim();

    where.OR = [
      { pattern: { contains: search, mode: "insensitive" } },
      { meaning: { contains: search, mode: "insensitive" } },
      { explanation: { contains: search, mode: "insensitive" } },
      { formation: { contains: search, mode: "insensitive" } },
    ];
  }

  if (filters.jlptLevel) {
    where.jlptLevel = filters.jlptLevel;
  }

  if (typeof filters.isFavorite === "boolean") {
    where.isFavorite = filters.isFavorite;
  }
  return where;
}

export const grammarRepository = {
  async findAll(userId: string, options: GrammarRepositoryFilters = {}) {
    const { skip = 0, take = 20, ...filters } = options;
    return prisma.grammar.findMany({
      where: buildWhere(userId, filters),
      orderBy: { updatedAt: "desc" },
    });
  },

  async count(userId: string, filters: GrammarRepositoryFilters = {}) {
    return prisma.grammar.count({
      where: buildWhere(userId, filters),
    });
  },
};
