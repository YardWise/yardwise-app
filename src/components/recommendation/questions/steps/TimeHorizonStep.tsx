import type { QuestionStepProps, TimeHorizon } from "../types";
import OptionButton from "../ui/OptionButton";
import QuestionLayout from "../ui/QuestionLayout";

export default function TimeHorizonStep({
  value,
  onChange,
  onNext,
}: QuestionStepProps<TimeHorizon>) {
  function select(v: TimeHorizon) {
    onChange(v);
    onNext();
  }

  return (
    <QuestionLayout
      title="How soon are you looking to see results?"
      subtitle="This helps us balance quick wins with long-term soil health."
    >
      <OptionButton
        icon="⚡"
        label="Immediate improvements"
        selected={value === "immediate"}
        onPress={() => select("immediate")}
      />

      <OptionButton
        icon="🌤"
        label="This season"
        selected={value === "seasonal"}
        onPress={() => select("seasonal")}
      />

      <OptionButton
        icon="🌱"
        label="Long-term health"
        selected={value === "long_term"}
        onPress={() => select("long_term")}
      />
    </QuestionLayout>
  );
}
