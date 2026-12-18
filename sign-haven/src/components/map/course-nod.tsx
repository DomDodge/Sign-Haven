// Course node — one circle/button on the home screen's course map.
// Tapping it opens src/app/course/[courseId].tsx for that course.
// Stretch: offset nodes left/right in a zigzag for a "path" look.

import { Link } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

import type { Course } from "@/types/quiz";

type CourseNodeProps = {
  course: Course;
  locked?: boolean; // optional: undefined counts as false
  completed?: boolean;
};

export function CourseNode({ course, locked = false, completed = false }: CourseNodeProps) {
  const circle = (
    <Pressable
      // flatten: <Link asChild> can't merge a style array, so combine it into one object
      style={StyleSheet.flatten([
        styles.circle,
        completed && styles.completed,
        locked && styles.locked,
      ])}
      disabled={locked}
      accessibilityRole="button"
      accessibilityLabel={course.title}
    >
      <Text style={styles.icon}>{locked ? "🔒" : completed ? "✓" : "★"}</Text>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      {locked ? (
        circle
      ) : (
        // asChild: Link passes its "navigate on press" behavior to the Pressable
        // instead of wrapping it in its own text link.
        <Link href={`/course/${course.id}`} asChild>
          {circle}
        </Link>
      )}
      <Text style={[styles.title, locked && styles.lockedText]}>{course.title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    gap: 8,
  },
  circle: {
    width: 80,
    height: 80,
    borderRadius: 40, // half the width = a circle
    backgroundColor: "#208AEF",
    alignItems: "center",
    justifyContent: "center",
  },
  completed: {
    backgroundColor: "#2e9e44",
  },
  locked: {
    backgroundColor: "#ccc",
  },
  icon: {
    fontSize: 32,
    color: "white",
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
  lockedText: {
    color: "#888",
  },
});
