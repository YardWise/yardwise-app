import React from "react";
import { ScrollView } from "react-native";
import NavBar from "../../src/components/Layout/Navbar";
import Screen from "../../src/components/Layout/Screen";
import { Text } from "../../src/components/UI/Text";

export default function NewsScreen() {
  return (
    <>
      <NavBar />
      <Screen>
        <ScrollView contentContainerStyle={{ padding: 80 }}>
          <Text variant="h1">YardWise News</Text>

          <Text style={{ marginTop: 16 }}>
            Product updates, improvements, and milestones as YardWise evolves.
          </Text>

          {/* News items go here */}
        </ScrollView>
      </Screen>
    </>
  );
}
