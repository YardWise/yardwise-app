// app/results.tsx
import { useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, ScrollView, View } from "react-native";

import { Card } from "../src/components/Layout/Card";
import Screen from "../src/components/Layout/Screen";
import { Text } from "../src/components/UI/Text";

import { fetchRecommendation, RecommendationResponse } from "../src/services/api";
import { theme } from "../src/theme";


export default function ResultsScreen() {
  // SAFELY READ PARAM (array or string)
  const params = useLocalSearchParams();
  const raw = Array.isArray(params.address) ? params.address[0] : params.address;

  const [data, setData] = useState<RecommendationResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);


  // -----------------------------------
  // Fetch data when address changes
  // -----------------------------------
  useEffect(() => {
    let active = true;

    async function load() {
      if (!raw) {
        setError("No address provided.");
        setLoading(false);
        return;
      }

      try {
        const res = await fetchRecommendation(raw);
        if (active) setData(res);
      } catch (err: any) {
        if (active) setError(err.message ?? "Failed to load data.");
      } finally {
        if (active) setLoading(false);
      }
    }

    load();
    return () => { active = false };
  }, [raw]);


  // -----------------------------------
  // Loading
  // -----------------------------------
  if (loading) {
    return (
      <Screen>
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          <ActivityIndicator color={theme.colors.moss} />
          <Text muted style={{ marginTop: theme.spacing.md }}>
            Analyzing soil data…
          </Text>
        </View>
      </Screen>
    );
  }


  // -----------------------------------
  // Error
  // -----------------------------------
  if (error || !data) {
    return (
      <Screen>
        <Card>
          <Text variant="h2">Error</Text>
          <Text muted>{error ?? "Unexpected error occurred."}</Text>
        </Card>
      </Screen>
    );
  }


  // -----------------------------------
  // Extract fields safely
  // -----------------------------------
  const { geocode, scores, recommendations } = data;

  const soilScore = scores?.soil ?? {};
  const grass = recommendations?.grass ?? {};
  const amendments = recommendations?.amendments ?? {};
  const watering = recommendations?.watering ?? {};



  // -----------------------------------
  // UI
  // -----------------------------------
  return (
    <Screen>
      <ScrollView contentContainerStyle={{ gap: theme.spacing.lg, paddingBottom: 40 }}>

        {/* ADDRESS */}
        <Card>
          <Text variant="h2">{geocode?.formatted}</Text>
          <Text muted>Lat: {geocode?.lat} | Lng: {geocode?.lng}</Text>
        </Card>

        {/* SOIL SCORE */}
        <Card>
          <Text variant="h3">Soil Score</Text>
          <Text muted>Score: {soilScore.score ?? "N/A"}</Text>
          <Text muted>Grade: {soilScore.grade ?? "N/A"}</Text>
        </Card>

        {/* GRASS RECOMMENDATION */}
        <Card>
          <Text variant="h3">Grass Recommendation</Text>
          <Text muted>
            Recommended:{" "}
            {grass.recommended?.length
              ? grass.recommended.join(", ")
              : "No recommendations"}
          </Text>

          <Text muted>
            Avoid:{" "}
            {grass.avoid?.length
              ? grass.avoid.join(", ")
              : "None"}
          </Text>
        </Card>

        {/* AMENDMENTS */}
        <Card>
          <Text variant="h3">Amendments</Text>

          <Text muted>
            Recommended:{" "}
            {amendments.recommended?.length
              ? amendments.recommended.join(", ")
              : "No recommendations"}
          </Text>

          <Text muted>
            Avoid:{" "}
            {amendments.avoid?.length
              ? amendments.avoid.join(", ")
              : "None"}
          </Text>
        </Card>

        {/* WATERING */}
        <Card>
          <Text variant="h3">Watering</Text>
          <Text muted>
            {watering.recommended?.[0] ??
              "No watering data available."}
          </Text>
        </Card>

      </ScrollView>
    </Screen>
  );
}
