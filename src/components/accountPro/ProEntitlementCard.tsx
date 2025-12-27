import { Text, View } from "react-native";

type ProEntitlementCardProps = {
  source: "subscription" | "purchase" | null;
};

export function ProEntitlementCard({ source }: ProEntitlementCardProps) {
  return (
    <View
      style={{
        padding: 16,
        borderRadius: 12,
        backgroundColor: "#f5f7f5",
        gap: 8,
      }}
    >
      <Text style={{ fontWeight: "600" }}>
        Your Pro Benefits
      </Text>

      <Text style={{ fontSize: 14 }}>
        Unlimited Pro reports
      </Text>

      <Text style={{ fontSize: 14 }}>
        Full report history
      </Text>

      <Text style={{ fontSize: 14 }}>
        Priority processing
      </Text>

      {source === "subscription" && (
        <Text style={{ fontSize: 12, opacity: 0.6 }}>
          Subscription-based access
        </Text>
      )}
    </View>
  );
}
