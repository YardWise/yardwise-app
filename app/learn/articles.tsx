import React from "react";
import { ScrollView } from "react-native";
import NavBar from "../../src/components/Layout/Navbar";
import Screen from "../../src/components/Layout/Screen";
import { Text } from "../../src/components/UI/Text";

export default function ArticlesScreen() {
  return (
    <>
      <NavBar />
      <Screen>
        <ScrollView contentContainerStyle={{ padding: 80 }}>
          <Text variant="h1">Articles</Text>

          <Text style={{ marginTop: 16 }}>
            Clear explanations about soil, lawns, and the data behind YardWise.
          </Text>

          {/* Article list goes here */}
        </ScrollView>
      </Screen>
    </>
  );
}
