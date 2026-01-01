import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, View } from "react-native";
import { Text } from "../UI/Text";

export default function WhatHappensNext() {
  return (
    <View style={styles.container}>
      <Text variant="h3" style={styles.heading}>
        What happens next
      </Text>

      {/* Step 1 */}
      <View style={styles.step}>
        <Ionicons
          name="location-outline"
          size={20}
          color="#3F6B3C"
          style={styles.icon}
        />
        <View style={styles.textBlock}>
          <Text style={styles.title}>Enter your address</Text>
          <Text style={styles.description}>
            We use location-specific soil and environmental data
          </Text>
        </View>
      </View>

      {/* Step 2 */}
      <View style={styles.step}>
        <Ionicons
          name="flask-outline"
          size={20}
          color="#3F6B3C"
          style={styles.icon}
        />
        <View style={styles.textBlock}>
          <Text style={styles.title}>
            We analyze your soil & local conditions
          </Text>
          <Text style={styles.description}>
            Texture, drainage, nutrients, and constraints
          </Text>
        </View>
      </View>

      {/* Step 3 */}
      <View style={styles.step}>
        <Ionicons
          name="leaf-outline"
          size={20}
          color="#3F6B3C"
          style={styles.icon}
        />
        <View style={styles.textBlock}>
          <Text style={styles.title}>
            Receive a personalized recommendation
          </Text>
          <Text style={styles.description}>
            Clear guidance tailored to your property
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 40,
    width: "100%",
    alignSelf: "flex-start",
    position: "relative",
    zIndex: "0",
  },
  heading: {
    marginBottom: 24,
  },
  step: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 24,
  },
  icon: {
    marginTop: 6,
  },
  textBlock: {
    marginLeft: 16,
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: "500",
    color: "#111827",
  },
  description: {
    fontSize: 16,
    color: "#4B5563",
    marginTop: 2,
    lineHeight: 20,
  },
});
