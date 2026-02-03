import type { PriorityFocus, QuestionStepProps } from "../types";
import OptionButton from "../ui/OptionButton";
import QuestionLayout from "../ui/QuestionLayout";

const OPTIONS: {
  value: PriorityFocus;
  label: string;
  icon: string;
}[] = [
  { value: "soil_health", label: "Overall soil health", icon: "🌱" },
  { value: "appearance", label: "Appearance", icon: "✨" },
  { value: "water_efficiency", label: "Water efficiency", icon: "💧" },
  { value: "plants", label: "Supporting plants or landscaping", icon: "🌿" },
  {
    value: "minimal_intervention",
    label: "Avoid unnecessary treatments",
    icon: "🚫",
  },
];

export default function PriorityFocusStep({
  value = [],
  onChange,
  onNext,
}: QuestionStepProps<PriorityFocus[]>) {
  function toggle(option: PriorityFocus) {
    const next = value.includes(option)
      ? value.filter((v) => v !== option)
      : [...value, option].slice(0, 2);

    onChange(next);
  }

  return (
    <QuestionLayout
      title="Anything you want us to pay extra attention to?"
      subtitle="Optional — choose up to two."
    >
      {OPTIONS.map(({ value: v, label, icon }) => (
        <OptionButton
          key={v}
          icon={icon}
          label={label}
          selected={value.includes(v)}
          onPress={() => toggle(v)}
        />
      ))}

      <OptionButton icon="➡️" label="Continue" onPress={onNext} />
    </QuestionLayout>
  );
}
