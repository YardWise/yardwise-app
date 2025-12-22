import React from "react";
import { StyleSheet, View } from "react-native";
import { theme } from "../../theme";
import AuthCard from "./AuthCard";
import AuthHeader from "./AuthHeader";

interface AuthLayoutProps {
  onExit: () => void;
}

export default function AuthLayout({ onExit }: AuthLayoutProps) {
  return (
    <View style={styles.container}>
      <AuthHeader onExit={onExit}/>
      <View style={styles.center}>
        <AuthCard />
      </View>  
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.canvasIvory,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },
});
