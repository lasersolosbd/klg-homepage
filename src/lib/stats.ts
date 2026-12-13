// Sourced statistics used in page copy. Verified September 29, 2026; re-checked December 13, 2026. Re-check before reuse
// after early 2027; this area moves quickly. Full source notes live in the project doc
// "klg-nonprofit-ai-stats-2026.md".

export type Stat = {
  id: string;
  figure: string;
  claim: string;
  source: string;
  sourceShort: string;
  url: string;
  date: string;
};

export const STATS = {
  aiUse: {
    id: "ai-use",
    figure: "98%",
    claim: "of 917 nonprofit staff and executives surveyed said they use AI in some capacity.",
    source:
      'NTEN & The Bridgespan Group, "2026 State of Nonprofit AI: Adoption and Governance Report" (n=917), as reported by Nonprofit Quarterly',
    sourceShort: "NTEN & Bridgespan via NPQ, Sept 2026",
    url: "https://nonprofitquarterly.org/how-nonprofits-adopt-and-govern-ai-insights-from-a-new-report/",
    date: "September 2026",
  },
  riskPlan: {
    id: "risk-plan",
    figure: "22%",
    claim: "of nonprofit executives surveyed said they have a plan for managing and mitigating AI-related risks.",
    source: 'NTEN & The Bridgespan Group, "2026 State of Nonprofit AI: Adoption and Governance Report" (n=917)',
    sourceShort: "NTEN & Bridgespan, Sept 2026",
    url: "https://www.nten.org/publications/state-of-nonprofit-ai",
    date: "September 2026",
  },
  shadowAi: {
    id: "shadow-ai",
    figure: "53%",
    claim: "of nonprofit staff and executives surveyed said they use AI informally, outside their organization's guidance.",
    source:
      'NTEN & The Bridgespan Group, "2026 State of Nonprofit AI: Adoption and Governance Report" (n=917), as reported by Nonprofit Quarterly',
    sourceShort: "NTEN & Bridgespan via NPQ, Sept 2026",
    url: "https://nonprofitquarterly.org/how-nonprofits-adopt-and-govern-ai-insights-from-a-new-report/",
    date: "September 2026",
  },
  adoptionVsImpact: {
    id: "adoption-vs-impact",
    figure: "7%",
    claim: "of nonprofits report major improvements in their ability to achieve their mission from AI, even though 92% use AI tools.",
    source: 'Virtuous & Fundraising.AI, "The 2026 Nonprofit AI Adoption Report" (n=346)',
    sourceShort: "Virtuous & Fundraising.AI, 2026",
    url: "https://virtuous.org/resource/the-2026-nonprofit-ai-adoption-report-download/",
    date: "February 2026",
  },
  aiOverviewClicks: {
    id: "ai-overview-clicks",
    figure: "~37%",
    claim:
      "fewer clicks to any website on Google searches where an AI Overview appears (2.4% vs. 3.8% organic click-through, Feb 2026).",
    source: "Seer Interactive, AI Overview impact on Google click-through, 2026 update",
    sourceShort: "Seer Interactive, April 2026",
    url: "https://www.seerinteractive.com/insights/aio-impact-on-google-ctr-2026-update",
    date: "April 2026",
  },
  gatesRequirement: {
    id: "gates-requirement",
    figure: "Excluded",
    claim:
      'The Gates Foundation\'s 2026 Grand Challenges call on AI and charitable giving said proposals would be excluded if they "fail to demonstrate responsible AI practices, including attention to bias, privacy, transparency, and data governance."',
    source: 'Bill & Melinda Gates Foundation, Grand Challenges RFP "AI to Accelerate Charitable Giving" (closed April 28, 2026)',
    sourceShort: "Gates Foundation Grand Challenges RFP, 2026",
    url: "https://gcgh.grandchallenges.org/challenge/artificial-intelligence-ai-accelerate-charitable-giving",
    date: "2026",
  },
  randFailure: {
    id: "rand-failure",
    figure: "80%+",
    claim: "By some estimates, more than 80% of AI projects fail, twice the rate of IT projects that don't involve AI.",
    source: 'RAND Corporation, Ryseff & Narayanan, "Why AI Projects Fail"',
    sourceShort: "RAND, April 2025",
    url: "https://www.rand.org/pubs/presentations/PTA2680-1.html",
    date: "April 2025",
  },
} as const satisfies Record<string, Stat>;
