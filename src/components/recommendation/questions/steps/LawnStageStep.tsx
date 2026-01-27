import { Pressable, View } from "react-native";
import { Text } from "../../../UI/Text";
import type { LawnStage, QuestionStepProps } from "../types";

export default function LawnStageStep({
  onChange,
  onNext,
}: QuestionStepProps<LawnStage>) {
  function select(value: LawnStage) {
    onChange(value);
    onNext();
  }

  return (
    <View>
      <Text variant="h2">Which best describes your lawn?</Text>
      <Text muted>This helps us tailor recommendations appropriately.</Text>

      <Pressable onPress={() => select("established")}>
        <Text>🌱 Established lawn</Text>
      </Pressable>

      <Pressable onPress={() => select("repair")}>
        <Text>🛠 Fixing problem areas</Text>
      </Pressable>

      <Pressable onPress={() => select("renovation")}>
        <Text>🧱 Starting fresh or renovating</Text>
      </Pressable>

      <Pressable onPress={() => select("unknown")}>
        <Text>🤷 Not sure</Text>
      </Pressable>
    </View>
  );
}
