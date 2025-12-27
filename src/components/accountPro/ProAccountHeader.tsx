import { StyleSheet, View } from "react-native";
import { Text } from "../UI/Text";

type ProAccountHeaderProps = {
  email: string | null;
};

export function ProAccountHeader({ email }: ProAccountHeaderProps) {
  return (
    <View style={styles.container}>
      <View style={styles.identity}>
        <Text variant="h2">Account</Text>

        {email && (
          <Text muted>
            Signed in as {email}
          </Text>
        )}
      </View>

      <View style={styles.status}>
        <View style={styles.dot} />
        <Text style={styles.statusText}>Pro active</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 12,
    maxWidth: 1100,
    width: "100%",
  },

  identity: {
    gap: 4,
  },

  status: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#0f7c3a",
  },

  statusText: {
    color: "#0f7c3a",
  }
});
