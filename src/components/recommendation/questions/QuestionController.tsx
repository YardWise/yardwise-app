import { useState } from "react";
import type { RecommendationContext } from "./types";

import GrassTypeStep from "./steps/GrassTypeStep";
import LawnStageStep from "./steps/LawnStageStep";
import PrimaryGoalStep from "./steps/PrimaryGoalStep";
import PriorityFocusStep from "./steps/PriorityFocusStep";
import TimeHorizonStep from "./steps/TimeHorizonStep";

const STEPS = [
  "lawnStage",
  "primaryGoal",
  "grassType",
  "priorities",
  "timeHorizon",
] as const;

type StepKey = (typeof STEPS)[number];

export default function QuestionController({
  initialContext,
  onComplete,
}: {
  initialContext: RecommendationContext;
  onComplete: (context: RecommendationContext) => void;
}) {
  const [stepIndex, setStepIndex] = useState(0);
  const [context, setContext] = useState<RecommendationContext>(initialContext);

  const step: StepKey = STEPS[stepIndex];

  function update<K extends keyof RecommendationContext>(
    key: K,
    value: RecommendationContext[K],
  ) {
    setContext((prev) => ({ ...prev, [key]: value }));
  }

  function next() {
    // IMPORTANT: ensure latest context is used
    if (stepIndex === STEPS.length - 1) onComplete(context);
    else setStepIndex((i) => i + 1);
  }

  function back() {
    setStepIndex((i) => Math.max(i - 1, 0));
  }

  switch (step) {
    case "lawnStage":
      return (
        <LawnStageStep
          value={context.lawnStage}
          onChange={(v) => update("lawnStage", v)}
          onNext={next}
        />
      );

    case "primaryGoal":
      return (
        <PrimaryGoalStep
          value={context.primaryGoal}
          onChange={(v) => update("primaryGoal", v)}
          onNext={next}
          onBack={back}
        />
      );

    case "grassType": // ✅ wired
      return (
        <GrassTypeStep
          value={context.grassType}
          onChange={(v) => update("grassType", v)}
          onNext={next}
          onBack={back}
        />
      );

    case "priorities":
      return (
        <PriorityFocusStep
          value={context.priorities}
          onChange={(v) => update("priorities", v)}
          onNext={next}
          onBack={back}
        />
      );

    case "timeHorizon":
      return (
        <TimeHorizonStep
          value={context.timeHorizon}
          onChange={(v) => update("timeHorizon", v)}
          onNext={next}
          onBack={back}
        />
      );
  }
}
