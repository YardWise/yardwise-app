import { useState } from "react";
import { Pressable, StyleSheet, View, useWindowDimensions } from "react-native";
import { theme } from "../../theme";
import { Text } from "../UI/Text";

const FAQS = [
  {
    q: "How does YardWise calculate a score for my specific address?",
    a: "We query the USDA Web Soil Survey database using the coordinates of your address to retrieve the mapped soil series for your parcel. From that, we extract horizon-level data — texture class, drainage class, available water capacity, and organic matter — and combine it with climate and environmental factors from regional datasets. The resulting score reflects the aggregate condition of your soil relative to what healthy, manageable residential soil looks like.",
  },
  {
    q: "Is this the same as a physical soil test?",
    a: "No. A physical test samples your actual soil and measures precise nutrient concentrations in a lab. Our score is a diagnostic derived from mapped survey data — it tells you what type of soil you have and what structural patterns to expect, not what's in any particular handful. For homeowners who haven't run a lab test and want to understand what they're working with, it's a meaningful starting point.",
  },
  {
    q: "Why does my score matter if I can just search for lawn advice?",
    a: "General lawn advice is written for average soil conditions. If your soil has a restrictive drainage layer, high clay content, or low organic matter, the most common guidance will either not work or make things worse. The score tells you which category your soil falls into so that recommendations are relevant to your conditions, not to someone else's.",
  },
  {
    q: "What does it mean if my score is in the \"Stressed\" range?",
    a: "Stressed soil typically shows one or more structural patterns that limit healthy grass growth — compaction, poor drainage, low organic matter, or high clay density. A score in this range doesn't mean your lawn is unsalvageable. It means there are likely addressable root causes that, once identified, can be corrected with targeted intervention over one or two growing seasons.",
  },
  {
    q: "What is the $9 Fix-It report and when would I need it?",
    a: "The Fix-It report is a detailed remediation plan built for users whose soil score indicates a correctable problem. It includes a sequence of specific actions — timed to your climate zone and grass type — that address the root causes shown in your score. Most homeowners who see a score below 65 find the report gives them a clear roadmap they wouldn't otherwise have.",
  },
  {
    q: "Does YardWise store my address or personal information?",
    a: "Your email is used to deliver your score report and, if you choose, occasional soil and lawn care updates relevant to your region. We do not sell contact information. Address data is used to run the soil query and is not retained in association with your email after the report is generated.",
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);

  return (
    <View style={item.wrap}>
      <Pressable onPress={() => setOpen((o) => !o)} style={item.row}>
        <Text style={item.question}>{q}</Text>
        <Text style={item.toggle}>{open ? "−" : "+"}</Text>
      </Pressable>
      {open && <Text style={item.answer}>{a}</Text>}
    </View>
  );
}

export default function FAQSection() {
  const { width } = useWindowDimensions();
  const isMobile = width < 768;

  return (
    <View style={[styles.section, isMobile && styles.sectionMobile]}>
      <View style={styles.inner}>
        <Text variant="h2" style={styles.heading}>
          Common questions
        </Text>

        {FAQS.map((f) => (
          <FAQItem key={f.q} q={f.q} a={f.a} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    width: "100%",
    paddingVertical: 80,
    paddingHorizontal: theme.spacing.xl,
    backgroundColor: theme.colors.bg,
  },
  sectionMobile: {
    paddingVertical: 56,
    paddingHorizontal: theme.spacing.lg,
  },
  inner: {
    maxWidth: 680,
    width: "100%",
    alignSelf: "center",
  },
  heading: {
    color: theme.colors.textPrimary,
    marginBottom: 40,
    textAlign: "center",
  },
});

const item = StyleSheet.create({
  wrap: {
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
    paddingVertical: 20,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 16,
  },
  question: {
    flex: 1,
    fontSize: 15,
    fontWeight: "600",
    color: theme.colors.textPrimary,
    lineHeight: 22,
  },
  toggle: {
    fontSize: 20,
    color: theme.colors.deepForest,
    lineHeight: 24,
    fontWeight: "300",
  },
  answer: {
    marginTop: 14,
    fontSize: 14,
    color: theme.colors.muted,
    lineHeight: 22,
  },
});
