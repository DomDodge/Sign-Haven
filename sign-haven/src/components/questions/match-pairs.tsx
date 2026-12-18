import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import type { MatchPairsQuestion, QuestionProps } from "@/types/quiz";

// How this component works:
//   - The left column shows pairs in their original order.
//   - The right column shows the SAME pairs, shuffled. We store it as a list of
//     pair indexes, e.g. [2, 0, 1] means "show pair 2's right side first".
//   - A match is correct when the right item's pair index === the selected left index.
//   - When every pair is matched, Continue calls onComplete(no mistakes made).

// Fisher-Yates shuffle: returns a new shuffled copy, leaves the original alone.
function shuffle<T>(items: T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export default function MatchPairs({
  question,
  onComplete,
}: QuestionProps<MatchPairsQuestion>) {
  // Passing a function to useState means the shuffle runs once, not every render.
  const [rightOrder] = useState(() => shuffle(question.pairs.map((_, i) => i)));
  const [selectedLeft, setSelectedLeft] = useState<number | null>(null);
  const [matched, setMatched] = useState<number[]>([]); // pair indexes already matched
  const [wrongPair, setWrongPair] = useState<number | null>(null); // right item shown red
  const [mistakes, setMistakes] = useState(0);

  const isDone = matched.length === question.pairs.length;

  function handleLeftPress(pairIndex: number) {
    setWrongPair(null);
    setSelectedLeft(pairIndex);
  }

  function handleRightPress(pairIndex: number) {
    if (selectedLeft === null) return; // need to pick a left item first

    if (pairIndex === selectedLeft) {
      setMatched([...matched, pairIndex]);
      setWrongPair(null);
    } else {
      setWrongPair(pairIndex);
      setMistakes(mistakes + 1);
    }
    setSelectedLeft(null);
  }

  function getLeftStyle(pairIndex: number) {
    if (matched.includes(pairIndex)) return [styles.item, styles.correct, styles.faded];
    if (pairIndex === selectedLeft) return [styles.item, styles.selected];
    return styles.item;
  }

  function getRightStyle(pairIndex: number) {
    if (matched.includes(pairIndex)) return [styles.item, styles.correct, styles.faded];
    if (pairIndex === wrongPair) return [styles.item, styles.wrong];
    return styles.item;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Match the Pairs</Text>
      <Text style={styles.prompt}>{question.prompt}</Text>

      <View style={styles.columns}>
        <View style={styles.column}>
          {question.pairs.map((pair, pairIndex) => (
            <Pressable
              key={pairIndex}
              style={getLeftStyle(pairIndex)}
              onPress={() => handleLeftPress(pairIndex)}
              disabled={matched.includes(pairIndex)}
              accessibilityRole="button"
            >
              <Text style={styles.itemText}>{pair.left}</Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.column}>
          {rightOrder.map((pairIndex) => (
            <Pressable
              key={pairIndex}
              style={getRightStyle(pairIndex)}
              onPress={() => handleRightPress(pairIndex)}
              disabled={matched.includes(pairIndex)}
              accessibilityRole="button"
            >
              <Text style={styles.itemText}>{question.pairs[pairIndex].right}</Text>
            </Pressable>
          ))}
        </View>
      </View>

      {isDone && (
        <View style={styles.feedback}>
          <Text style={[styles.feedbackTitle, mistakes === 0 ? styles.correctText : styles.wrongText]}>
            {mistakes === 0 ? "Perfect!" : `Done with ${mistakes} mistake${mistakes === 1 ? "" : "s"}`}
          </Text>

          <Pressable
            style={styles.continue}
            onPress={() => onComplete(mistakes === 0)}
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
  columns: {
    flexDirection: "row",
    gap: 12,
  },
  column: {
    flex: 1,
    gap: 12,
  },
  item: {
    paddingVertical: 16,
    paddingHorizontal: 8,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#ccc",
    alignItems: "center",
  },
  itemText: {
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
  selected: {
    borderColor: "#208AEF",
    backgroundColor: "#e3f0fd",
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
