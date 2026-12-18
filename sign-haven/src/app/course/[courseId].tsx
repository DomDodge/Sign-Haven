// Course (lesson) screen — runs through one course's questions in order.
// This is the quiz engine: it owns the score and which step you're on.
// Each question component just reports back through onComplete(isCorrect).
// Stretch: a progress bar at the top (index / questions.length).

import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import MatchPairs from "@/components/questions/match-pairs";
import MultipleChoice from "@/components/questions/multiple-choice";
import TrueFalse from "@/components/questions/true-false";
import { getCourse } from "@/data/courses";

export default function CourseScreen() {
  const { courseId } = useLocalSearchParams<{ courseId: string }>();
  const course = getCourse(courseId);

  // Hooks must run before any early return, so they come first.
  const [index, setIndex] = useState(0); // which question you're on (0 = first)
  const [correctCount, setCorrectCount] = useState(0); // how many answered correctly

  // find() returns undefined (not null) when nothing matches; !course catches both.
  if (!course) {
    return (
      <View style={styles.center}>
        <Text style={styles.title}>Course Not Found</Text>
      </View>
    );
  }

  // Lectures aren't graded, so only count real questions toward the score.
  const gradedCount = course.questions.filter((q) => q.type !== "lecture").length;

  // Every question component calls this when the user taps Continue.
  function handleComplete(isCorrect: boolean) {
    if (isCorrect) setCorrectCount(correctCount + 1);
    setIndex(index + 1);
  }

  // Step 6: past the last question -> results screen.
  if (index >= course.questions.length) {
    return (
      <View style={styles.center}>
        <Text style={styles.title}>Lesson Complete!</Text>
        <Text style={styles.score}>
          {correctCount} / {gradedCount} correct
        </Text>
        <Pressable style={styles.button} onPress={() => router.back()} accessibilityRole="button">
          <Text style={styles.buttonText}>Back to Map</Text>
        </Pressable>
      </View>
    );
  }

  const question = course.questions[index];

  // Step 4: pick the right component for this question's type.
  // Inside each case, TypeScript knows exactly which question type it is.
  // key={question.id} gives each question fresh state when you move on.
  function renderQuestion() {
    switch (question.type) {
      case "true-false":
        return <TrueFalse key={question.id} question={question} onComplete={handleComplete} />;
      case "multiple-choice":
        return <MultipleChoice key={question.id} question={question} onComplete={handleComplete} />;
      case "match-pairs":
        return <MatchPairs key={question.id} question={question} onComplete={handleComplete} />;
      case "lecture":
        // TODO: replace with <LectureCard key={question.id} question={question} onComplete={...} />
        // once lecture-card.tsx is built. Lectures skip handleComplete so they don't count as score.
        return (
          <View key={question.id} style={styles.center}>
            <Text style={styles.title}>{question.title}</Text>
            <Text style={styles.body}>{question.body}</Text>
            <Pressable style={styles.button} onPress={() => setIndex(index + 1)} accessibilityRole="button">
              <Text style={styles.buttonText}>Continue</Text>
            </Pressable>
          </View>
        );
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text>Step {index + 1} / {course.questions.length}</Text>
        <Text>Correct: {correctCount}</Text>
      </View>

      {renderQuestion()}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, // the question components use flex: 1, so the parent must too
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 24,
    paddingTop: 16,
  },
  center: {
    flex: 1,
    padding: 24,
    gap: 16,
    justifyContent: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
  },
  score: {
    fontSize: 20,
  },
  button: {
    backgroundColor: "#208AEF",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "700",
  },
});
