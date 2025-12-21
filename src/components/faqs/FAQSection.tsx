import React from "react";
import { StyleSheet, View } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";
import { FAQItem } from "./FAQItem";

interface FAQEntry {
  question: string;
  answer: string;
}

interface FAQSectionProps {
  title: string;
  items: FAQEntry[];
}

export function FAQSection({ title, items }: FAQSectionProps) {
  return (
    <View style={styles.section}>
      <Text variant="h3" style={styles.title}>
        {title}
      </Text>

      {items.map((item, index) => (
        <FAQItem
          key={index}
          question={item.question}
          answer={item.answer}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: theme.spacing.xl,
  },
  title: {
    marginBottom: theme.spacing.md,
  },
});
