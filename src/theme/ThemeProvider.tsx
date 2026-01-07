// src/theme/ThemeProvider.tsx
import React, { createContext, useContext } from "react";
import { StyleSheet, View } from "react-native";
import { theme } from "./index";

const ThemeContext = createContext(theme);

export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <ThemeContext.Provider value={theme}>
      <View style={styles.canvas}>
        {children}
      </View>
    </ThemeContext.Provider>
  );
};

const styles = StyleSheet.create({
  canvas: {
    flex: 1,
    backgroundColor: theme.colors.canvasIvory, // 👈 YOUR cream color
  },
});