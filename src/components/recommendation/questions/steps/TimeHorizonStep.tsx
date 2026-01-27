import type { QuestionStepProps, TimeHorizon } from "../types";
import OptionButton from "../ui/OptionButton";
import QuestionLayout from "../ui/QuestionLayout";

export default function TimeHorizonStep({
  onChange,
  onNext,
}: QuestionStepProps<TimeHorizon>) {
  function select(value: TimeHorizon) {
    onChange(value);
    onNext();
  }

  return (
    <QuestionLayout
      title="When do you want to see improvement?"
      subtitle="This helps balance speed vs long-term soil health."
    >
      <OptionButton
        icon="⚡"
        label="As soon as possible"
        onPress={() => select("immediate")}
      />

      <OptionButton
        icon="📅"
        label="Over this season"
        onPress={() => select("seasonal")}
      />

      <OptionButton
        icon="🌳"
        label="Long-term improvement"
        onPress={() => select("long_term")}
      />
    </QuestionLayout>
  );
}
