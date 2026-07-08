import { allChapters } from './data/index.js';

console.log(`Total chapters loaded: ${allChapters.length}`);

allChapters.forEach((chapter, index) => {
  console.log(`\nVerifying Chapter ${chapter.id}: ${chapter.title}`);

  if (!chapter.notes || chapter.notes.length === 0) {
    console.error(`  [FAIL] Missing notes in Chapter ${chapter.id}`);
    process.exit(1);
  } else {
    console.log(`  [OK] Notes: ${chapter.notes.length} items`);
  }

  if (!chapter.flashcards || chapter.flashcards.length === 0) {
    console.error(`  [FAIL] Missing flashcards in Chapter ${chapter.id}`);
    process.exit(1);
  } else {
    console.log(`  [OK] Flashcards: ${chapter.flashcards.length} items`);
  }

  if (!chapter.quiz || chapter.quiz.length === 0) {
    console.error(`  [FAIL] Missing quiz in Chapter ${chapter.id}`);
    process.exit(1);
  } else {
    console.log(`  [OK] Quiz: ${chapter.quiz.length} items`);
  }
});

console.log("\nAll data verified successfully!");
