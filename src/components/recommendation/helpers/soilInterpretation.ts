export function interpretTexture(texture: string | null) {
  if (!texture) {
    return {
      label: "fine-textured soil",
      confidence: "inferred",
      implications: [
        "may retain moisture longer",
        "can compact under traffic"
      ]
    };
  }

  const t = texture.toLowerCase();

  if (t.includes("clay")) {
    return {
      label: texture,
      confidence: "measured",
      implications: [
        "retains moisture",
        "prone to compaction"
      ]
    };
  }

  if (t.includes("sand")) {
    return {
      label: texture,
      confidence: "measured",
      implications: [
        "drains quickly",
        "requires more frequent watering"
      ]
    };
  }

  return {
    label: texture,
    confidence: "measured",
    implications: []
  };
}

export function interpretDrainage(drainage: string | null) {
  if (!drainage) {
    return {
      behavior: "unknown",
      risk: "moderate"
    };
  }

  if (drainage.includes("poor")) {
    return {
      behavior: "slow drainage",
      risk: "high"
    };
  }

  if (drainage.includes("moderately")) {
    return {
      behavior: "balanced drainage",
      risk: "moderate"
    };
  }

  return {
    behavior: "rapid drainage",
    risk: "low"
  };
}

export function interpretRootDepth(depthCm: number | null) {
  if (!depthCm || depthCm <= 0) {
    return {
      class: "limited",
      limitation: true,
      message:
        "Root development is likely constrained, increasing sensitivity to heat and drought."
    };
  }

  if (depthCm < 50) {
    return {
      class: "moderate",
      limitation: true,
      message:
        "Roots may struggle during prolonged dry periods without careful watering."
    };
  }

  return {
    class: "deep",
    limitation: false,
    message:
      "Deep rooting potential supports drought resilience when watered correctly."
  };
}

export function interpretOrganicMatter(om: {
  measured: number | null;
  inferredLevel: string | null;
}) {
  if (om.measured !== null) {
    return {
      level: om.measured,
      confidence: "measured"
    };
  }

  if (om.inferredLevel) {
    return {
      level: om.inferredLevel,
      confidence: "inferred"
    };
  }

  return {
    level: "low to moderate",
    confidence: "estimated"
  };
}

export function interpretSlope(percent: number | null) {
  if (percent === null) {
    return {
      risk: "unknown"
    };
  }

  if (percent < 1) {
    return {
      risk: "minimal runoff risk"
    };
  }

  if (percent < 5) {
    return {
      risk: "some runoff risk if overwatered"
    };
  }

  return {
    risk: "high runoff and erosion risk"
  };
}
