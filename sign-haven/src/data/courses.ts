// TODO: Hard-coded course content for now (later this can move to SQLite / your API).
// Steps:
//   1. Import the Course type from "@/types/quiz" (once you add it).
//   2. Export an array: `export const courses: Course[] = [ ... ]`
//   3. Start with one course, e.g. "Fingerspelling A-E", with a mix of
//      lecture + true-false questions so you can test the flow end to end:
//        { id: "q1", type: "true-false", prompt: "...", answer: true, explanation: "..." }
//   4. Add a helper: `export function getCourse(id: string) { return courses.find(c => c.id === id) }`
// Every question needs a unique `id` (used as a React key and later for saving progress).

import { Course} from "@/types/quiz"

export const courses: Course[] = [
  {
    id: "fingerspelling-a-e",
    title: "Fingerspelling A–E",
    description: "Your first five letters of the ASL alphabet.",
    questions: [
      {
        id: "fs-ae-lecture",
        type: "lecture",
        title: "Letters A to E",
        body:
          "A: Make a fist with your thumb resting along the side of your index finger.\n\n" +
          "B: Hold your hand flat, fingers together and pointing up, thumb folded across your palm.\n\n" +
          "C: Curve your fingers and thumb into the shape of the letter C.\n\n" +
          "D: Point your index finger up. Touch your other fingertips to your thumb to make a circle.\n\n" +
          "E: Curl your fingers down so the tips rest on your thumb, which is tucked across your palm.",
      },
      {
        id: "fs-ae-tf-1",
        type: "true-false",
        prompt: "For the letter B, your fingers are held together and point straight up.",
        answer: true,
        explanation: "B is a flat hand with the thumb folded across the palm.",
      },
      {
        id: "fs-ae-tf-2",
        type: "true-false",
        prompt: "For the letter A, your thumb wraps across the front of your fingers.",
        answer: false,
        explanation:
          "In A the thumb rests along the side of the index finger. Thumb across the front is the letter S.",
      },
      {
        id: "fs-ae-mc-1",
        type: "multiple-choice",
        prompt: "Which letter has the index finger pointing up and the other fingers touching the thumb?",
        choices: ["A", "C", "D", "E"],
        answerIndex: 2,
        explanation: "D: the circle made by the other fingers and thumb, plus the raised index finger, looks like a lowercase d.",
      },
      {
        id: "fs-ae-match-1",
        type: "match-pairs",
        prompt: "Match each letter to its handshape.",
        pairs: [
          { left: "A", right: "Fist, thumb on the side" },
          { left: "B", right: "Flat hand, fingers up" },
          { left: "C", right: "Curved hand" },
          { left: "E", right: "Fingertips resting on thumb" },
        ],
      },
    ],
  },
];

export function getCourse(id: string) {
  return courses.find((course) => course.id === id);
}