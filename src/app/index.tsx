import { Text } from "@/src/atomics/atoms/text";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  return (
    <SafeAreaView className="flex-1 items-center justify-center">
      <Text className="text-red-500">Hello World</Text>
    </SafeAreaView>
  );
}
