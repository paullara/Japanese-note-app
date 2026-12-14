/*
  Warnings:

  - A unique constraint covering the columns `[email]` on the table `User` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateTable
CREATE TABLE "Vocabulary" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "kanji" TEXT,
    "kana" TEXT NOT NULL,
    "romaji" TEXT,
    "meaning" TEXT NOT NULL,
    "partOfSpeech" TEXT,
    "jlptLevel" TEXT,
    "notes" TEXT,
    "isFavorite" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Vocabulary_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Grammar" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "pattern" TEXT NOT NULL,
    "meaning" TEXT NOT NULL,
    "explanation" TEXT NOT NULL,
    "formation" TEXT,
    "jlptLevel" TEXT,
    "notes" TEXT,
    "isFavorite" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Grammar_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Sentence" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "japanese" TEXT NOT NULL,
    "kana" TEXT,
    "romaji" TEXT,
    "translation" TEXT NOT NULL,
    "notes" TEXT,
    "isFavorite" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Sentence_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SentenceGrammar" (
    "sentenceId" TEXT NOT NULL,
    "grammarId" TEXT NOT NULL,

    CONSTRAINT "SentenceGrammar_pkey" PRIMARY KEY ("sentenceId","grammarId")
);

-- CreateTable
CREATE TABLE "SentenceVocabulary" (
    "sentenceId" TEXT NOT NULL,
    "vocabularyId" TEXT NOT NULL,

    CONSTRAINT "SentenceVocabulary_pkey" PRIMARY KEY ("sentenceId","vocabularyId")
);

-- CreateIndex
CREATE INDEX "Vocabulary_userId_idx" ON "Vocabulary"("userId");

-- CreateIndex
CREATE INDEX "Vocabulary_userId_kana_idx" ON "Vocabulary"("userId", "kana");

-- CreateIndex
CREATE INDEX "Grammar_userId_idx" ON "Grammar"("userId");

-- CreateIndex
CREATE INDEX "Grammar_userId_jlptLevel_idx" ON "Grammar"("userId", "jlptLevel");

-- CreateIndex
CREATE INDEX "Sentence_userId_idx" ON "Sentence"("userId");

-- CreateIndex
CREATE INDEX "SentenceGrammar_grammarId_idx" ON "SentenceGrammar"("grammarId");

-- CreateIndex
CREATE INDEX "SentenceVocabulary_vocabularyId_idx" ON "SentenceVocabulary"("vocabularyId");

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- AddForeignKey
ALTER TABLE "Vocabulary" ADD CONSTRAINT "Vocabulary_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Grammar" ADD CONSTRAINT "Grammar_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Sentence" ADD CONSTRAINT "Sentence_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SentenceGrammar" ADD CONSTRAINT "SentenceGrammar_sentenceId_fkey" FOREIGN KEY ("sentenceId") REFERENCES "Sentence"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SentenceGrammar" ADD CONSTRAINT "SentenceGrammar_grammarId_fkey" FOREIGN KEY ("grammarId") REFERENCES "Grammar"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SentenceVocabulary" ADD CONSTRAINT "SentenceVocabulary_sentenceId_fkey" FOREIGN KEY ("sentenceId") REFERENCES "Sentence"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SentenceVocabulary" ADD CONSTRAINT "SentenceVocabulary_vocabularyId_fkey" FOREIGN KEY ("vocabularyId") REFERENCES "Vocabulary"("id") ON DELETE CASCADE ON UPDATE CASCADE;
