import { useRouter } from "expo-router";
import { Pressable, StyleSheet, View } from "react-native";

import { useAuth } from "../../src/auth/AuthContext";
import Screen from "../../src/components/Layout/Screen";
import { Text } from "../../src/components/UI/Text";
import { logout } from "../../src/services/authApi";
import { theme } from "../../src/theme";

export default function AccountPage() {
  const { user, accessToken, clearAuth } = useAuth();
  const router = useRouter();

  async function handleLogout() {
    try {
      if (accessToken) {
        await logout(accessToken);
      }
    } catch {
      // backend failure shouldn't block logout UX
    } finally {
      await clearAuth();
      router.replace("/");
    }
  }

  return (
    <Screen>
      <View style={styles.container}>
        <View style={styles.inner}>
          <Text variant="h1" style={styles.heading}>
            Account
          </Text>

          <View style={styles.section}>
            <Text variant="h3">Email</Text>
            <Text variant="body" style={styles.value}>
              {user?.email}
            </Text>
          </View>

          <View style={styles.divider} />

          <Pressable onPress={handleLogout} style={styles.logout}>
            <Text variant="body" style={styles.logoutText}>
              Log out
            </Text>
          </Pressable>
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingTop: 80,
    paddingHorizontal: 24,
  },
  inner: {
    maxWidth: 720,
    width: "100%",
    alignSelf: "center",
  },
  heading: {
    marginBottom: 32,
  },
  section: {
    marginBottom: 24,
  },
  value: {
    marginTop: 6,
    opacity: 0.85,
  },
  divider: {
    height: 1,
    backgroundColor: theme.colors.moss,
    opacity: 0.25,
    marginVertical: 32,
  },
  logout: {
    alignSelf: "flex-start",
  },
  logoutText: {
    color: theme.colors.deepForest,
    fontWeight: "500",
  },
});
