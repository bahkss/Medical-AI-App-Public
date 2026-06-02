import React from "react";
import { View } from "react-native";
import AppNavigator from "../(tabs)/src/navigation/navigation"; // adjust path if needed

export default function Index() {
  return (
      <View style={{ flex: 1 }}>
        <AppNavigator />
      </View>
  );
}