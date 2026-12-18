// TODO: Multiple choice question component.
// Copy the pattern from true-false.tsx:
//   - Props: QuestionProps<MultipleChoiceQuestion> (add that type in src/types/quiz.ts first)
//   - State: `selectedIndex: number | null`
//   - Render the prompt, then map over `question.choices` to make one Pressable per choice
//   - After picking: lock the buttons, color the right one green and the wrong pick red
//   - Show explanation (if any) + a Continue button that calls onComplete(isCorrect)
// Stretch: shuffle the choices so the answer isn't always in the same spot
//   (shuffle once with useState(() => shuffled) so it doesn't reshuffle every render).

import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import type { QuestionProps, MultipleChoiceQuestion } from "@/types/quiz";

export default function MultipleChoice({
  question,
  onComplete,
}: QuestionProps<MultipleChoiceQuestion>) {
  // null = not answered yet, true/false = what the user picked
  const [selected, setSelected] = useState<number | null>(null);

  const hasAnswered = selected !== null;
  const isCorrect = selected === question.answerIndex;

  // Pick a button's color based on whether it was chosen / correct.
  function getButtonStyle(value: number) {
    if (!hasAnswered) return styles.option;
    if (value === question.answerIndex) return [styles.option, styles.correct];
    if (value === selected) return [styles.option, styles.wrong];
    return [styles.option, styles.faded];
  }

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Select the Correct Answer</Text>
      <Text style={styles.prompt}>{question.prompt}</Text>

      <View style={styles.options}>
        {question.choices.map((choice, index) => (
          <Pressable
            key={index}
            style={getButtonStyle(index)}
            onPress={() => setSelected(index)}
            disabled={hasAnswered}
            accessibilityRole="button"
          >
            <Text style={styles.optionText}>{choice}</Text>
          </Pressable>
        ))}
      </View>

      {hasAnswered && (
        <View style={styles.feedback}>
          <Text style={[styles.feedbackTitle, isCorrect ? styles.correctText : styles.wrongText]}>
            {isCorrect ? "Correct!" : "Not quite"}
          </Text>
          {question.explanation && (
            <Text style={styles.explanation}>{question.explanation}</Text>
          )}

          <Pressable
            style={styles.continue}
            onPress={() => onComplete(isCorrect)}
            accessibilityRole="button"
          >
            <Text style={styles.continueText}>Continue</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    gap: 24,
    justifyContent: "center",
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#888",
    textTransform: "uppercase",
  },
  prompt: {
    fontSize: 24,
    fontWeight: "700",
  },
  options: {
    flexDirection: "row",
    gap: 12,
  },
  option: {
    flex: 1,
    paddingVertical: 20,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#ccc",
    alignItems: "center",
  },
  optionText: {
    fontSize: 18,
    fontWeight: "600",
  },
  correct: {
    borderColor: "#2e9e44",
    backgroundColor: "#e3f6e7",
  },
  wrong: {
    borderColor: "#d64545",
    backgroundColor: "#fbe5e5",
  },
  faded: {
    opacity: 0.4,
  },
  feedback: {
    gap: 12,
  },
  feedbackTitle: {
    fontSize: 20,
    fontWeight: "700",
  },
  correctText: {
    color: "#2e9e44",
  },
  wrongText: {
    color: "#d64545",
  },
  explanation: {
    fontSize: 16,
    color: "#555",
  },
  continue: {
    backgroundColor: "#208AEF",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  continueText: {
    color: "white",
    fontSize: 18,
    fontWeight: "700",
  },
});