import { Card } from "../src/components/Layout/Card";
import Screen from "../src/components/Layout/Screen";
import { Text } from "../src/components/UI/Text";

export default function SettingsScreen() {
  return (
    <Screen>
      <Card>
        <Text variant="h2">Settings</Text>
        <Text muted>Preferences and account options coming soon.</Text>
      </Card>
    </Screen>
  );
}
