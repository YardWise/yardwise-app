import type { LawnStage, QuestionStepProps } from "../types";
import OptionButton from "../ui/OptionButton";
import QuestionLayout from "../ui/QuestionLayout";

export default function LawnStageStep({
  value,
  onChange,
  onNext,
}: QuestionStepProps<LawnStage>) {
  function select(v: LawnStage) {
    onChange(v);
    onNext();
  }

  return (
    <QuestionLayout
      title="Which best describes your lawn?"
      subtitle="This helps us tailor recommendations appropriately."
    >
      <OptionButton
        icon={"🌱"}
        label="Established lawn"
        selected={value === "established"}
        onPress={() => select("established")}
      />

      <OptionButton
        icon={"🛠"}
        label="Fixing problem areas"
        selected={value === "repair"}
        onPress={() => select("repair")}
      />

      <OptionButton
        icon={"🧱"}
        label="Starting fresh or renovating"
        selected={value === "renovation"}
        onPress={() => select("renovation")}
      />

      <OptionButton
        icon={"🤷"}
        label="Not sure"
        selected={value === "unknown"}
        onPress={() => select("unknown")}
      />
    </QuestionLayout>
  );
}
