import type { PrimaryGoal, QuestionStepProps } from "../types";
import OptionButton from "../ui/OptionButton";
import QuestionLayout from "../ui/QuestionLayout";

export default function PrimaryGoalStep({
  onChange,
  onNext,
}: QuestionStepProps<PrimaryGoal>) {
  function select(value: PrimaryGoal) {
    onChange(value);
    onNext();
  }

  return (
    <QuestionLayout
      title="What’s your main goal?"
      subtitle="We’ll prioritize recommendations around this."
    >
      <OptionButton
        icon="💚"
        label="Long-term lawn health"
        onPress={() => select("health")}
      />

      <OptionButton
        icon="✨"
        label="Improve appearance"
        onPress={() => select("appearance")}
      />

      <OptionButton
        icon="💧"
        label="Low maintenance / water-smart"
        onPress={() => select("low_maintenance")}
      />

      <OptionButton
        icon="🚫"
        label="Fix a specific issue"
        onPress={() => select("problem_fix")}
      />

      <OptionButton
        icon="🌿"
        label="Planting or landscaping"
        onPress={() => select("planting")}
      />
    </QuestionLayout>
  );
}
