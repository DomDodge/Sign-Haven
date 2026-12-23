import { Link } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import { CourseNode } from "@/components/map/course-nod";
import { courses } from "@/data/courses";

// TODO: Home screen — the course map.
//   3. Later: read saved progress (SQLite) to mark courses completed/locked.
// Quick test before the map exists: temporarily render
//   <TrueFalse question={...} onComplete={(ok) => console.log(ok)} />
// here with a hard-coded question to see the component on your phone.

export default function Index() {
  return (
    <View style={styles.container}>
      
      <Link href="/three-test" style={styles.testLink}>
        <Text style={styles.testLinkText}>Open 3D test</Text>
      </Link>

      <ScrollView style={styles.courseMap}>
        {courses.map((course) => <CourseNode key={course.id} course={course} />)}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  courseMap: {
    paddingTop: 100,
  },
  testLink: {
    marginTop: 16,
  },
  testLinkText: {
    color: "#208AEF",
    fontSize: 16,
    fontWeight: "600",
  },
});
