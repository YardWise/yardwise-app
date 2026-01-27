export type LawnStage = "established" | "repair" | "renovation" | "unknown";

export type PrimaryGoal =
  | "health"
  | "appearance"
  | "low_maintenance"
  | "problem_fix"
  | "planting";

export type PriorityFocus =
  | "soil_health"
  | "appearance"
  | "water_efficiency"
  | "plants"
  | "minimal_intervention";

export type TimeHorizon = "immediate" | "seasonal" | "long_term";

export type RecommendationContext = {
  address: string;

  lawnStage?: LawnStage;
  primaryGoal?: PrimaryGoal;
  grassType?: string;
  priorities?: PriorityFocus[];
  timeHorizon?: TimeHorizon;
};

export type QuestionStepProps<T> = {
  value?: T;
  onChange: (value: T) => void;
  onNext: () => void;
  onBack?: () => void;
};
