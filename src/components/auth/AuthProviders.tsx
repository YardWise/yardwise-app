import React from "react";
import { Linking, Pressable, StyleSheet, View } from "react-native";
import { OAUTH_PROVIDERS } from "../../services/authApi";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

export default function AuthProviders() {
  return (
    <View style={styles.wrapper}>
      {Object.entries(OAUTH_PROVIDERS).map(([key, provider]) => (
        <Pressable
          key={key}
          style={styles.button}
          onPress={() => {
            Linking.openURL(provider.url);
          }}
        >
          <Text variant="body">Continue with {provider.label}</Text>
        </Pressable>
      ))}

      <View style={styles.divider}>
        <View style={styles.line} />
        <Text variant="caption">OR</Text>
        <View style={styles.line} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 24,
  },
  button: {
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: theme.colors.sageGreen,
    alignItems: "center",
    marginBottom: 12,
  },
  divider: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: theme.colors.sageGreen,
    opacity: 0.4,
  },
});
