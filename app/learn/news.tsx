import React from "react";
import { ScrollView } from "react-native";
import NavBar from "../../src/components/Layout/Navbar";
import Screen from "../../src/components/Layout/Screen";
import NewsLayout from "../../src/components/news/NewsLayout";

export default function NewsScreen() {
  return (
    <>
      <NavBar />
      <Screen>
        <ScrollView contentContainerStyle={{ padding: 80 }}>
          <NewsLayout />
        </ScrollView>
      </Screen>
    </>
  );
}
