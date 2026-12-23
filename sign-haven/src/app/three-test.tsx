// Temporary test screen for the 3D canvas (Week 1: Three.js setup).
// Every file in src/app/ is a route, so this one opens at "/three-test".
// Delete this file (and the home screen link to it) once HandCanvas is used for real.

import { StyleSheet, View } from "react-native";

import { HandCanvas } from "@/components/three/hand-canvas";

export default function ThreeTest() {
  return (
    // The Canvas fills its parent, so the parent needs a size (flex: 1 = full screen).
    <View style={styles.container}>
      <HandCanvas />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
