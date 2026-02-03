import type { QuestionStepProps } from "../types";
import OptionButton from "../ui/OptionButton";
import QuestionLayout from "../ui/QuestionLayout";

const COMMON = [
  { value: "Bermuda", icon: "🌱" },
  { value: "St. Augustine", icon: "🌿" },
  { value: "Zoysia", icon: "🌾" },
  { value: "Fescue", icon: "🍃" },
  { value: "Ryegrass", icon: "🌲" },
  { value: "Bluegrass", icon: "💧" },
];

export default function GrassTypeStep({
  onChange,
  onNext,
  onBack,
}: QuestionStepProps<string>) {
  function select(value: string) {
    onChange(value);
    onNext();
  }

  return (
    <QuestionLayout
      title="Do you know your grass type?"
      subtitle="If not, we can still make accurate recommendations."
    >
      {COMMON.map(({ value, icon }) => (
        <OptionButton
          key={value}
          icon={icon}
          label={value}
          onPress={() => select(value)}
        />
      ))}

      <OptionButton
        icon="🤷"
        label="Not sure"
        onPress={() => select("unknown")}
      />

      <OptionButton
        icon="🚫"
        label="I don’t have grass yet"
        onPress={() => select("none_yet")}
      />
    </QuestionLayout>
  );
}
