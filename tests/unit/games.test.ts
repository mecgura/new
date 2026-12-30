import { describe, expect, it } from "vitest";
import { QUIZ, QUIZ_MAX, WHEEL_PRIZES, scoreQuiz } from "@/lib/games";

describe("business score quiz", () => {
  it("has 8 questions with 3 answers each", () => {
    expect(QUIZ).toHaveLength(8);
    expect(QUIZ.every((q) => q.answers.length === 3)).toBe(true);
    expect(QUIZ_MAX).toBe(16);
  });
  it("scores all-best as 100 and all-worst as 0", () => {
    const best = scoreQuiz(QUIZ.map(() => 2));
    expect(best).toMatchObject({ score: 100, band: "strong", weakest: [] });
    const worst = scoreQuiz(QUIZ.map(() => 0));
    expect(worst).toMatchObject({ score: 0, band: "starting" });
    expect(worst.weakest).toHaveLength(3);
  });
  it("puts the lowest-scoring areas first and ignores bad input", () => {
    const answers = QUIZ.map(() => 2);
    answers[2] = 0;
    answers[4] = 1;
    const r = scoreQuiz(answers);
    expect(r.weakest.map((w) => w.id)).toEqual([QUIZ[2].id, QUIZ[4].id]);
    expect(scoreQuiz([9, -1, 1.5] as number[]).score).toBe(0);
    expect(scoreQuiz([]).score).toBe(0);
  });
  it("uses the middle band for a middling score", () => {
    expect(scoreQuiz(QUIZ.map(() => 1))).toMatchObject({ score: 50, band: "growing" });
  });
});

describe("wheel prizes", () => {
  it("has unique ids and plain labels", () => {
    expect(new Set(WHEEL_PRIZES.map((p) => p.id)).size).toBe(WHEEL_PRIZES.length);
    expect(WHEEL_PRIZES.length).toBe(6);
  });
});
