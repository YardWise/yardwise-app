import React from "react";
import { ScrollView } from "react-native";
import DataTransparencySection from "../src/components/howItWorks/DataTransparency";
import HowItWorksHero from "../src/components/howItWorks/Hero";
import HowItWorksCTA from "../src/components/howItWorks/HowItWorksCTA";
import Footer from "../src/components/Layout/Footer";
import NavBar from "../src/components/Layout/Navbar";
import Screen from "../src/components/Layout/Screen";

export default function AboutScreen() {
  return (
    <>
      <NavBar />
      <Screen>
        <ScrollView contentContainerStyle={styles.page}>
          <HowItWorksHero />
          <DataTransparencySection />
          <HowItWorksCTA />
          <Footer />
        </ScrollView>
      </Screen>
      
    </>
  );
}



const styles = {
 
};
