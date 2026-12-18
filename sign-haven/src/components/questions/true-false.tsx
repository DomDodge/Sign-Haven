import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import type { QuestionProps, TrueFalseQuestion } from "@/types/quiz";

// How this component works (use this as the template for the other questions):
//   1. Show the prompt.
//   2. User taps True or False -> we save their choice in state.
//   3. Once a choice is saved, the buttons lock and we show feedback.
//   4. User taps Continue -> we call onComplete(isCorrect) and the parent
//      (the course screen) decides what comes next.
// The component does NOT know about scores or which question is next.
// That keeps it reusable.

export default function TrueFalse({
  question,
  onComplete,
}: QuestionProps<TrueFalseQuestion>) {
  // null = not answered yet, true/false = what the user picked
  const [selected, setSelected] = useState<boolean | null>(null);

  const hasAnswered = selected !== null;
  const isCorrect = selected === question.answer;

  // Pick a button's color based on whether it was chosen / correct.
  function getButtonStyle(value: boolean) {
    if (!hasAnswered) return styles.option;
    if (value === question.answer) return [styles.option, styles.correct];
    if (value === selected) return [styles.option, styles.wrong];
    return [styles.option, styles.faded];
  }

  return (
    <View style={styles.container}>
      <Text style={styles.label}>True or False?</Text>
      <Text style={styles.prompt}>{question.prompt}</Text>

      <View style={styles.options}>
        {[true, false].map((value) => (
          <Pressable
            key={String(value)}
            style={getButtonStyle(value)}
            onPress={() => setSelected(value)}
            disabled={hasAnswered}
            accessibilityRole="button"
          >
            <Text style={styles.optionText}>{value ? "True" : "False"}</Text>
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
