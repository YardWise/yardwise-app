import React from "react";
import {
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  View,
  ViewStyle,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "../../theme/ThemeProvider";

type ScreenProps = {
  children: React.ReactNode;
  scrollable?: boolean;
  style?: ViewStyle;
  noPadding?: boolean;
};

const Screen: React.FC<ScreenProps> = ({
  children,
  scrollable = true,
  style,
  noPadding = false,
}) => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();     // ✅ FIX — now insets exists
  const Container = scrollable ? ScrollView : View;

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.colors.bg }]}>
      <StatusBar barStyle="dark-content" />

      <Container
        style={[
          styles.container,
          !noPadding && { paddingTop: isWeb ? 0 : insets.top }, // use insets safely
          !noPadding && styles.defaultPadding,
          style,
          { backgroundColor: theme.colors.bg },
        ]}
        contentContainerStyle={scrollable ? styles.contentContainer : undefined}
      >
        {children}
      </Container>
    </SafeAreaView>
  );
};

const isWeb = Platform.OS === "web";

const styles = StyleSheet.create({
  safeArea: {
    width: "100%",
  },
  container: {
    width: "100%",
  },
  defaultPadding: {
    // paddingBottom: 32,
  },
  contentContainer: {
    // paddingBottom: 32,
  },
});

export default Screen;
