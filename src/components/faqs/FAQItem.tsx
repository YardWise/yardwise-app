import React, { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Text } from "../UI/Text";
import { theme } from "../../theme";

interface FAQItemProps {
  question: string;
  answer: string;
}

export function FAQItem({ question, answer }: FAQItemProps) {
  const [open, setOpen] = useState(false);

  return (
    <View style={styles.item}>
      <Pressable
        onPress={() => setOpen(!open)}
        style={styles.questionRow}
      >
        <Ionicons
          name={open ? "chevron-down" : "chevron-forward"}
          size={18}
          color={theme.colors.moss}
          style={styles.icon}
        />

        <Text style={styles.question}>
          {question}
        </Text>
      </Pressable>

      {open && (
        <Text style={styles.answer}>
          {answer}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    marginBottom: theme.spacing.md,
  },
  questionRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
    paddingVertical: 6,
  },
  icon: {
    marginTop: 2,
  },
  question: {
    fontSize: 15,
    fontWeight: "500",
    color: theme.colors.textPrimary,
    flex: 1,
  },
  answer: {
    marginLeft: 28, // aligns under text, not arrow
    marginTop: 6,
    fontSize: 14,
    lineHeight: 22,
    color: theme.colors.textSecondary,
  },
});
