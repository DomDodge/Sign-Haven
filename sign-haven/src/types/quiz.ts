// Shared types for the quiz engine.
// Every question type gets its own type here, and they all get combined into
// one `Question` union at the bottom. Components import from this file so the
// data in src/data/courses.ts and the UI always agree on the shape.

export type TrueFalseQuestion = {
  id: string;
  type: "true-false"; // the "type" field is how the course screen knows which component to render
  prompt: string; // the statement the user judges, e.g. "This is the sign for 'A'"
  answer: boolean; // the correct answer
  explanation?: string; // optional: shown after answering to teach *why*
  // TODO (week 3+): add an optional `signId` that points to hand animation data
  // so the 3D hand can sign the prompt instead of just showing text.
};

export type MultipleChoiceQuestion = {
  id: string;
  type: "multiple-choice";
  prompt: string;
  choices: string[]; 
  answerIndex: number;
  explanation?: string; 
};

export type MatchPairsQuestion = {
  id: string;
  type: "match-pairs";
  prompt: string;
  pairs: { left: string; right: string }[];
};

// Not graded, but it lives in the same lesson flow as the questions.
export type Lecture = {
  id: string;
  type: "lecture";
  title: string;
  body: string;
  image?: string | number; // a URL string, or require("@/assets/...") which gives a number
  signId?: string; // later: points to hand animation data for the 3D hand
};

// Every step in a lesson. `switch (question.type)` narrows to the right one.
export type Question =
  | TrueFalseQuestion
  | MultipleChoiceQuestion
  | MatchPairsQuestion
  | Lecture;

export type Course = {
  id: string;
  title: string;
  description?: string;
  questions: Question[];
  // Later: `locked`/`requires` so the map can show progression.
};

// ---------------------------------------------------------------------------
// Shared props every question component should accept, so the course screen
// can treat them all the same way.
// ---------------------------------------------------------------------------
export type QuestionProps<Q> = {
  question: Q;
  // Called when the user is done with this question (after seeing feedback).
  onComplete: (isCorrect: boolean) => void;
};
