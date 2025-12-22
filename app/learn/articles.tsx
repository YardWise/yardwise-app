import React from "react";
import { ScrollView } from "react-native";
import NavBar from "../../src/components/Layout/Navbar";
import Screen from "../../src/components/Layout/Screen";
import ArticlesLayout from "../../src/components/articles/ArticlesLayout";



export default function ArticlesScreen() {

  return (
    <>
      <NavBar />

      <Screen>
        <ScrollView contentContainerStyle={{ padding: 80 }}>
          <ArticlesLayout />


        </ScrollView>
      </Screen>
    </>
  );
}
