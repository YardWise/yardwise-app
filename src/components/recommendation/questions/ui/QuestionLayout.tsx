import { View, useWindowDimensions } from "react-native";
import { Text } from "../../../UI/Text";

export default function QuestionLayout({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  const { width } = useWindowDimensions();
  const isDesktop = width >= 900;

  return (
    <View
      style={{
        paddingTop: 150,
        paddingBottom: 150,
        paddingHorizontal: 20,
        alignItems: "center",
      }}
    >
      <View
        style={{
          width: "100%",
          maxWidth: isDesktop ? 960 : "100%",
        }}
      >
        <Text variant="h2">{title}</Text>

        {subtitle && (
          <Text muted style={{ marginTop: 8 }}>
            {subtitle}
          </Text>
        )}

        <View
          style={{
            marginTop: 40,
            display: "flex",
            flexDirection: isDesktop ? "row" : "column",
            flexWrap: isDesktop ? "wrap" : "nowrap",
            justifyContent: "center",
            gap: 20,
          }}
        >
          {children}
        </View>
      </View>
    </View>
  );
}
