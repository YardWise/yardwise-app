// helpers/grassInterpretation.ts

export type GrassKey = string;

export type GrassRecommendation = {
  likely?: GrassKey[] | null;
  unlikely?: GrassKey[] | null;
  notes?: string[] | null;
  certainty?: string | null;
  source?: string | null;
};

export type SoilFactors = {
  texture?: { texture?: string | null; score?: number | null } | null;
  drainage?: { drainage?: string | null; score?: number | null } | null;
  rootDepth?: { depth_cm?: number | null; score?: number | null } | null;
  organicMatter?: {
    measured?: number | null;
    inferredLevel?: string | null;
    score?: number | null;
  } | null;
  slope?: { percent?: number | null; score?: number | null } | null;
  penalties?: {
    restrictiveLayer?: number | null;
    mottling?: number | null;
    urban?: number | null;
  } | null;
};

export type GrassInterpretation = {
  strongCandidates: GrassKey[];
  conditionalCandidates: GrassKey[];
  highRisk: GrassKey[];
  explanation: {
    shallowRoots: boolean;
    clayLike: boolean;
    drainage: string | null;
    isPro: boolean;
    hasNearbySoilProfile: boolean;
    reasonBullets: string[];
  };
};

export type GrassCareProfile = {
  grass: GrassKey;
  careSummary: string;
  mowing: {
    baseHeightInches: number;
    heatAdjustmentInches: number;
  };
  wateringNote: string;
};

export type GrassGuidance = {
  commonGrasses: GrassKey[];
  careProfiles: GrassCareProfile[];
  newTurfGuidance: string[];
  avoid: {
    grass: GrassKey;
    reason: string;
  }[];
};


function isClayLike(texture: string | null | undefined) {
  if (!texture) return true; // unknown => assume fine-textured risk (conservative)
  return texture.toLowerCase().includes("clay");
}

function isShallow(depthCm: number | null | undefined) {
  return !depthCm || depthCm <= 0;
}

export function interpretGrass(
  grass: GrassRecommendation | null | undefined,
  soilFactors: SoilFactors | null | undefined,
  isPro: boolean,
  hasNearbySoilProfile: boolean
): GrassInterpretation {
  const likely: GrassKey[] = grass?.likely ?? [];
  const unlikely: GrassKey[] = grass?.unlikely ?? [];

  const texture = soilFactors?.texture?.texture ?? null;
  const drainage = soilFactors?.drainage?.drainage ?? null;
  const rootDepth = soilFactors?.rootDepth?.depth_cm ?? null;

  const shallowRoots = isShallow(rootDepth);
  const clayLike = isClayLike(texture);

  const strongCandidates: GrassKey[] = [];
  const conditionalCandidates: GrassKey[] = [];

  // Simple v1 rules (you can expand later)
  for (const g of likely) {
    const key = String(g);

    // If we *think* rooting is limited, mark a couple grasses as "conditional"
    // (this is just an example rule to prove the interpreter is active)
    if (shallowRoots && (key === "st_augustine" || key === "zoysia")) {
      conditionalCandidates.push(key);
    } else {
      strongCandidates.push(key);
    }
  }

  const reasonBullets: string[] = [];

  // Build explanation bullets dynamically from cross-data
  if (drainage) {
    reasonBullets.push(
      `Drainage is ${drainage}, so irrigation timing matters more than volume.`
    );
  } else {
    reasonBullets.push(
      "Drainage characteristics are estimated, so recommendations stay conservative."
    );
  }

  if (shallowRoots) {
    reasonBullets.push(
      "Rooting depth appears limited, which can increase heat and drought stress."
    );
  } else {
    reasonBullets.push(
      "Rooting depth supports stronger drought resilience with deep watering."
    );
  }

  if (clayLike) {
    reasonBullets.push(
      "Fine-textured soil can compact under traffic, affecting establishment and recovery."
    );
  }

  if (!isPro && hasNearbySoilProfile) {
    reasonBullets.push(
      "Higher-resolution soil data is available nearby and can further narrow grass selection in Pro."
    );
  }

  return {
    strongCandidates,
    conditionalCandidates,
    highRisk: unlikely.map((x) => String(x)),
    explanation: {
      shallowRoots,
      clayLike,
      drainage,
      isPro,
      hasNearbySoilProfile,
      reasonBullets,
    },
  };
}

export function deriveGrassGuidance(
  interp: GrassInterpretation
): GrassGuidance {
  const { strongCandidates, conditionalCandidates, highRisk, explanation } =
    interp;

  const commonGrasses = [...strongCandidates, ...conditionalCandidates];

  const careProfiles: GrassCareProfile[] = commonGrasses.map((g) => {
    return {
      grass: g,
      careSummary:
        "This grass generally performs well when mowing height and watering depth are adjusted to soil limitations.",
      mowing: {
        baseHeightInches: explanation.shallowRoots ? 3 : 2,
        heatAdjustmentInches: 1,
      },
      wateringNote: explanation.shallowRoots
        ? "Deep, infrequent watering helps encourage stronger root development over time."
        : "Established turf can tolerate longer intervals between watering.",
    };
  });

  const newTurfGuidance = [
    "Keep soil consistently moist for the first 2–4 weeks after installation.",
    "Avoid foot traffic until turf resists gentle pulling.",
    "Delay aggressive mowing until roots are anchored.",
  ];

  const avoid = highRisk.map((g) => ({
    grass: g,
    reason:
      "This grass struggles with heat tolerance, rooting depth, or drainage patterns common in this soil.",
  }));

  return {
    commonGrasses,
    careProfiles,
    newTurfGuidance,
    avoid,
  };
}
