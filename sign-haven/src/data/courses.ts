// TODO: Hard-coded course content for now (later this can move to SQLite / your API).
// Steps:
//   1. Import the Course type from "@/types/quiz" (once you add it).
//   2. Export an array: `export const courses: Course[] = [ ... ]`
//   3. Start with one course, e.g. "Fingerspelling A-E", with a mix of
//      lecture + true-false questions so you can test the flow end to end:
//        { id: "q1", type: "true-false", prompt: "...", answer: true, explanation: "..." }
//   4. Add a helper: `export function getCourse(id: string) { return courses.find(c => c.id === id) }`
// Every question needs a unique `id` (used as a React key and later for saving progress).

import { Course } from "@/types/quiz"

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
  {
    id: "fingerspelling-f-j",
    title: "Fingerspelling F–J",
    description: "The next five letters, including your first letter with movement.",
    questions: [
      {
        id: "fs-fj-lecture-1",
        type: "lecture",
        title: "Letters F to H",
        body:
          "F: Touch your index fingertip to your thumb to make a small circle. Your other three fingers point up.\n\n" +
          "G: Hold your index finger and thumb out parallel, pointing sideways. Your other fingers are curled in.\n\n" +
          "H: Hold your index and middle fingers together, pointing sideways. Your thumb holds the other fingers down.",
      },
      {
        id: "fs-fj-tf-1",
        type: "true-false",
        prompt: "For the letter F, your index finger and thumb touch to make a circle.",
        answer: true,
        explanation: "The other three fingers stay up, a bit like an \"OK\" hand.",
      },
      {
        id: "fs-fj-mc-1",
        type: "multiple-choice",
        prompt: "Which letter uses two fingers held together pointing sideways?",
        choices: ["F", "G", "H", "D"],
        answerIndex: 2,
        explanation: "H uses the index and middle fingers. G uses only the index finger and the thumb.",
      },
      {
        id: "fs-fj-lecture-2",
        type: "lecture",
        title: "Letters I and J",
        body:
          "I: Make a fist with your thumb across your fingers, then raise your pinky straight up.\n\n" +
          "J: Start with the I handshape, then draw the letter J in the air with your pinky. " +
          "J is one of only two letters that move. The other is Z.",
      },
      {
        id: "fs-fj-tf-2",
        type: "true-false",
        prompt: "The letter J is signed by holding your hand still in the I handshape.",
        answer: false,
        explanation: "J starts in the I handshape, but your pinky traces a J in the air.",
      },
      {
        id: "fs-fj-match-1",
        type: "match-pairs",
        prompt: "Match each letter to its handshape.",
        pairs: [
          { left: "F", right: "Index and thumb make a circle" },
          { left: "G", right: "Index and thumb point sideways" },
          { left: "I", right: "Pinky up" },
          { left: "J", right: "Pinky draws a hook" },
        ],
      },
    ],
  },
  {
    id: "basic-greetings",
    title: "Basic Greetings",
    description: "Polite words you'll use in almost every conversation.",
    questions: [
      {
        id: "greet-lecture-1",
        type: "lecture",
        title: "Hello and Thank You",
        body:
          "HELLO: Start with a flat hand near your forehead and move it outward, like a small salute.\n\n" +
          "THANK YOU: Touch the fingertips of a flat hand to your chin, then move your hand forward and down " +
          "toward the person you're thanking.",
      },
      {
        id: "greet-tf-1",
        type: "true-false",
        prompt: "THANK YOU starts with your fingertips touching your chin.",
        answer: true,
        explanation: "Then your hand moves forward, toward the person you're thanking.",
      },
      {
        id: "greet-lecture-2",
        type: "lecture",
        title: "Please and Sorry",
        body:
          "PLEASE: Place a flat hand on your chest and move it in a circle.\n\n" +
          "SORRY: Make a fist and move it in a circle on your chest.\n\n" +
          "The movement is the same. The handshape is what tells them apart.",
      },
      {
        id: "greet-mc-1",
        type: "multiple-choice",
        prompt: "Which sign is made with a fist circling on your chest?",
        choices: ["Please", "Sorry", "Hello", "Thank you"],
        answerIndex: 1,
        explanation: "PLEASE uses a flat hand. SORRY uses a fist.",
      },
      {
        id: "greet-tf-2",
        type: "true-false",
        prompt: "PLEASE and SORRY use the same handshape.",
        answer: false,
        explanation: "They share the circle on the chest, but PLEASE is a flat hand and SORRY is a fist.",
      },
      {
        id: "greet-match-1",
        type: "match-pairs",
        prompt: "Match each sign to how it's made.",
        pairs: [
          { left: "Hello", right: "Salute from the forehead" },
          { left: "Thank you", right: "From the chin, outward" },
          { left: "Please", right: "Flat hand circles chest" },
          { left: "Sorry", right: "Fist circles chest" },
        ],
      },
    ],
  },
];

export function getCourse(id: string) {
  return courses.find((course) => course.id === id);
}