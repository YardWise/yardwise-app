import { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  Modal,
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

/* ─────────────────────────────────────────────────
   Loading messages
───────────────────────────────────────────────── */

const LOADING_MESSAGES = [
  "Pulling USDA soil survey data for your address…",
  "Analyzing horizon depth and drainage class…",
  "Reviewing regional climate patterns…",
  "Matching turf performance data for your area…",
  "Calculating your soil health score…",
];

const INTERVAL_MS = 1750;
const FADE_OUT_MS = 180;
const FADE_IN_MS  = 280;

function ModalLoader() {
  const [msgIdx, setMsgIdx] = useState(0);
  const opacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const id = setInterval(() => {
      Animated.timing(opacity, {
        toValue: 0,
        duration: FADE_OUT_MS,
        useNativeDriver: true,
      }).start(() => {
        setMsgIdx((prev) => (prev + 1) % LOADING_MESSAGES.length);
        Animated.timing(opacity, {
          toValue: 1,
          duration: FADE_IN_MS,
          useNativeDriver: true,
        }).start();
      });
    }, INTERVAL_MS);

    return () => clearInterval(id);
  }, []);

  return (
    <View style={loader.wrap}>
      <ActivityIndicator size="large" color={theme.colors.moss} />
      <Animated.View style={[loader.messageWrap, { opacity }]}>
        <Text style={loader.message}>{LOADING_MESSAGES[msgIdx]}</Text>
      </Animated.View>
      <Text style={loader.footnote}>This usually takes 15–30 seconds.</Text>
    </View>
  );
}

/* ─────────────────────────────────────────────────
   Modal
───────────────────────────────────────────────── */

interface Props {
  visible: boolean;
  loading: boolean;
  error: string | null;
  onConfirm: (email: string) => void;
  onCancel: () => void;
}

function isValidEmail(s: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
}

export function EmailCaptureModal({
  visible,
  loading,
  error,
  onConfirm,
  onCancel,
}: Props) {
  const [email, setEmail] = useState("");
  const valid = isValidEmail(email);

  const handleConfirm = () => {
    if (!valid || loading) return;
    onConfirm(email);
  };

  return (
    <Modal
      transparent
      animationType="fade"
      visible={visible}
      onRequestClose={onCancel}
    >
      <View style={styles.overlay}>
        <View style={styles.card}>
          {loading ? (
            <ModalLoader />
          ) : (
            <>
              <Text variant="h3" style={styles.title}>
                Where should we send your results?
              </Text>

              <Text muted style={styles.message}>
                Enter your email to receive your full soil breakdown. Your score
                reveals here immediately.
              </Text>

              <TextInput
                value={email}
                onChangeText={setEmail}
                onSubmitEditing={handleConfirm}
                placeholder="your@email.com"
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                autoFocus
                editable={!loading}
                style={[styles.input, !!error && styles.inputError]}
                placeholderTextColor={theme.colors.muted}
              />

              {error && <Text style={styles.errorText}>{error}</Text>}

              <View style={styles.actions}>
                <Pressable
                  onPress={onCancel}
                  disabled={loading}
                  style={({ pressed }) => [
                    styles.cancelBtn,
                    pressed && styles.pressed,
                  ]}
                >
                  <Text>Go Back</Text>
                </Pressable>

                <Pressable
                  onPress={handleConfirm}
                  disabled={!valid || loading}
                  style={({ pressed }) => [
                    styles.confirmBtn,
                    (!valid || loading) && styles.confirmDisabled,
                    pressed && styles.pressed,
                  ]}
                >
                  <Text style={styles.confirmText}>Reveal My Score</Text>
                </Pressable>
              </View>

              <Text style={styles.footnote}>
                No account required. We don't share your information.
              </Text>
            </>
          )}
        </View>
      </View>
    </Modal>
  );
}

/* ─────────────────────────────────────────────────
   Styles
───────────────────────────────────────────────── */

const loader = StyleSheet.create({
  wrap: {
    paddingVertical: 12,
    alignItems: "center",
    gap: 20,
  },
  messageWrap: {
    minHeight: 48,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 8,
  },
  message: {
    fontSize: 15,
    lineHeight: 22,
    color: theme.colors.textSecondary,
    textAlign: "center",
  },
  footnote: {
    fontSize: 12,
    color: theme.colors.muted,
    textAlign: "center",
  },
});

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  card: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 28,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 24,
    elevation: 10,
  },
  title: {
    marginBottom: 8,
  },
  message: {
    marginBottom: 20,
    lineHeight: 20,
  },
  input: {
    height: 48,
    paddingHorizontal: 16,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.12)",
    backgroundColor: "#FAFAF9",
    fontSize: 15,
    color: theme.colors.textPrimary,
    marginBottom: 8,
    outlineStyle: "none",
  },
  inputError: {
    borderColor: theme.colors.error,
  },
  errorText: {
    fontSize: 13,
    color: theme.colors.error,
    marginBottom: 16,
  },
  actions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 12,
    marginTop: 8,
  },
  cancelBtn: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: "#F3F4F6",
  },
  confirmBtn: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: theme.colors.deepForest,
  },
  confirmDisabled: {
    opacity: 0.4,
  },
  confirmText: {
    color: "#fff",
    fontWeight: "600",
  },
  pressed: {
    opacity: 0.85,
  },
  footnote: {
    marginTop: 16,
    fontSize: 11,
    color: theme.colors.muted,
    textAlign: "center",
  },
});
