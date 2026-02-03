import { useState } from "react";

import type {
  LawnStage,
  PrimaryGoal,
  PriorityFocus,
  RecommendationContext,
  TimeHorizon,
} from "./types";

import GrassTypeStep from "./steps/GrassTypeStep";
import LawnStageStep from "./steps/LawnStageStep";
import PrimaryGoalStep from "./steps/PrimaryGoalStep";
import PriorityFocusStep from "./steps/PriorityFocusStep";
import TimeHorizonStep from "./steps/TimeHorizonStep";

type StepKey =
  | "lawnStage"
  | "grassType"
  | "primaryGoal"
  | "priorityFocus"
  | "timeHorizon";

const STEP_ORDER: StepKey[] = [
  "lawnStage",
  "grassType",
  "primaryGoal",
  "priorityFocus",
  "timeHorizon",
];

export default function QuestionController({
  address,
  onComplete,
}: {
  address: string;
  onComplete: (ctx: RecommendationContext) => void;
}) {
  const [stepIndex, setStepIndex] = useState(0);

  const [context, setContext] = useState<RecommendationContext>({
    address,
    lawnStage: "unknown",
    grassType: undefined,
    primaryGoal: "health",
    priorities: [],
    timeHorizon: "seasonal",
  });

  const stepKey = STEP_ORDER[stepIndex];

  function next() {
    if (stepIndex < STEP_ORDER.length - 1) {
      setStepIndex((i) => i + 1);
    } else {
      console.log("✅ Recommendation context ready:", context);
      onComplete(context);
    }
  }

  function update<K extends keyof RecommendationContext>(
    key: K,
    value: RecommendationContext[K],
  ) {
    setContext((prev) => ({ ...prev, [key]: value }));
  }

  switch (stepKey) {
    case "lawnStage":
      return (
        <LawnStageStep
          value={context.lawnStage}
          onChange={(v: LawnStage) => update("lawnStage", v)}
          onNext={next}
        />
      );

    case "grassType":
      return (
        <GrassTypeStep
          value={context.grassType}
          onChange={(v: string | undefined) => update("grassType", v)}
          onNext={next}
        />
      );

    case "primaryGoal":
      return (
        <PrimaryGoalStep
          value={context.primaryGoal}
          onChange={(v: PrimaryGoal) => update("primaryGoal", v)}
          onNext={next}
        />
      );

    case "priorityFocus":
      return (
        <PriorityFocusStep
          value={context.priorities}
          onChange={(v: PriorityFocus[]) => update("priorities", v)}
          onNext={next}
        />
      );

    case "timeHorizon":
      return (
        <TimeHorizonStep
          value={context.timeHorizon}
          onChange={(v: TimeHorizon) => update("timeHorizon", v)}
          onNext={next}
        />
      );

    default:
      return null;
  }
}
