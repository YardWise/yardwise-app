import React from "react";
import { ScrollView } from "react-native";
import Footer from "../src/components/Layout/Footer";
import NavBar from "../src/components/Layout/Navbar";
import Screen from "../src/components/Layout/Screen";
// import FAQContent from "../src/components/faq/FAQContent";
import FAQContent from "../src/components/faqs/FAQContent";
import FAQHero from "../src/components/faqs/FAQHero";

export default function FAQS() {
  return (
    <>
      <NavBar />
      <Screen>
        <ScrollView contentContainerStyle={styles.page}>
          
          <FAQHero />
          <FAQContent />

          <Footer />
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
