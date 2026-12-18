import { Stack } from "expo-router";
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function RootLayout() {
  return (
    <GestureHandlerRootView>
      <Stack>
        <Stack.Screen name="index" options={{ title: "Sign Haven" }} />
        <Stack.Screen name="course/[courseId]" options={{ title: "Lesson" }} />
      </Stack>
    </GestureHandlerRootView>
  )
}
