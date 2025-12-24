import React from "react";
import { ScrollView } from "react-native";
import Screen from "../src/components/Layout/Screen";
import FAQContent from "../src/components/faqs/FAQContent";
import FAQHero from "../src/components/faqs/FAQHero";

export default function FAQS() {
  return (
    <>
      <Screen>
        <ScrollView contentContainerStyle={styles.page}>
          <FAQHero />
          <FAQContent />
        </ScrollView>
      </Screen>
    </>
  );
}

const styles = {
  page: {
    // paddingVertical: 80,
  },
};
