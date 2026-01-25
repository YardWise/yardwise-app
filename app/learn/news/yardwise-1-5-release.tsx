import NewsPostLayout from "../../../src/components/news/NewsPostLayout";

export default function YardWiseOneFivePost() {
  return (
    <NewsPostLayout
      title="YardWise 1.5 Is Live"
      date="January 25, 2026"
      summary="Improved recommendations and the first iteration of YardWise’s product matching engine are now live."
      author="Jeffery Diaz, Founder"
      content={[
        "YardWise 1.5 is now live.",
        "This update builds directly on the initial launch and focuses on improving how recommendations are delivered.",
        "Version 1.5 adds clearer guidance, better structure, and the first iteration of YardWise’s product matching engine.",
        "While version 1.0 established the foundation, version 1.5 reflects what happens once a product is live and actively evolving.",
        "Recommendations are now more contextual and more transparent.",
        "YardWise evaluates soil, climate, and confidence signals together and is clearer about why something is suggested and when uncertainty exists.",
        "This release also introduces early product matching.",
        "Products are only shown when they align with verified soil signals and user intent.",
        "YardWise still does not sell fertilizer or push treatment programs.",
        "This update simply adds a way to surface relevant options when they genuinely make sense.",
        "Why this release matters",
        "Version 1.5 shipped shortly after launch because much of this work was already underway and did not make the initial release window.",
        "This update marks YardWise settling into its role as a living product shaped by real usage, real data, and real feedback.",
        "The goal remains the same.",
        "Help homeowners make better decisions by understanding what their soil can realistically support.",
        "What’s coming next",
        "- YardWise will continue to expand thoughtfully over time.",
        "- Future updates will focus on deeper soil analysis, stronger confidence scoring, and more refined grass and plant recommendations.",
        "- Seasonal guidance will continue to improve and adapt to local conditions and long-term soil behavior.",
        "- Pro features will expand for homeowners who want deeper insights and ongoing tracking.",
        "- Early adopters will continue to be treated with care as YardWise evolves.",
        "YardWise is being built as a long-term resource for soil-aware lawn care and land stewardship.",
        "Thanks for being here 🌱",
      ]}
    />
  );
}
