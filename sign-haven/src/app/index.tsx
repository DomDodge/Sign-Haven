import { Link } from "expo-router";
import { ScrollView, StyleSheet, Text } from "react-native";

import { CourseNode } from "@/components/map/course-nod";
import { courses } from "@/data/courses";

// TODO: Home screen — the course map.
//   3. Later: read saved progress (SQLite) to mark courses completed/locked.
// Quick test before the map exists: temporarily render
//   <TrueFalse question={...} onComplete={(ok) => console.log(ok)} />
// here with a hard-coded question to see the component on your phone.

export default function Index() {
  return (
    // contentInsetAdjustmentBehavior="automatic": iOS measures the see-through
    // header bar and starts the content just below it (no hard-coded padding).
    <ScrollView
      style={styles.container}
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={styles.courseMap}
    >
      {/* TEMP: link to the 3D test screen. Remove when done testing. */}
      <Link href="/three-test">
        <Text style={styles.testLinkText}>Open 3D test</Text>
      </Link>

      {courses.map((course) => <CourseNode key={course.id} course={course} />)}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  // A ScrollView lays out its children with contentContainerStyle, not style.
  courseMap: {
    alignItems: "center",
    gap: 32,
    paddingVertical: 24,
  },
  testLinkText: {
    color: "#208AEF",
    fontSize: 16,
    fontWeight: "600",
  },
});
