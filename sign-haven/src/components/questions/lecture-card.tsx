// Lecture card — teaches something before the questions that test it.
// Not graded, but it uses the same props shape (QuestionProps) as the questions
// so the course screen can treat it like any other step.
// Later (week 2-3): show the 3D hand for question.signId.

import { Image } from "expo-image";
import { Pressable, ScrollView, StyleSheet, Text } from "react-native";

import type { Lecture, QuestionProps } from "@/types/quiz";

export default function LectureCard({
  question,
  onComplete,
}: QuestionProps<Lecture>) {
  return (
    // ScrollView in case the body text is longer than the screen.
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.label}>Lesson</Text>
      <Text style={styles.title}>{question.title}</Text>

      {/* Only render the image if this lecture has one. */}
      {question.image && (
        <Image source={question.image} style={styles.image} contentFit="contain" />
      )}

      <Text style={styles.body}>{question.body}</Text>

      <Pressable
        style={styles.continue}
        onPress={() => onComplete(true)} // lectures always "pass"
        accessibilityRole="button"
      >
        <Text style={styles.continueText}>Continue</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1, // ScrollView uses flexGrow (not flex) so short content still centers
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
  title: {
    fontSize: 24,
    fontWeight: "700",
  },
  image: {
    width: "100%",
    height: 200,
    borderRadius: 12,
  },
  body: {
    fontSize: 18,
    lineHeight: 26,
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
