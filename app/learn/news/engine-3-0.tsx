import NewsPostLayout from "../../../src/components/news/NewsPostLayout";

export default function Engine30Post() {
  return (
    <NewsPostLayout
      title="Recommendation Engine 3.0 Is Live"
      date="February 20, 2026"
      summary="A faster, smarter, and more stable recommendation system for homeowners nationwide — rebuilt from the ground up."
      author="Jeffery Diaz, Founder"
      content={[
        "Today we released Recommendation Engine 3.0 across the YardWise ecosystem.",
        "Over the past week, we rebuilt core components of our agronomic engine and refined the user experience across the platform. The result is a faster, smarter, and more stable recommendation system for homeowners nationwide.",
        "This is not just a feature update. It's an architectural upgrade.",

        "A Smarter Recommendation Engine",
        "Recommendation 3.0 introduces contextual intelligence into every Pro report.",
        "Previously, reports were driven strictly by soil and environmental data. Now, the engine also incorporates user intent, including:",
        "- Lawn stage",
        "- Primary goal (health, appearance, low maintenance, drought tolerance, etc.)",
        "- Priority focus areas",
        "- Time horizon",
        "These inputs directly influence irrigation strategy, nutrient targets, mowing height, amendment pacing, and seasonal planning.",
        "Your report is no longer just an analysis of your soil.",
        "It's a decision engine that adapts to your goals.",

        "Faster Response Times",
        "We optimized our GCP-native, microservices-driven agronomic engine to reduce latency across the full recommendation pipeline.",
        "Soil matching, diagnostic processing, and strategy generation now execute significantly faster. This improves:",
        "- Report generation speed",
        "- Upgrade flow performance",
        "- Overall system responsiveness",
        "Speed matters. When systems respond instantly, trust increases.",

        "Higher-Resolution Soil Matching",
        "We improved how address-level geocoding aligns with soil datasets, increasing precision across:",
        "- Soil classification",
        "- Drainage modeling",
        "- pH interpretation",
        "- Limitation detection",
        "These refinements improve reliability at the property level and increase stability nationwide.",

        "UX and UI Improvements Across the Platform",
        "We rolled out structural interface updates across both Free and Pro reports, including:",
        "- Clearer diagnostic sections",
        "- A node-based Pro breakdown with execution logic",
        "- More structured seasonal planning",
        "- Refined navigation and hierarchy",
        "- Improved watering and nutrient strategy views",
        "The platform is now more intuitive, more focused, and more actionable.",

        "National Stability Improvements",
        "YardWise now runs with improved stability across all 50 states.",
        "Infrastructure upgrades and internal engine refactors strengthened:",
        "- Error handling",
        "- Entitlement logic",
        "- Report consistency",
        "- Cross-state soil matching reliability",
        "This release improves performance not just for individual users, but at scale.",

        "Soil Score Page Now Live",
        "Alongside Recommendation 3.0, we launched the new Soil Score experience:",
        "https://getyardwise.com/soil-score",
        "The Soil Score page introduces a simplified, address-based diagnostic entry point. It provides a fast, accessible way for homeowners to understand what's happening beneath their lawn before diving into full recommendations.",
        "This page serves as the front door to the ecosystem — built for clarity, speed, and precision.",

        "Over 1,100 Users Served",
        "Since launch, YardWise has delivered reports to over 1,100 users nationwide.",
        "Each report improves our understanding of real-world lawn conditions across climates, soil types, and regional patterns.",
        "We're building this deliberately and publicly — focusing on durability over shortcuts.",

        "What's Next",
        "Recommendation 3.0 establishes the foundation for:",
        "- Climate-aware execution modifiers",
        "- Region-specific optimization logic",
        "- Expanded agronomic modeling",
        "- Continued performance and reliability improvements",
        "YardWise is evolving from a soil diagnostic tool into a contextual lawn decision engine.",
        "This release is a meaningful step in that direction.",
      ]}
    />
  );
}
