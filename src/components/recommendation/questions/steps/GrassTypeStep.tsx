import { Pressable, View } from "react-native";
import { Text } from "../../../UI/Text";
import type { QuestionStepProps } from "../types";

const COMMON = [
  "Bermuda",
  "St. Augustine",
  "Zoysia",
  "Fescue",
  "Ryegrass",
  "Bluegrass",
];

export default function GrassTypeStep({
  value,
  onChange,
  onNext,
  onBack,
}: QuestionStepProps<string>) {
  return (
    <View>
      <Text variant="h2">Do you know your grass type?</Text>
      <Text muted>If not, we can still make recommendations.</Text>

      {COMMON.map((g) => (
        <Pressable
          key={g}
          onPress={() => {
            onChange(g);
            onNext();
          }}
        >
          <Text>{g}</Text>
        </Pressable>
      ))}

      <Pressable
        onPress={() => {
          onChange("unknown");
          onNext();
        }}
      >
        <Text>Not sure</Text>
      </Pressable>

      <Pressable
        onPress={() => {
          onChange("none_yet");
          onNext();
        }}
      >
        <Text>I don’t have grass yet</Text>
      </Pressable>

      {onBack && (
        <Pressable onPress={onBack}>
          <Text>← Back</Text>
        </Pressable>
      )}
    </View>
  );
}
