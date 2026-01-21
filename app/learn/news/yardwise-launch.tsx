import NewsPostLayout from "../../../src/components/news/NewsPostLayout";

export default function YardWiseLaunchPost() {
  return (
    <NewsPostLayout
      title="YardWise Is Live"
      date="January 15, 2026"
      summary="Personalized lawn insights, based on real soil data, are now available nationwide."
      author="Jeffery Diaz, Founder"
      content={[
        "Welcome to YardWise.",
        "YardWise was built to help homeowners understand what’s happening beneath their lawn and the soil itself.",
        "Instead of generic lawn advice, YardWise analyzes real soil data tied to your address and turns it into practical, location-aware recommendations.",
        "YardWise is officially live, and this first release focuses on giving homeowners a fast, reliable way to understand their soil and get guidance that actually fits their location.",
        "What’s coming next",
        "Over time, YardWise will continue to expand beyond this initial release. Planned areas of growth include:",
        "- Deeper soil analysis and confidence scoring as more data becomes available",
        "- Highly specific product recommendations matched to your soil, climate, and lawn conditions",
        "- More refined grass and plant recommendations based on regional and soil-specific factors",
        "- Seasonal guidance that adapts to local conditions and long-term soil behavior",
        "- Expanded Pro tiers for homeowners who want deeper insights and ongoing soil tracking",
        "- Early adopters will be treated with care as YardWise evolves, with an emphasis on continuity and fair access as Pro features expand",
        "- Future tools designed for larger property owners, real estate professionals, and organizations managing land at scale",
        "- YardWise is being built as a long-term resource for soil-aware lawn care and land stewardship",
        "Thanks for being here 🌱",
      ]}
    />
  );
}
