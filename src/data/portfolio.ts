export interface PhotoItem {
  id: string;
  src: string;
  width: number;
  height: number;
  fig: string;
  location: string;
  alt: string;
}

export interface ExperienceSlide {
  id: string;
  kicker: string;
  role: string;
  org: string;
  period: string;
  location: string;
  summary: string;
  tags: string[];
  timeline?: { period: string; institution: string; detail: string }[];
}

export type SlideVisual =
  | {
      type: "screenshot";
      src: string;
      width: number;
      height: number;
      alt: string;
      caption: string;
    }
  | {
      type: "gallery";
      views: {
        id: string;
        label: string;
        caption: string;
        src: string;
        width: number;
        height: number;
        alt: string;
      }[];
    }
  | {
      type: "metrics";
      items: { label: string; value: string; note?: string }[];
    }
  | {
      type: "bars";
      caption: string;
      items: { label: string; valueLabel: string; percent: number; accent?: boolean }[];
    }
  | {
      type: "pipeline";
      caption: string;
      nodes: {
        step: string;
        owner: "Python / Code" | "Model / LLM" | "Validation";
        detail: string;
      }[];
    }
  | {
      type: "comparison";
      leftTitle: string;
      leftSubtitle: string;
      leftItems: string[];
      rightTitle: string;
      rightSubtitle: string;
      rightItems: string[];
    }
  | {
      type: "threshold";
      caption: string;
      points: {
        label: string;
        threshold: string;
        recall: string;
        precision: string;
        action: string;
      }[];
    }
  | {
      type: "analytics_slide";
      tabs: (
        | {
            id: string;
            label: string;
            kind: "metrics";
            stats: { label: string; value: string; note?: string; accent?: boolean }[];
            note?: string;
          }
        | {
            id: string;
            label: string;
            kind: "bars";
            caption: string;
            rows: {
              name: string;
              primary: string;
              secondary?: string;
              percent?: number;
              accent?: boolean;
            }[];
            note?: string;
          }
        | {
            id: string;
            label: string;
            kind: "screenshot";
            src: string;
            width: number;
            height: number;
            alt: string;
            caption: string;
          }
      )[];
    };

export interface ProjectSlide {
  id: string;
  label: string;
  title: string;
  description: string;
  visual: SlideVisual;
}

export type CategoryId = "applied-ml" | "agents-search" | "healthcare-stats";

export interface CategoryItem {
  id: CategoryId;
  index: string;
  title: string;
  subtitle: string;
}

export interface ProjectTheme {
  bg: string;
  surface: string;
  border: string;
  text: string;
  muted: string;
  accent: string;
  tagBg: string;
  isDark: boolean;
}

export interface ProjectStar {
  situation: string | string[];
  task: string | string[];
  action: string | string[];
  result: string | string[];
}

export interface DataScienceTable {
  id: string;
  tabLabel: string;
  title: string;
  takeaway: string;
  columns: string[];
  rows: string[][];
}

export interface DataScienceReport {
  headline: string;
  datasetFacts: { label: string; value: string; note?: string }[];
  findings: string[];
  tables: DataScienceTable[];
}

export interface ProjectItem {
  slug: string;
  categoryId: CategoryId;
  index: string;
  title: string;
  shortTitle: string;
  kicker: string;
  period: string;
  summary: string;
  story: string;
  star?: ProjectStar;
  dataScience?: DataScienceReport;
  tags: string[];
  githubUrl: string;
  liveUrl?: string;
  featuredOnHome: boolean;
  photoIndex: number;
  theme: ProjectTheme;
  slides: ProjectSlide[];
}

export const PROFILE = {
  name: "Prashant Srivastava",
  shortName: "Prashant",
  domain: "Data Science & AI",
  educationLine: "NMIMS Mumbai | Lucknow University | Montfort",
  location: "Mumbai | Lucknow, India",
  email: "prashant04vasu12b@gmail.com",
  githubUrl: "https://github.com/Prashant04092003",
  linkedinUrl: "https://www.linkedin.com/in/prashant-srivastava-440540282/",
} as const;

export const PHOTOS: PhotoItem[] = [
  {
    id: "rajabai-tower",
    src: "/photos/mumbai-rajabai-tower.jpg",
    width: 767,
    height: 1024,
    fig: "FIG. 01",
    location: "Rajabai Tower, Mumbai",
    alt: "Rajabai Clock Tower rising behind trees at golden dusk in South Mumbai",
  },
  {
    id: "park-guitar",
    src: "/photos/mumbai-park-guitar.jpg",
    width: 767,
    height: 1024,
    fig: "FIG. 02",
    location: "Mumbai",
    alt: "Bright afternoon sky over green lawns, residential towers, and a guitar bench in Mumbai",
  },
  {
    id: "kalmandhavi",
    src: "/photos/kalmandhavi-waterfall.jpg",
    width: 767,
    height: 1024,
    fig: "FIG. 03",
    location: "Kalmandhavi Waterfall",
    alt: "Clear blue river pool winding between dry rocky hillsides at Kalmandhavi Waterfall",
  },
  {
    id: "lonavala-valley",
    src: "/photos/lonavala-monsoon-valley.jpg",
    width: 1024,
    height: 768,
    fig: "FIG. 04",
    location: "Lonavala",
    alt: "Misty monsoon valley with layered green hills under low rain clouds in Lonavala",
  },
  {
    id: "coastal-dusk",
    src: "/photos/mumbai-coastal-dusk.jpg",
    width: 767,
    height: 1024,
    fig: "FIG. 05",
    location: "Mumbai",
    alt: "Pastel lavender dusk over waves, coastal rocks, and sea-link cranes in Mumbai",
  },
  {
    id: "twilight-lamp",
    src: "/photos/mumbai-twilight-lamp.jpg",
    width: 767,
    height: 1024,
    fig: "FIG. 06",
    location: "Mumbai",
    alt: "Deep magenta and indigo twilight sky behind dark tree silhouettes and a warm streetlamp",
  },
  {
    id: "marine-drive",
    src: "/photos/mumbai-marine-drive.jpg",
    width: 767,
    height: 1024,
    fig: "FIG. 07",
    location: "Marine Drive, Mumbai",
    alt: "Tetrapods and Arabian Sea waves facing the Mumbai skyline at sunset",
  },
];

export const EXPERIENCE_SLIDES: ExperienceSlide[] = [
  {
    id: "drona-pay",
    kicker: "01 / PAYMENT RISK",
    role: "Business Analyst Intern",
    org: "Drona Pay",
    period: "Oct 2026 – Present",
    location: "Mumbai, India",
    summary:
      "I work in payment risk—building transaction monitoring features, writing FRM and AML rules across payment channels, and evaluating mule-detection models.",
    tags: ["Payment Risk", "Python", "SQL", "PostgreSQL"],
  },
  {
    id: "hypercloud",
    kicker: "02 / SOCIAL MEDIA ANALYTICS",
    role: "Business Analyst Intern",
    org: "HyperCloud Digital Solutions",
    period: "Jan 2026 – Jul 2026",
    location: "Mumbai, India",
    summary:
      "Worked on social media analytics across LinkedIn, Instagram, YouTube, and client websites—tracking performance trends and building Power BI dashboards.",
    tags: ["Social Media Analytics", "SQL", "Power BI"],
  },
  {
    id: "rudra",
    kicker: "03 / AI & AUTOMATION",
    role: "AI & Automation Intern",
    org: "R.U.D.R.A Cybersecurity",
    period: "May 2025 – Jul 2025",
    location: "Mumbai, India",
    summary:
      "Built no-code automation workflows and AI agents—including an internal RAG chatbot, a LangGraph support agent with MCP, and automated client reporting.",
    tags: ["AI Agents", "Workflow Automation", "Python"],
  },
  {
    id: "education",
    kicker: "04 / EDUCATION",
    role: "Academic Background",
    org: "Education",
    period: "2021 – 2026",
    location: "Mumbai & Lucknow, India",
    summary: "",
    tags: [],
    timeline: [
      {
        period: "2024 – 2026",
        institution: "NMIMS, Mumbai",
        detail: "M.Sc. in Statistics & Data Science",
      },
      {
        period: "2021 – 2024",
        institution: "Lucknow University",
        detail: "B.Sc. in Statistics & Mathematics",
      },
      {
        period: "Schooling",
        institution: "Montfort",
        detail: "Lucknow",
      },
    ],
  },
];

export const PROJECT_CATEGORIES: CategoryItem[] = [
  {
    id: "applied-ml",
    index: "01",
    title: "Applied ML & Large-Scale Data",
    subtitle: "Fraud classification, spatial demand forecasting, and route optimization.",
  },
  {
    id: "agents-search",
    index: "02",
    title: "AI Agents, Search & Retrieval",
    subtitle: "Conversational retrieval, deterministic verification, and hybrid search.",
  },
  {
    id: "healthcare-stats",
    index: "03",
    title: "Healthcare & Statistical Modeling",
    subtitle: "Real-world evidence, readmission risk, and differential equation models.",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "credit360",
    categoryId: "applied-ml",
    index: "01",
    title: "Credit 360: Retail Banking and Analytics",
    shortTitle: "Credit 360",
    kicker: "DATA SCIENCE · RETAIL BANKING",
    period: "Dec 2024 – Apr 2025",
    summary:
      "Turning 30 years of payment history (24.38M swipes across 2,000 customers) into one clear story of how people spend, where fraud hides, and which cards truly fit.",
    story:
      "Every card swipe leaves a clue—where people shop, when spending breaks routine, and what rewards they miss. Across 24.38M transactions from 2,000 customers over 30 years, I connected fraud detection, customer segmentation, and 354 real market cards into one analytical story.",
    star: {
      situation: [
        "Analyzed 30 years of payment logs covering 24.38M swipes and $1.06B spent across 2,000 customers (1–9 cards each).",
        "Fraud made up just 0.12% of swipes—easy to miss without wrongly blocking everyday buyers.",
        "Customer card offers rarely reflected real long-term spending habits.",
      ],
      task: [
        "Uncover behavioral clues separating genuine fraud from normal spending.",
        "Group 2,000 cardholders into clear lifestyle segments across all 6,146 portfolio cards.",
        "Match each customer's active cards against 354 real commercial market options.",
      ],
      action: [
        "Sorted transactions chronologically so models trained only on past swipes and evaluated on unseen future activity.",
        "Engineered behavioral signals around unusual amounts, repeat swipes, and brand-new merchant visits.",
        "Summarized spending mixes into 6 customer personas and scored similarity against 354 commercial cards.",
      ],
      result: [
        "Found Shopping (39.6%) and Travel (16.6%) drive over half of all fraud, with first-time merchants carrying 31x higher risk.",
        "Calibrated fraud alerting caught up to 90.0% of fraud while cleanly clustering all 6,146 customer cards.",
        "Reached 84.0% average top-1 match score across 69.8% of the commercial card catalogue (58.7% NDCG@10).",
      ],
    },
    dataScience: {
      headline: "Detailed Analytics, Personas & Model Benchmarks",
      datasetFacts: [
        { label: "Customers", value: "2,000", note: "1991–2020 · Avg age 45.4" },
        { label: "Total Cards", value: "6,146", note: "1–9 per customer · 3.1 avg" },
        { label: "Transactions", value: "24.38M", note: "$1.06B spend · $43.63 avg" },
        { label: "Confirmed Fraud", value: "0.12%", note: "29,757 cases · $3.23M loss" },
      ],
      findings: [
        "Card mix across 6,146 cards: 57.1% Debit (3,511), 33.5% Credit (2,057), and 9.4% Prepaid Debit (578); brands led by Mastercard (52.2%) and Visa (37.8%).",
        "Online purchases drive 61.7% of all fraud (18,349 cases, 0.68% channel rate) vs. 22.1% Swipe and 16.3% Chip. Shopping (39.6%) and Travel (16.6%) are the top fraud categories.",
        "When a customer buys from an unseen merchant for the first time, the fraud rate rises 31x—from 0.07% at familiar merchants to 2.26% at new merchants.",
        "Card similarity matched 6,139 active customer cards against 354 commercial cards (84.0% average top-1 score, 69.8% catalog coverage), while NCF reached 58.7% NDCG@10.",
      ],
      tables: [
        {
          id: "segments",
          tabLabel: "6 Customer Segments",
          title: "Customer Personas Across 2,000 Accounts & 6,146 Total Cards",
          takeaway:
            "Clustering tested across k = 3 to 8 (17.6% peak Silhouette at k = 4, 17.3% at k = 6); finalized into 6 spending personas.",
          columns: ["Segment Name", "Customers", "Share", "Total Cards", "Avg Spend"],
          rows: [
            ["Affluent Multi-Category & Travel", "562", "28.1%", "1,856 cards", "$538.9k"],
            ["Digital & Lifestyle Natives", "452", "22.6%", "1,503 cards", "$361.1k"],
            ["Dining & Entertainment Enthusiasts", "343", "17.1%", "1,090 cards", "$777.1k"],
            ["Retail & Household Essentials", "300", "15.0%", "965 cards", "$790.1k"],
            ["Budget-Conscious Conservative", "228", "11.4%", "393 cards", "$14.8k"],
            ["Fuel & Daily Commute Power Users", "115", "5.8%", "339 cards", "$792.1k"],
          ],
        },
        {
          id: "fraud-models",
          tabLabel: "Fraud Models & Actions",
          title: "Fraud Detection Models (80/20 Chronological Split · Future Validation)",
          takeaway:
            "Trained on the first 19.51M swipes and tested on 4.88M future swipes (0.10% base rate). XGBoost led PR-AUC (1.84%, ~18x baseline); LightGBM calibrated 4 operational risk tiers.",
          columns: ["Model / Setting", "Score / Metric", "Result", "Fraud Caught", "Operational Use"],
          rows: [
            ["Logistic Regression (Baseline)", "PR-AUC (Future Split)", "1.08%", "86.9% Recall (@ 0.2)", "Too many false alarms (3.69M)"],
            ["LightGBM (Production Scorer)", "PR-AUC (Future Split)", "1.67%", "90.0% / 80.3% / 70.2%", "SHAP explanations + 4 action bands"],
            ["XGBoost (Best PR-AUC)", "PR-AUC (Future Split)", "1.84%", "33.4% in top 1% alerts", "Highest precision-recall ranking"],
            ["New Merchant Signal", "Raw Fraud Rate Jump", "2.26% vs 0.07%", "31x risk spike", "Top SHAP & coefficient driver"],
          ],
        },
        {
          id: "fraud-categories",
          tabLabel: "Top Fraud Categories",
          title: "Fraud Concentration by Spending Category & Channel (All 24.38M Txns)",
          takeaway:
            "Shopping alone drives nearly 40% of all fraud cases, while Travel carries the highest category fraud rate (0.92%).",
          columns: ["Category / Channel", "Fraud Cases", "% of All Fraud", "Category Fraud Rate", "Fraud Volume"],
          rows: [
            ["Shopping (Top Category)", "11,777", "39.6%", "0.36%", "$1.18M"],
            ["Travel (Highest Risk Rate)", "4,953", "16.6%", "0.92%", "$883k"],
            ["Entertainment", "2,455", "8.3%", "0.42%", "$204k"],
            ["Home & Lifestyle", "1,819", "6.1%", "0.27%", "$250k"],
            ["Online Channel", "18,349", "61.7%", "0.68%", "Top risk channel"],
            ["Swipe + Chip Channels", "11,408", "38.3%", "0.05%", "Physical terminals"],
          ],
        },
        {
          id: "recommender",
          tabLabel: "Card Similarity & NCF",
          title: "Commercial Card Matching (354 Market Cards) & NCF Ranking",
          takeaway:
            "Matched all 6,139 active customer cards against 354 real market cards (247 cards recommended, 69.8% coverage), plus NCF ranking across 1,801 users.",
          columns: ["Metric / Top Card", "Approach", "Score / Share", "Coverage", "Notes"],
          rows: [
            ["Top-1 Hybrid Similarity", "Spend + Compatibility", "84.0% avg", "6,139 cards", "86.8% spend fit · 78.5% compatibility"],
            ["AAdvantage MileUp Card", "Commercial Match #1", "14.1% share", "863 top-1 picks", "Mastercard · everyday spend match"],
            ["U.S. Bank Business Shield", "Commercial Match #2", "13.0% share", "800 top-1 picks", "Visa · business & category rewards"],
            ["Mastercard Titanium Card", "Commercial Match #3", "12.2% share", "747 top-1 picks", "Mastercard · multi-category fit"],
            ["NCF Neural Ranker (10 Epochs)", "PyTorch BPR Ranking", "58.7% NDCG@10", "37.2% NDCG@5", "11,517 persona card picks (90.1% users)"],
          ],
        },
      ],
    },
    tags: ["Python", "Machine Learning", "Clustering", "Recommendation Systems"],
    githubUrl: "https://github.com/Prashant04092003/Credit-Card-Based-Product-Recomendation",
    liveUrl: "https://credit-card-based-appuct-recomendation-epvwom9qnkuwhgmdr84dnz.streamlit.app/",
    featuredOnHome: true,
    photoIndex: 3, // Lonavala monsoon valley
    theme: {
      bg: "#585030",
      surface: "#4B4428",
      border: "rgba(244, 241, 234, 0.24)",
      text: "#F4F1EA",
      muted: "#D4CEBD",
      accent: "#E8FF5A",
      tagBg: "rgba(244, 241, 234, 0.08)",
      isDark: true,
    },
    slides: [
      {
        id: "dataset-population",
        label: "01 / Dataset Description",
        title: "Population: 2,000 Customers Over 30 Years",
        description:
          "2,000 customers holding 1 to 9 cards each (6,146 cards total), tracked across 24.38M transactions and $1.06B in total spend from 1991 to 2020.",
        visual: {
          type: "analytics_slide",
          tabs: [
            {
              id: "population",
              label: "Population",
              kind: "metrics",
              stats: [
                { label: "Total Customers", value: "2,000", note: "Avg age 45.4 · FICO 710" },
                { label: "Time Frame", value: "1991–2020", note: "30 years of transactions" },
                { label: "Cards / Customer", value: "3.1 Avg", note: "1–9 range · 6,146 total", accent: true },
                { label: "Total Transactions", value: "24.38M", note: "$1.06B spend · $43.63 avg" },
              ],
              note: "Card mix: 57.1% Debit (3,511) · 33.5% Credit (2,057) · 9.4% Prepaid (578)",
            },
            {
              id: "spend-mix",
              label: "Spend Share (%)",
              kind: "bars",
              caption: "Share of $1.06B total spend by category",
              rows: [
                { name: "Transportation", primary: "17.9%", secondary: "$191.0M", percent: 90, accent: true },
                { name: "Shopping", primary: "16.2%", secondary: "$172.6M", percent: 81 },
                { name: "Financial Services", primary: "11.7%", secondary: "$124.2M", percent: 59 },
                { name: "Essential Living", primary: "9.8%", secondary: "$104.4M", percent: 49 },
                { name: "Healthcare", primary: "9.4%", secondary: "$100.2M", percent: 47 },
                { name: "Dining", primary: "7.8%", secondary: "$83.1M", percent: 39 },
              ],
            },
            {
              id: "ui-overview",
              label: "UI: Overview",
              kind: "screenshot",
              src: "/projects/credit360-pro-1-overview.jpg",
              width: 1024,
              height: 580,
              alt: "Credit360 Pro portfolio overview showing 2,000 accounts, 24.38M transactions, and spend categories",
              caption: "Portfolio dashboard summarizing 24.38M transactions across 2,000 customers.",
            },
            {
              id: "ui-customer",
              label: "UI: Customer",
              kind: "screenshot",
              src: "/projects/credit360-pro-2-customer.jpg",
              width: 1024,
              height: 585,
              alt: "Credit360 Pro individual customer profile showing income, credit score, and wallet cards",
              caption: "Individual customer profile view with credit score, income, debt, and cards owned.",
            },
          ],
        },
      },
      {
        id: "fraud-detection",
        label: "02 / Fraud Detection",
        title: "Catching Rare Fraud & Top Fraud Categories",
        description:
          "Only 0.12% of transactions (29,757 cases, $3.23M loss) are fraudulent. Tested XGBoost, LightGBM, and Logistic Regression on unseen future swipes.",
        visual: {
          type: "analytics_slide",
          tabs: [
            {
              id: "fraud-models",
              label: "Model Results (%)",
              kind: "metrics",
              stats: [
                { label: "Fraud Share", value: "0.12%", note: "29,757 cases · $3.23M loss" },
                { label: "Best Model (PR-AUC)", value: "1.84%", note: "XGBoost · ~18x baseline", accent: true },
                { label: "LightGBM Catch Rate", value: "90.0%", note: "Recall target · 1.67% PR-AUC" },
                { label: "New Merchant Risk", value: "31x", note: "0.07% familiar → 2.26% new" },
              ],
              note: "Evaluated on future 20% holdout (4.88M transactions) with no data leakage.",
            },
            {
              id: "fraud-cats",
              label: "Top Categories (%)",
              kind: "bars",
              caption: "Share of all 29,757 fraud cases by category & channel",
              rows: [
                { name: "Shopping (Top Category)", primary: "39.6% of fraud", secondary: "11,777 cases", percent: 95, accent: true },
                { name: "Travel (0.92% category rate)", primary: "16.6% of fraud", secondary: "4,953 cases", percent: 55 },
                { name: "Entertainment", primary: "8.3% of fraud", secondary: "2,455 cases", percent: 30 },
                { name: "Home & Lifestyle", primary: "6.1% of fraud", secondary: "1,819 cases", percent: 24 },
                { name: "Online Channel (Highest Risk)", primary: "61.7% of fraud", secondary: "18,349 cases · 0.68% rate", percent: 88, accent: true },
              ],
            },
            {
              id: "ui-fraud",
              label: "UI: Fraud Risk",
              kind: "screenshot",
              src: "/projects/credit360-pro-6-risk.jpg",
              width: 1024,
              height: 580,
              alt: "Credit360 Pro fraud and risk screen showing 29,757 fraud cases and monthly risk trends",
              caption: "Fraud and risk view tracking 29,757 fraud cases and risk tiers over time.",
            },
          ],
        },
      },
      {
        id: "segmentation",
        label: "03 / Segmentation",
        title: "Six Customer Segments & Cards Per Group",
        description:
          "Grouped all 2,000 customers by spending behavior and credit limits into 6 clear segments (17.6% peak Silhouette score; 17.3% at k = 6).",
        visual: {
          type: "analytics_slide",
          tabs: [
            {
              id: "segments-list",
              label: "6 Segments & Cards",
              kind: "bars",
              caption: "Customer count (%) and total cards held in each segment (6,146 total)",
              rows: [
                { name: "Affluent Multi-Category & Travel", primary: "562 users (28.1%)", secondary: "1,856 cards", percent: 100, accent: true },
                { name: "Digital & Lifestyle Natives", primary: "452 users (22.6%)", secondary: "1,503 cards", percent: 80 },
                { name: "Dining & Entertainment Enthusiasts", primary: "343 users (17.1%)", secondary: "1,090 cards", percent: 61 },
                { name: "Retail & Household Essentials", primary: "300 users (15.0%)", secondary: "965 cards", percent: 53 },
                { name: "Budget-Conscious Conservative", primary: "228 users (11.4%)", secondary: "393 cards", percent: 40 },
                { name: "Fuel & Daily Commute Power Users", primary: "115 users (5.8%)", secondary: "339 cards", percent: 22 },
              ],
              note: "6 segments · Peak Silhouette 17.6% (17.3% at 6-group split).",
            },
            {
              id: "segments-summary",
              label: "Model Metric (%)",
              kind: "metrics",
              stats: [
                { label: "Total Segments", value: "6", note: "All 2,000 customers" },
                { label: "Total Cards", value: "6,146", note: "Mapped to segments" },
                { label: "Silhouette Score", value: "17.6%", note: "17.3% at k = 6 split", accent: true },
              ],
            },
            {
              id: "ui-personas",
              label: "UI: Personas",
              kind: "screenshot",
              src: "/projects/credit360-pro-4-personas.jpg",
              width: 1024,
              height: 583,
              alt: "Credit360 Pro customer personas chart dividing 2,000 customers into 6 spending groups",
              caption: "Customer personas module comparing all 6 spending segments across 2,000 accounts.",
            },
          ],
        },
      },
      {
        id: "recommendation-similarity",
        label: "04 / Recommendation & Similarity",
        title: "Card Similarity & Most Recommended Cards",
        description:
          "Matched 6,139 active customer cards against 354 commercial cards (84.0% average similarity) alongside a neural ranker covering 90.1% of users.",
        visual: {
          type: "analytics_slide",
          tabs: [
            {
              id: "reco-metrics",
              label: "Similarity & Metrics (%)",
              kind: "metrics",
              stats: [
                { label: "Card Similarity", value: "84.0%", note: "Avg Top-1 Hybrid match", accent: true },
                { label: "Spend Habit Fit", value: "86.8%", note: "78.5% tier compatibility" },
                { label: "Catalog Covered", value: "69.8%", note: "247 of 354 market cards" },
                { label: "Best Ranker (NCF)", value: "58.7%", note: "NDCG@10 · 37.2% NDCG@5" },
              ],
              note: "Matched 6,139 active customer cards + generated 11,517 persona card picks (90.1% users).",
            },
            {
              id: "top-cards",
              label: "Most Recommended",
              kind: "bars",
              caption: "Most recommended cards across commercial matching & persona ranking",
              rows: [
                { name: "American Airlines AAdvantage® MileUp℠", primary: "14.1% share", secondary: "863 top-1 matches", percent: 92, accent: true },
                { name: "U.S. Bank Business Shield™ Visa®", primary: "13.0% share", secondary: "800 top-1 matches", percent: 85 },
                { name: "Mastercard® Titanium Card®", primary: "12.2% share", secondary: "747 top-1 matches", percent: 80 },
                { name: "RBC Cash Back Mastercard", primary: "11.2% share", secondary: "686 top-1 matches", percent: 73 },
                { name: "Visa Lifestyle Plus (Persona #1)", primary: "37.6% share", secondary: "677 users (NCF)", percent: 96, accent: true },
              ],
            },
            {
              id: "ui-upgrades",
              label: "UI: Upgrades",
              kind: "screenshot",
              src: "/projects/credit360-pro-2c-upgrades.jpg",
              width: 1024,
              height: 582,
              alt: "Credit360 Pro recommended card upgrades ranked by net annual reward value",
              caption: "Personalized card recommendations ranked by annual rewards net of fees.",
            },
            {
              id: "ui-compare",
              label: "UI: Comparison",
              kind: "screenshot",
              src: "/projects/credit360-pro-5-comparison.jpg",
              width: 1024,
              height: 580,
              alt: "Credit360 Pro commercial card directory and side-by-side comparison",
              caption: "Commercial card catalog comparing 354 real market cards side by side.",
            },
          ],
        },
      },
    ],
  },
  {
    slug: "urban-mobility",
    categoryId: "applied-ml",
    index: "02",
    title: "Urban Mobility Intelligence System",
    shortTitle: "Urban Mobility",
    kicker: "DATA SCIENCE · URBAN MOBILITY",
    period: "Jan 2026 – Apr 2026",
    summary:
      "Connecting 33.6M NYC taxi rides to show how just 22% of city zones generate 92.2% of demand, while forecasting hourly surges, trip times, and street routes.",
    story:
      "Every taxi ride across New York leaves clues about where demand concentrates, when traffic stalls, and how real street routes behave. Across 33.6M cleaned Q1 2016 trips (and 47.25M demand records), I mapped NYC into 5 behavioral demand zones, predicted hourly surges and trip times with confidence scores, and checked GPS routes against real Manhattan streets.",
    star: {
      situation: [
        "Processed 34.5M Q1 2016 New York taxi rides (alongside 47.25M demand records back to Jan 2015).",
        "86.2% of hourly grid cells recorded zero pickups while rush hours and storms caused wide swings in trip duration.",
      ],
      task: [
        "Pinpoint where NYC taxi demand actually concentrates across the city's 948 grid cells.",
        "Forecast hourly pickups without empty neighborhoods skewing the numbers.",
        "Estimate travel times with clear reliability scores and test GPS accuracy against real street paths.",
      ],
      action: [
        "Mapped NYC's 24-hour speed cycle (22 mph pre-dawn to 8 mph rush hour) and tracked recovery after the Jan 23 blizzard.",
        "Clustered 948 spatial grids into 5 demand zones and split forecasting separately between busy cores and quiet outer areas.",
        "Scaled travel-time prediction to 21.7M rides with confidence bands and simulated 999 Manhattan street routes.",
      ],
      result: [
        "Proved one Manhattan core zone (22.0% of grids) generates 92.2% of demand while 64.3% of grids stay nearly dormant.",
        "Hourly surge forecasting reached 97.2% R² (12.61 MAE); travel-time prediction hit 86.1% R² across 11.9M future rides (2.31 min MAE).",
        "Route simulation exposed 51.6% GPS distance distortion on short under-2 km trips.",
      ],
    },
    dataScience: {
      headline: "Detailed Mobility Analytics, Demand Zones & Benchmarks",
      datasetFacts: [
        { label: "Cleaned Q1 Trips", value: "33.60M", note: "34.50M raw · 47.25M 2015–16 log" },
        { label: "Core Zone Share", value: "92.2%", note: "From 22.0% of grids (69.1% Silh.)" },
        { label: "Demand Fit (R²)", value: "97.2%", note: "Hybrid PySpark GBT · 12.61 MAE" },
        { label: "ETA Fit (R²)", value: "86.1%", note: "LightGBM v3 · 2.31 min MAE" },
      ],
      findings: [
        "Pareto Demand Zones: Mapping 948 spatial grids across 5 K-Means zones (69.1% Silhouette) showed Zone 2 (Manhattan Core / Midtown · 209 grids, 22.0%) drives 92.2% of Q1 demand (peaking at 2,389 rides/hr), while JFK Airport stands out in Queens & Eastern Brooklyn (Zone 3).",
        "Grid Activity Split: Behavioral classification shows 16.0% Core grids (152 grids) average 100.85 rides/hr, 19.6% Intermittent (186 grids) average 0.25/hr, and 64.3% Dead zones (610 grids) average 0.01/hr.",
        "Traffic & Blizzard Shock: City speed cycles from 22 mph at 5 AM down to 8 mph in rush hours, and dropped from 14 → 10 mph during the Jan 23 Jonas Blizzard with a 5–7 day recovery.",
        "ETA Reliability & GPS Noise: LightGBM v3 achieved 2.31 min MAE on 11.9M future trips (92.6% High confidence at 2.11m MAE vs. 5.8% Low at 4.91m); Dijkstra route checks exposed 51.6% GPS distortion on <2 km rides vs. 2.0% on 10+ km rides.",
      ],
      tables: [
        {
          id: "demand-zones",
          tabLabel: "5 Demand Zones",
          title: "K-Means Demand Zones Mapped Across NYC Boroughs (948 Grids · Q1 2016)",
          takeaway:
            "5 K-Means zones (69.1% Silhouette score) map directly onto NYC geography: Manhattan Core (Zone 2) drives 92.2% of rides across 209 grids, while Bronx, Brooklyn, and Outer Queens carry <4% combined.",
          columns: ["Zone & NYC Region", "Grids", "Grid Share", "Avg Hourly Demand", "Share of Demand"],
          rows: [
            ["Zone 2 · Manhattan Core (Midtown Hotspot)", "209", "22.0%", "67.88 rides/hr", "92.2%"],
            ["Zone 1 · Lower Manhattan (Financial Dist. Edge) & NJ", "119", "12.6%", "5.81 rides/hr", "4.5%"],
            ["Zone 3 · Queens & E. Brooklyn (JFK Airport)", "243", "25.6%", "1.38 rides/hr", "2.2%"],
            ["Zone 4 · Brooklyn & Southern Queens (Downtown BK)", "199", "21.0%", "0.55 rides/hr", "0.7%"],
            ["Zone 0 · Bronx & Harlem / Upper Manhattan", "178", "18.8%", "0.35 rides/hr", "0.4%"],
          ],
        },
        {
          id: "demand-models",
          tabLabel: "Demand Models",
          title: "PySpark Hourly Demand Forecasting Across 948 Spatial Grids",
          takeaway:
            "Splitting high-volume core grids (threshold = 30 pickups/hr) from sparse low-volume hours cut test error down to 12.61 trips/hr MAE.",
          columns: ["Model", "R² (%)", "RMSE", "MAE", "Notes"],
          rows: [
            ["Linear Regression (Active Grids)", "94.4%", "49.49", "—", "Validation baseline"],
            ["Gradient Boosted Trees (50 Trees)", "95.6%", "44.14", "—", "Validation single model"],
            ["Random Forest (50 Trees)", "95.6%", "43.99", "—", "Validation ensemble"],
            ["Hybrid GBT (Raw + Log Threshold 30)", "97.2%", "36.94", "12.61", "Production test winner (33.5% MAPE)"],
          ],
        },
        {
          id: "eta-models",
          tabLabel: "ETA Comparison",
          title: "Travel-Time (ETA) Fair Comparison & Full-Scale LightGBM",
          takeaway:
            "Evaluated fairly on the same 5M sample before scaling LightGBM v3 to all 21.7M Jan–Feb rides and testing on 11.9M March rides.",
          columns: ["Model", "Training Data", "R² (%)", "MAE (min)", "MAE % Mean"],
          rows: [
            ["GAM Baseline", "200K sample", "69.9%", "3.14 min", "22.9%"],
            ["CatBoost (1,000 rounds)", "5M sample", "82.3%", "2.74 min", "20.0%"],
            ["XGBoost (1,000 rounds)", "5M sample", "82.8%", "2.70 min", "19.7%"],
            ["LightGBM (5M Fair Test)", "5M sample", "82.8%", "2.68 min", "19.5%"],
            ["LightGBM v3 (3,000 rounds · Best)", "21.7M trips", "86.1%", "2.31 min", "16.8%"],
          ],
        },
        {
          id: "eta-reliability",
          tabLabel: "ETA Reliability",
          title: "Confidence Bands Across 11.9M March Test Trips",
          takeaway:
            "Error-based penalty rules (airports, long trips, afternoon peaks) flagged hard-to-predict rides with 2.3x larger errors. Global -36s bias correction was tested and left off because it hurt overall MAE.",
          columns: ["Reliability Band", "Score Range", "Trip Count", "Share (%)", "Actual MAE"],
          rows: [
            ["High Confidence", "75 – 100", "11,021,844", "92.6%", "2.11 min"],
            ["Medium Confidence", "50 – 74", "188,005", "1.6%", "4.33 min"],
            ["Low Confidence (Airport / Peak)", "< 50", "687,101", "5.8%", "4.91 min"],
          ],
        },
        {
          id: "path-bins",
          tabLabel: "Path Simulation",
          title: "OSMnx Shortest Street Path vs. Recorded GPS Distance (999 Trips)",
          takeaway:
            "Overall 77.4% of trips matched within 0.5 km, while 30.8% showed computed shortest path > GPS distance—heavily concentrated in <2 km rides.",
          columns: ["Distance Bin", "Trips", "OSM > GPS Cases", "Distortion Rate (%)", "Cause"],
          rows: [
            ["Short (0–2 km)", "341", "176", "51.6%", "GPS coordinate snapping / rounding noise"],
            ["Medium (2–5 km)", "413", "120", "29.1%", "Local street snapping variance"],
            ["Long (5–10 km)", "144", "10", "6.9%", "Mostly true detour / one-way routing"],
            ["Very Long (10+ km)", "101", "2", "2.0%", "Actual path closely follows street route"],
          ],
        },
      ],
    },
    tags: ["Python", "PySpark", "Machine Learning", "Geospatial Analytics"],
    githubUrl: "https://github.com/Prashant04092003/Urban_Mobility_Intelligence_system",
    featuredOnHome: true,
    photoIndex: 4, // Mumbai coastal dusk
    theme: {
      bg: "#1F2A27",
      surface: "#17201E",
      border: "rgba(242, 239, 233, 0.2)",
      text: "#F2EFE9",
      muted: "#B8C2BD",
      accent: "#FF4D2E",
      tagBg: "rgba(242, 239, 233, 0.06)",
      isDark: true,
    },
    slides: [
      {
        id: "dataset-traffic",
        label: "01 / Dataset & Traffic Pulse",
        title: "33.6M Trips & How New York Moves",
        description:
          "Cleaned 34.5M Q1 2016 trips down to 33.6M valid rides (alongside 47.25M demand records back to Jan 2015), mapping hourly speeds and blizzard recovery.",
        visual: {
          type: "analytics_slide",
          tabs: [
            {
              id: "scale",
              label: "Dataset Scale",
              kind: "metrics",
              stats: [
                { label: "Cleaned Q1 Trips", value: "33.60M", note: "2.6% GPS outliers removed", accent: true },
                { label: "Full Demand Log", value: "47.25M", note: "Jan 2015 – Mar 2016 raw" },
                { label: "Chronological Split", value: "64.6% / 35.4%", note: "21.7M Jan–Feb · 11.9M Mar" },
                { label: "Spatial Grid", value: "948 Cells", note: "~1.1 km grid · 13.71m avg trip" },
              ],
            },
            {
              id: "speed-pulse",
              label: "Traffic Patterns",
              kind: "bars",
              caption: "Speed cycle, weather shock & route stretch across Q1 2016",
              rows: [
                { name: "Pre-Dawn Peak City Speed (5 AM)", primary: "22 mph", secondary: "Fastest hours", percent: 100, accent: true },
                { name: "Rush-Hour Bottleneck (7–9 AM, 4–7 PM)", primary: "8 mph", secondary: "64% speed drop", percent: 36 },
                { name: "Jan 23 Jonas Blizzard Drop", primary: "14 → 10 mph", secondary: "5–7 day recovery", percent: 45 },
                { name: "Straight-Line vs. Street Path Stretch", primary: "164.1%", secondary: "Taxis travel 64% further", percent: 82, accent: true },
              ],
            },
            {
              id: "ui-eda",
              label: "UI: Traffic EDA",
              kind: "screenshot",
              src: "/projects/urban-mobility-3.webp",
              width: 1400,
              height: 910,
              alt: "NYC Taxi Analytics Platform EDA screen showing hourly speed heartbeat and weekday vs weekend dynamics",
              caption: "Exploratory analysis view showing NYC's 24-hour speed cycle and Jonas Blizzard impact.",
            },
          ],
        },
      },
      {
        id: "demand-forecasting",
        label: "02 / Demand Zones & Forecasting",
        title: "22% of Grids Drive 92.2% of NYC Demand",
        description:
          "Clustering 948 grids into 5 demand zones (69.1% Silhouette) exposed extreme geographic skew alongside 64.3% dormant zones—guiding a Hybrid GBT model to 97.2% R².",
        visual: {
          type: "analytics_slide",
          tabs: [
            {
              id: "demand-zones",
              label: "5 Demand Zones (%)",
              kind: "bars",
              caption: "NYC Demand Zones mapped across 948 grids (Q1 2016)",
              rows: [
                { name: "Zone 2 · Manhattan Core (Midtown · 22.0% grids)", primary: "92.2% of demand", secondary: "67.9 avg · max 2,389/hr", percent: 96, accent: true },
                { name: "Zone 1 · Lower Manhattan / Fin. Dist. Edge & NJ (12.6%)", primary: "4.5% of demand", secondary: "5.8 avg rides/hr", percent: 18 },
                { name: "Zone 3 · Queens & E. Brooklyn (JFK · 25.6%)", primary: "2.2% of demand", secondary: "1.4 avg rides/hr", percent: 10 },
                { name: "Zone 4 · Brooklyn & Southern Queens (21.0%)", primary: "0.7% of demand", secondary: "0.6 avg rides/hr", percent: 5 },
                { name: "Zone 0 · Bronx & Harlem / Upper Manhattan (18.8%)", primary: "0.4% of demand", secondary: "0.4 avg rides/hr", percent: 3 },
              ],
              note: "5 K-Means zones · 69.1% Silhouette score.",
            },
            {
              id: "core-vs-dead",
              label: "Core vs Dead (%)",
              kind: "bars",
              caption: "How 948 grids split by consistency (100.8 vs 0.01 rides/hr)",
              rows: [
                { name: "Core Zones (152 grids · Consistent Hubs)", primary: "16.0% of grids", secondary: "100.85 avg rides/hr", percent: 95, accent: true },
                { name: "Intermittent Zones (186 grids · Event/Peak)", primary: "19.6% of grids", secondary: "0.25 avg rides/hr", percent: 25 },
                { name: "Dead Zones (610 grids · Active <5% hrs)", primary: "64.3% of grids", secondary: "0.01 avg rides/hr", percent: 64 },
              ],
              note: "Shows why one linear model fails and a two-part Core/Sparse hybrid was needed.",
            },
            {
              id: "demand-summary",
              label: "Best Model (%)",
              kind: "metrics",
              stats: [
                { label: "Best Demand Fit (R²)", value: "97.2%", note: "Hybrid PySpark GBT · Test", accent: true },
                { label: "Average Error (MAE)", value: "12.61", note: "Trips/hr · 36.94 RMSE" },
                { label: "Zone Separation", value: "69.1%", note: "K-Means Silhouette (k = 5)" },
                { label: "Single GBT / RF (Val)", value: "95.6%", note: "Linear baseline: 94.4% R²" },
              ],
            },
            {
              id: "ui-demand",
              label: "UI: Demand App",
              kind: "screenshot",
              src: "/projects/urban-mobility-2.webp",
              width: 1400,
              height: 910,
              alt: "NYC Taxi Analytics Platform Demand Prediction view across 948 grids and 5 zones",
              caption: "Demand Prediction view showing 34.5M Q1 trips, 948 grids, 5 zones, and hourly trends.",
            },
            {
              id: "map-nyc-zones",
              label: "Map: 5 NYC Zones",
              kind: "screenshot",
              src: "/projects/urban-mobility-zones-overview.png",
              width: 1920,
              height: 1080,
              alt: "NYC map showing the 5 K-Means taxi demand zones from Manhattan Core to Queens and Bronx",
              caption: "Spatial boundaries of all 5 K-Means taxi demand zones mapped across New York City.",
            },
          ],
        },
      },
      {
        id: "eta-reliability",
        label: "03 / Travel-Time (ETA)",
        title: "Predicting Trip Minutes & Confidence",
        description:
          "LightGBM won a fair 5M benchmark and scaled to 21.7M rides, hitting 86.1% R² across 11.9M March test rides with a 0–100 reliability score.",
        visual: {
          type: "analytics_slide",
          tabs: [
            {
              id: "eta-summary",
              label: "Best Model (%)",
              kind: "metrics",
              stats: [
                { label: "Best ETA Fit (R²)", value: "86.1%", note: "LightGBM v3 · 21.7M train", accent: true },
                { label: "Average Error (MAE)", value: "2.31 min", note: "16.8% of 13.71m avg trip" },
                { label: "Within 2 Minutes", value: "62.4%", note: "93.0% pred-actual corr" },
                { label: "High-Confidence Share", value: "92.6%", note: "2.11m MAE vs 4.91m Low" },
              ],
            },
            {
              id: "eta-bands",
              label: "Reliability & Fair Test",
              kind: "bars",
              caption: "Confidence band split across 11.9M March test rides + 5M benchmark",
              rows: [
                { name: "High Reliability (Score 75+)", primary: "92.6% of rides", secondary: "2.11 min MAE", percent: 93, accent: true },
                { name: "Medium Reliability (Score 50–74)", primary: "1.6% of rides", secondary: "4.33 min MAE", percent: 15 },
                { name: "Low Reliability (Airport / Peak)", primary: "5.8% of rides", secondary: "4.91 min MAE", percent: 25 },
                { name: "5M Fair Test: LightGBM vs XGBoost", primary: "82.8% vs 82.8%", secondary: "2.68m vs 2.70m MAE (CatBoost 82.3%)", percent: 83 },
              ],
            },
            {
              id: "ui-eta",
              label: "UI: ETA Predictor",
              kind: "screenshot",
              src: "/projects/urban-mobility-4.webp",
              width: 1400,
              height: 910,
              alt: "NYC Taxi Analytics Platform ETA Prediction screen showing 2.31 min MAE and reliability distribution",
              caption: "ETA Prediction screen displaying accuracy metrics, predicted vs. actual scatter, and error spread.",
            },
          ],
        },
      },
      {
        id: "path-simulation",
        label: "04 / Street Path Simulation",
        title: "Real Road Paths vs. Taxi GPS Logs",
        description:
          "Compared 999 stratified Manhattan trips against OpenStreetMap Dijkstra shortest paths, uncovering severe GPS snapping distortion on short trips.",
        visual: {
          type: "analytics_slide",
          tabs: [
            {
              id: "path-summary",
              label: "Route Findings (%)",
              kind: "metrics",
              stats: [
                { label: "Trips Simulated", value: "999", note: "Stratified Manhattan sample" },
                { label: "Within 0.5 km Match", value: "77.4%", note: "-0.59 km avg diff", accent: true },
                { label: "Route Stretch", value: "164.1%", note: "Avg efficiency vs straight line" },
                { label: "OSM > GPS Anomalies", value: "30.8%", note: "308 of 999 overall" },
              ],
            },
            {
              id: "path-bins",
              label: "Distortion by Distance (%)",
              kind: "bars",
              caption: "Share of trips where computed shortest street path > GPS distance",
              rows: [
                { name: "Short Trips (0–2 km · 341 rides)", primary: "51.6% distorted", secondary: "GPS snapping noise dominates", percent: 95, accent: true },
                { name: "Medium Trips (2–5 km · 413 rides)", primary: "29.1% distorted", secondary: "120 cases", percent: 55 },
                { name: "Long Trips (5–10 km · 144 rides)", primary: "6.9% distorted", secondary: "10 cases", percent: 16 },
                { name: "Very Long Trips (10+ km · 101 rides)", primary: "2.0% distorted", secondary: "Only 2 anomalies", percent: 6 },
              ],
            },
            {
              id: "ui-path",
              label: "UI: Path Simulation",
              kind: "screenshot",
              src: "/projects/urban-mobility-1.webp",
              width: 1400,
              height: 910,
              alt: "NYC Taxi Analytics Platform Path Simulation comparing shortest street path vs actual trip distance",
              caption: "Path Simulation screen comparing Dijkstra road distances against recorded GPS trips.",
            },
          ],
        },
      },
    ],
  },
  {
    slug: "atlas",
    categoryId: "agents-search",
    index: "03",
    title: "ATLAS — AI Web Research Chatbot",
    shortTitle: "ATLAS Chatbot",
    kicker: "AI CHATBOT · WEB RESEARCH",
    period: "May 2026",
    summary:
      "An AI web-research chatbot that searches live web pages, remembers follow-ups in SQLite, matches passages semantically in ChromaDB, and answers strictly from retrieved evidence.",
    story:
      "Normal chatbots rely on outdated training memory or guess when questions get specific. I built ATLAS, an AI web-research chatbot that searches live web pages on every turn, remembers your conversation across follow-ups, and writes answers strictly from what it actually read.",
    star: {
      situation: [
        "General-purpose chatbots frequently cite outdated training memory or invent details with high confidence.",
        "Simple search wrappers drop conversational context whenever a user asks a quick follow-up question.",
      ],
      task: [
        "Build a web-research chatbot that remembers multi-turn chat threads.",
        "Pull live web pages on every turn and prevent the AI from guessing beyond retrieved source text.",
      ],
      action: [
        "Built a 10-step Python backend loading the last 8 SQLite conversation turns for context.",
        "Queried web engines in parallel, split cleaned pages into 500-token chunks, and matched passages semantically.",
        "Passed verified evidence under strict 3,000-token caps before running automated output safety checks.",
      ],
      result: [
        "Delivered accurate multi-turn follow-ups (e.g., narrowing from a broader neighborhood question to a specific topic).",
        "Added switchable local/cloud generation, linked source citations, and checks blocking empty or unsupported replies.",
      ],
    },
    tags: ["Python", "FastAPI", "RAG & Vector Search", "Streamlit"],
    githubUrl: "https://github.com/Prashant04092003/ATLAS",
    featuredOnHome: true,
    photoIndex: 5, // Mumbai twilight lamp
    theme: {
      bg: "#16171A",
      surface: "#1E2025",
      border: "rgba(250, 250, 250, 0.18)",
      text: "#FAFAFA",
      muted: "#A6ABB5",
      accent: "#FF3B1F",
      tagBg: "rgba(250, 250, 250, 0.06)",
      isDark: true,
    },
    slides: [
      {
        id: "chatbot-workspace",
        label: "01 / Chatbot Workspace",
        title: "Multi-Turn Chat With Persistent Memory",
        description:
          "Keeps chat threads in SQLite and passes the last 8 turns as context so natural follow-up questions work seamlessly.",
        visual: {
          type: "analytics_slide",
          tabs: [
            {
              id: "memory-specs",
              label: "Memory Specs",
              kind: "metrics",
              stats: [
                { label: "Context Window", value: "8 Turns", note: "Last messages per reply", accent: true },
                { label: "Session Store", value: "SQLite", note: "Persistent chat history" },
                { label: "Session Cap", value: "100 Msgs", note: "Per conversation thread" },
                { label: "Input Safeguard", value: "10K Chars", note: "Max message length" },
              ],
            },
            {
              id: "ui-workspace",
              label: "UI: Chat Answer",
              kind: "screenshot",
              src: "/projects/atlas-1.webp",
              width: 1400,
              height: 904,
              alt: "ATLAS Streamlit chatbot workspace showing sidebar threads and structured AI answer",
              caption: "Chatbot workspace with persistent session sidebar and structured reply.",
            },
            {
              id: "ui-retrieval",
              label: "UI: Follow-Up Context",
              kind: "screenshot",
              src: "/projects/atlas-2.webp",
              width: 1400,
              height: 910,
              alt: "ATLAS chatbot answering a contextual follow-up question using live web evidence",
              caption: "Follow-up query ('what about yacht?') resolved using session context and fresh web search.",
            },
          ],
        },
      },
      {
        id: "web-rag",
        label: "02 / Live Search & RAG",
        title: "Searching, Chunking & Matching Live Pages",
        description:
          "Every turn queries DuckDuckGo and SearXNG concurrently, cleans web pages, splits text into 500-token chunks, and retrieves top matches via ChromaDB.",
        visual: {
          type: "analytics_slide",
          tabs: [
            {
              id: "rag-specs",
              label: "Retrieval Specs",
              kind: "metrics",
              stats: [
                { label: "Search Timeout", value: "10 sec", note: "DuckDuckGo + SearXNG", accent: true },
                { label: "Chunk Size", value: "500 Tokens", note: "50-token overlap (cl100k)" },
                { label: "Vector Search", value: "ChromaDB", note: "Local MiniLM embeddings" },
                { label: "Evidence Budget", value: "3,000 Tok", note: "Max context sent to AI" },
              ],
            },
            {
              id: "guardrail-limits",
              label: "Evidence Safeguards",
              kind: "bars",
              caption: "Built-in retrieval and grounding protections across the 10-step flow",
              rows: [
                { name: "Parallel Search + URL Deduplication", primary: "DuckDuckGo + SearXNG", secondary: "10s cap per provider", percent: 90, accent: true },
                { name: "Cleaned Page Extraction", primary: "15,000 char cap", secondary: "BeautifulSoup + Trafilatura", percent: 78 },
                { name: "Semantic Vector Ranking", primary: "Top-K by meaning", secondary: "Deduplicated chunks", percent: 85, accent: true },
                { name: "Output Validation Guardrail", primary: "20,000 char limit", secondary: "Blocks empty / unsupported replies", percent: 92 },
              ],
            },
          ],
        },
      },
      {
        id: "rule",
        label: "03 / Grounded Pipeline",
        title: "Code Controls Search, AI Only Writes",
        description:
          "Click any stage to trace the deterministic 10-step Python backend with switchable local Ollama (qwen2.5:7b) or Gemini 2.0 Flash generation.",
        visual: {
          type: "pipeline",
          caption: "ATLAS Deterministic Pipeline",
          nodes: [
            {
              step: "01. Memory & Search",
              owner: "Python / Code",
              detail: "Loads the last 8 SQLite turns and queries DuckDuckGo + SearXNG in parallel with a 10s timeout.",
            },
            {
              step: "02. Clean & Chunk Pages",
              owner: "Python / Code",
              detail: "Fetches pages via aiohttp, extracts main text (up to 15K chars), and splits into 500-token overlapping chunks.",
            },
            {
              step: "03. Semantic Retrieval",
              owner: "Python / Code",
              detail: "Embeds chunks locally with all-MiniLM-L6-v2, indexes in ChromaDB, and packs top matches into 3,000 tokens.",
            },
            {
              step: "04. Grounded Generation",
              owner: "Model / LLM",
              detail: "Ollama (qwen2.5:7b) or Gemini 2.0 Flash writes strictly from evidence before post-generation safety validation.",
            },
          ],
        },
      },
    ],
  },
  {
    slug: "ecommerce-search",
    categoryId: "agents-search",
    index: "04",
    title: "E-Commerce Search & Catalogue Intelligence",
    shortTitle: "E-Commerce Search",
    kicker: "MULTIMODAL SEARCH · AUTO-TAGGING",
    period: "Jul 2025 – Nov 2025",
    summary:
      "Conversational shopping search across 20,000 Flipkart products combining calibrated semantic embeddings and interactive price analytics, paired with a ResNet50V2 vision auto-tagger achieving 91.6% validation precision.",
    story:
      "Online shoppers search by real-life intent rather than rigid category labels, while noisy marketplaces suffer from missing tags and ratings. I built an interactive product-finder web app across 20,000 cleaned Flipkart items alongside a deep-learning vision tagger that predicts hierarchical product categories at 91.6% precision.",
    star: {
      situation: [
        "Marketplaces with 20,000 listings across 266 categories suffer heavy metadata gaps—29.3% lacked brand names and 90.8% had no ratings.",
        "Traditional keyword search breaks down when shoppers describe scenarios instead of exact product titles.",
      ],
      task: [
        "Understand conversational shopping queries with clear price and value insights in a live product finder.",
        "Automate multi-label category tagging directly from product images to reduce catalogue noise.",
      ],
      action: [
        "Cleaned 20,000 Flipkart products and built a dense vector index with query expansion and score calibration.",
        "Added keyword, category, and rating boosts alongside interactive price distributions and value analytics.",
        "Fine-tuned an image classifier across 897 downloaded product photos with automatic parent-category inheritance.",
      ],
      result: [
        "Launched the interactive Smart Product Finder with calibrated relevance matches and plain-English takeaways.",
        "Vision auto-tagging reached 91.6% validation precision (46.2% recall, 61.4% F1) across 955 hierarchical tags.",
      ],
    },
    dataScience: {
      headline: "Catalogue Audit, Retrieval Architecture & Vision Auto-Tagging Benchmarks",
      datasetFacts: [
        { label: "Catalogue Size", value: "20,000", note: "30.7 MB 384-d vector index" },
        { label: "Main Categories", value: "266", note: "65.3% held by Top 5 classes" },
        { label: "Avg Catalogue Discount", value: "40.5%", note: "₹550 median · 90.8% unrated" },
        { label: "Vision Tag Precision", value: "91.6%", note: "61.4% F1 · 955 tags (179 val)" },
      ],
      findings: [
        "Catalogue Skew & Sparsity: Out of 266 main categories across 20,000 Flipkart listings, Clothing (31.0%) and Jewellery (17.7%) alone make up 48.7%, while 29.3% of raw rows lack brand labels and only 9.2% (1,849 items) carry numeric customer ratings (mean 3.81 / 5.0).",
        "Deployed App vs. Hybrid Prototype: The live Streamlit Smart Product Finder calibrates 384-d semantic cosine scores into a 38.0%–93.0% Balanced band with capped keyword, intent-category, and rating boosts plus local Ollama/rule-based summaries; separately, the research notebook tested 70% semantic + 30% BM25Okapi fusion with WordNet synonyms.",
        "ResNet50V2 Auto-Tagging (897 Images): Fine-tuning the top 40 backbone layers across 955 sparse category-tree tags pushed validation precision to 91.6% (46.2% recall, 61.4% F1, 0.0159 BCE loss) on 179 held-out product photos.",
        "Intent-to-Category Classifier: A neural multi-label classifier trained on 19,452 rows across the top 20 categories (>50 listings each) plus synthetic shopping queries converged cleanly from 0.2220 to 0.0232 binary loss over 10 epochs.",
      ],
      tables: [
        {
          id: "catalogue-mix",
          tabLabel: "Catalogue Mix",
          title: "Top 5 Categories in Cleaned Flipkart Dataset (20,000 Products · 266 Categories)",
          takeaway:
            "Five categories represent 13,067 products (65.3% of the catalogue). Median retail price sits at ₹1,040 and drops 45.0% at median to ₹550.",
          columns: ["Main Category", "Product Count", "Catalog Share", "Notes"],
          rows: [
            ["Clothing", "6,198", "31.0%", "Largest apparel vertical"],
            ["Jewellery", "3,531", "17.7%", "Necklaces & rings dominate"],
            ["Footwear", "1,227", "6.1%", "Running, casual & formal shoes"],
            ["Mobiles & Accessories", "1,099", "5.5%", "Adapters, cases & mounts"],
            ["Automotive", "1,012", "5.1%", "Car mats, covers & spares"],
          ],
        },
        {
          id: "vision-benchmark",
          tabLabel: "Vision Auto-Tagging",
          title: "ResNet50V2 Multi-Label Auto-Tagging Across 955 Hierarchical Tags (703 Train / 179 Val)",
          takeaway:
            "Unfreezing the last 40 layers at lr 1e-5 lifted recall from 43.3% to 46.2% while raising precision to 91.6% with parent-tag tree propagation.",
          columns: ["Training Stage", "Val Loss (BCE)", "Val Precision", "Val Recall", "Val F1"],
          rows: [
            ["Stage 1 · Frozen Base (Epoch 4, EarlyStop)", "0.0171", "89.9%", "43.3%", "58.4%"],
            ["Stage 2 · Fine-Tuned Last 40 Layers (Final Eval)", "0.0159", "91.6%", "46.2%", "61.4%"],
          ],
        },
        {
          id: "architecture-tracks",
          tabLabel: "System Tracks",
          title: "Verified Capabilities Across Live App & Experiment Notebooks",
          takeaway:
            "Separating live deployment code from offline notebook experiments avoids conflating BM25 fusion with calibrated dense retrieval.",
          columns: ["Component", "Location", "Core Logic", "Measured Scope"],
          rows: [
            ["Live Smart Product Finder", "Intent1new1.py (Streamlit)", "384-d MiniLM + IndexFlatIP/NearestNeighbors + Calibration", "20,000 items · 38%–93% band · Ollama fallback"],
            ["Hybrid BM25 Retrieval", "RT_3.ipynb", "70% Semantic + 30% BM25Okapi + WordNet + Out-of-Catalog guard", "Prototype notebook CLI agent"],
            ["Category Intent Classifier", "Data_Cleaning.ipynb", "384-d MLP Multi-Label + LangGraph StateGraph POC", "Top 20 classes · 19,452 rows (0.0232 loss)"],
            ["Visual Auto-Tagger", "RT3 _autotagging.ipynb", "ResNet50V2 Multi-Label Sigmoid + Parent Propagation", "897 images · 955 tags · 91.6% precision"],
          ],
        },
      ],
    },
    tags: ["Python", "Semantic Search", "Computer Vision", "Streamlit"],
    githubUrl: "https://github.com/Prashant04092003/Intelligent-E-Commerce-Chatbot",
    liveUrl: "https://intelligent-e-commerce-chatbot-7afiapwqjmabrdvgyeqcsy.streamlit.app/",
    featuredOnHome: true,
    photoIndex: 6, // Marine Drive Mumbai
    theme: {
      bg: "#EDE8DA",
      surface: "#E4DEC9",
      border: "rgba(26, 25, 22, 0.2)",
      text: "#1A1916",
      muted: "#575246",
      accent: "#D9381E",
      tagBg: "rgba(26, 25, 22, 0.05)",
      isDark: false,
    },
    slides: [
      {
        id: "ui-finder",
        label: "01 / Smart Finder UI",
        title: "Conversational Intent Search Across 20,000 Products",
        description:
          "Live Streamlit interface translating natural shopping queries into ranked product cards with category, discount, and price filters across 266 main categories.",
        visual: {
          type: "analytics_slide",
          tabs: [
            {
              id: "ui-shoes",
              label: "UI: Running Shoes",
              kind: "screenshot",
              src: "/projects/ecommerce-search-1.webp",
              width: 1400,
              height: 910,
              alt: "Smart Product Finder Streamlit app returning semantic matches for daily running shoes",
              caption: "Live query 'comfortable running shoes for daily jogging' returning calibrated 94.7% matches across 20,000 products.",
            },
            {
              id: "ui-storage",
              label: "UI: Storage Intent",
              kind: "screenshot",
              src: "/projects/ecommerce-search-3.webp",
              width: 1400,
              height: 910,
              alt: "Smart Product Finder resolving natural intent query 'I want something to store food' into kitchenware",
              caption: "Scenario query 'I want something to store food' resolved directly to storage containers without exact keyword matches.",
            },
            {
              id: "catalog-kpis",
              label: "Catalogue Stats",
              kind: "metrics",
              stats: [
                { label: "Clean Products", value: "20,000", note: "266 main categories", accent: true },
                { label: "Embedding Space", value: "384-d", note: "30.7 MB L2-normalized vectors" },
                { label: "Average Discount", value: "40.5%", note: "₹1,040 retail → ₹550 median" },
                { label: "Missing Ratings", value: "90.8%", note: "Only 1,849 items rated (3.81★)" },
              ],
            },
          ],
        },
      },
      {
        id: "ui-insights",
        label: "02 / Ranking & Analytics",
        title: "Score Calibration, Value Scoring & Live Insights",
        description:
          "Pairs calibrated dense similarity with capped keyword, intent-category, and rating boosts, interactive Plotly distributions, and local Ollama or rule-based explanations.",
        visual: {
          type: "analytics_slide",
          tabs: [
            {
              id: "ui-dashboard",
              label: "UI: Insights View",
              kind: "screenshot",
              src: "/projects/ecommerce-search-2.webp",
              width: 1400,
              height: 910,
              alt: "Smart Product Finder Insights tab displaying Match Score, Value Score, and price charts",
              caption: "Interactive Insights view surfacing Avg Match Score, Best Value Score, and category spread.",
            },
            {
              id: "ui-ai-card",
              label: "UI: AI Breakdown",
              kind: "screenshot",
              src: "/projects/ecommerce-search-4.webp",
              width: 1400,
              height: 910,
              alt: "Smart Product Finder AI Analysis card detailing relevance rating, price benefit, and recommendation",
              caption: "Per-product AI Analysis tab summarizing term overlap, affordability, and match confidence.",
            },
            {
              id: "scoring-weights",
              label: "Re-Ranking Formula",
              kind: "bars",
              caption: "How Intent1new1.py blends semantic similarity with bounded relevance signals",
              rows: [
                { name: "Calibrated Semantic Base (38.0%–93.0% Balanced)", primary: "86.0% base weight", secondary: "IndexFlatIP / NearestNeighbors", percent: 86, accent: true },
                { name: "Keyword & Product-Title Boost", primary: "Up to +25.0%", secondary: "+15% text / +10% title cap", percent: 55 },
                { name: "Intent-Category Alignment", primary: "+9.0% / -5.0%", secondary: "Soft penalty avoids hiding gems", percent: 30 },
                { name: "Total Additive Boost Cap", primary: "Capped at +42.0%", secondary: "Prevents keyword stuffing", percent: 70, accent: true },
              ],
            },
          ],
        },
      },
      {
        id: "compare",
        label: "03 / Retrieval Tracks",
        title: "Hybrid BM25 Prototype vs. Live Calibrated App",
        description:
          "How offline hybrid keyword-semantic fusion complements the live calibrated dense-vector shopping UI.",
        visual: {
          type: "comparison",
          leftTitle: "Hybrid Prototype (RT_3.ipynb)",
          leftSubtitle: "Notebook search agent",
          leftItems: [
            "70.0% semantic + 30.0% BM25Okapi lexical fusion.",
            "NLTK WordNet synonym expansion across search queries.",
            "Intent check blocks missing categories with 'Not Found'.",
          ],
          rightTitle: "Live Finder App (Intent1new1.py)",
          rightSubtitle: "Deployed Streamlit UI",
          rightItems: [
            "384-d MiniLM exact cosine index with 38%–93% calibration.",
            "0.86x semantic base + capped keyword, category & rating boosts.",
            "Plotly Value Analysis tabs + Ollama Mistral / local summary.",
          ],
        },
      },
      {
        id: "vision-autotag",
        label: "04 / Vision Auto-Tagging",
        title: "Predicting 955 Hierarchical Tags From Product Photos",
        description:
          "Fine-tuned a ResNet50V2 multi-label image classifier on 897 downloaded Flipkart photos (703 train / 179 validation) with automatic parent-category inheritance.",
        visual: {
          type: "analytics_slide",
          tabs: [
            {
              id: "vision-metrics",
              label: "Validation Metrics",
              kind: "metrics",
              stats: [
                { label: "Validation Precision", value: "91.6%", note: "Across 955 sparse tag tokens", accent: true },
                { label: "Validation F1 Score", value: "61.4%", note: "ResNet50V2 fine-tuned" },
                { label: "Validation Recall", value: "46.2%", note: "Conservative 50% threshold" },
                { label: "Validation Loss (BCE)", value: "0.0159", note: "703 train / 179 val images" },
              ],
            },
            {
              id: "vision-stages",
              label: "Training Progression",
              kind: "bars",
              caption: "Two-stage ResNet50V2 transfer learning on 897 downloaded images (224×224)",
              rows: [
                { name: "Stage 1 · Frozen Backbone (Head Only · Ep 4)", primary: "89.9% precision", secondary: "43.3% recall · 0.0171 loss", percent: 90 },
                { name: "Stage 2 · Top 40 Layers Unfrozen (Final Eval)", primary: "91.6% precision", secondary: "61.4% F1 · 46.2% recall", percent: 92, accent: true },
                { name: "Hierarchy Post-Processing (add_parents)", primary: "Full tree tags", secondary: "Propagates leaf tag → parent chain", percent: 78 },
              ],
              note: "Also verified an auxiliary 20-category text classifier (19,452 rows) converging from 0.2220 to 0.0232 binary loss.",
            },
          ],
        },
      },
    ],
  },
  {
    slug: "legal-document-agent",
    categoryId: "agents-search",
    index: "05",
    title: "Legal Document Generation & Evaluation Agent",
    shortTitle: "Legal Doc Agent",
    kicker: "LANGGRAPH & EVALUATION",
    period: "2026",
    summary:
      "Privacy-first legal drafting agent that turns raw court case PDFs into a formatted High Court Affidavit in Reply using local inference, deterministic Python validation, and 6-dimension audit scoring (100.0% PASS).",
    story:
      "Legal filings follow strict court formatting where cloud AI tools create privacy risks and miss mandatory clauses. I built a local drafting workflow that extracts structured case facts from PDFs, drafts an Affidavit in Reply offline, checks mandatory court fields in Python, and exports a formatted Word filing with a 6-dimension evaluation report.",
    star: {
      situation: [
        "Court filings like an Affidavit in Reply follow rigid formatting—cause titles, jurats, verification clauses, and respondent numbering.",
        "Manual drafting is repetitive, while uploading confidential case files to cloud AI APIs poses privacy risks.",
      ],
      task: [
        "Build a local-first drafting workflow that parses raw case PDFs into structured legal fields.",
        "Enforce independent Python rule checks and automated revision loops before final document export.",
      ],
      action: [
        "Separated PDF entity extraction and clause mapping from offline natural-language drafting.",
        "Added deterministic Python checks ahead of a 6-dimension weighted audit scorer allowing up to 2 revisions.",
        "Wrapped the pipeline inside a REST API and document preview web app.",
      ],
      result: [
        "Generated a 32-paragraph, 373-word Bombay High Court Affidavit in Reply scoring 100.0% PASS with zero errors.",
        "Verified PDF parsing, DOCX layout rendering, and report scoring across 11 passing offline unit tests.",
      ],
    },
    dataScience: {
      headline: "Document Inputs, 6-Dimension Weighted Audit & Automated Verification",
      datasetFacts: [
        { label: "Final Audit Score", value: "100.0%", note: "PASS · 0 revisions triggered" },
        { label: "Generated Output", value: "32 Paras", note: "373 words · Writ Petition 1847" },
        { label: "Eval Criteria", value: "6 Dims", note: "Weighted deterministic + semantic" },
        { label: "Offline Unit Tests", value: "11 Passed", note: "PyMuPDF, DOCX & scoring suite" },
      ],
      findings: [
        "Input Corpus & Structure: Processes 3 supplied legal documents—Affidavit Format Explained (3 pages, 1,442 words), Sample Reply (2 pages, 430 words), and Case Information (2 pages, 418 words)—into typed CaseData fields before drafting.",
        "Weighted 6-Dimension Evaluator: Scores drafts across Entity Accuracy (20.0%), Completeness (20.0%), Structure (15.0%), Consistency (15.0%), Template Fidelity (15.0%), and Hallucination Check (15.0%), running up to 2 automatic revision loops whenever issues surface.",
        "Independent Validation Caveat: Even when deterministic rules and issue lists pass at 100.0% (0 errors), the free-text semantic evaluator note still flags subtle phrasing nuances—showing why rule checks and AI review belong side by side.",
        "Offline Suite & Scaffolds Verified: 11 deterministic unit tests across PDF parsing, entity extraction, DOCX rendering, report export, and revision caps passed cleanly; 3 live-model graph tests stay gated behind a local Ollama server.",
      ],
      tables: [
        {
          id: "eval-dimensions",
          tabLabel: "6-Dim Audit",
          title: "Affidavit Evaluation Weights & Sample Case Result (Writ Petition 1847 of 2026)",
          takeaway:
            "Generated affidavit_in_reply.docx (32 paragraphs, 373 words) passed all deterministic checks on first pass with 100.0% across every dimension.",
          columns: ["Evaluation Dimension", "Weight", "Score Achieved", "Primary Check Focus"],
          rows: [
            ["Entity Accuracy", "20.0%", "100.0%", "Petitioners, respondents, dates & case number"],
            ["Completeness", "20.0%", "100.0%", "All supplied reply points & prayer clauses"],
            ["Structure", "15.0%", "100.0%", "Cause title, headings, jurat & verification"],
            ["Consistency", "15.0%", "100.0%", "Respondent role alignment & numbering"],
            ["Template Fidelity", "15.0%", "100.0%", "High Court Bombay layout & phrasing rules"],
            ["Hallucination Check", "15.0%", "100.0%", "Blocks unsupported external facts or claims"],
          ],
        },
        {
          id: "artifact-audit",
          tabLabel: "Artifacts & Tests",
          title: "Verified Inputs, Generated Outputs & Test Execution",
          takeaway:
            "Empty placeholder folders (src/validation, src/generation) were left unused; active production flow executes through src/agent and src/evaluation.",
          columns: ["Component", "Volume / Count", "Verification Status", "Notes"],
          rows: [
            ["01 Affidavit Format Explained.pdf", "3 pages · 1,442 words", "Verified PDF input", "Reference court format guide"],
            ["02 Affidavit in Reply Sample", "2 pages · 430 words", "Verified PDF input", "Exemplar drafting template"],
            ["03_Case_Information.pdf", "2 pages · 418 words", "Verified PDF input", "Writ Petition 1847/2026 case facts"],
            ["affidavit_in_reply.docx", "32 paras · 373 words", "Generated & inspected", "Bombay High Court · Respondent No. 2"],
            ["Offline Pytest Suite", "11 unit tests", "11 / 11 Passed", "3 live-LLM tests require Ollama runtime"],
          ],
        },
      ],
    },
    tags: ["Python", "Agent Workflows", "FastAPI", "Streamlit"],
    githubUrl: "https://github.com/Prashant04092003/legal-document-agent",
    featuredOnHome: false,
    photoIndex: 0,
    theme: {
      bg: "#262320",
      surface: "#1E1B18",
      border: "rgba(245, 240, 232, 0.2)",
      text: "#F5F0E8",
      muted: "#BEB6A8",
      accent: "#FF4D2E",
      tagBg: "rgba(245, 240, 232, 0.06)",
      isDark: true,
    },
    slides: [
      {
        id: "loop",
        label: "01 / Workflow",
        title: "Local Drafting Loop With Deterministic Gatekeeping",
        description:
          "Separates Python PDF extraction and deterministic validation from local LLM drafting, allowing up to 2 automatic revision cycles before exporting DOCX.",
        visual: {
          type: "pipeline",
          caption: "LangGraph State Flow (Max 2 Revisions)",
          nodes: [
            {
              step: "01. Extract & Map",
              owner: "Python / Code",
              detail: "PyMuPDF parses 3 case and reference PDFs into typed CaseData and reply-point mappings.",
            },
            {
              step: "02. Draft Affidavit",
              owner: "Model / LLM",
              detail: "Local Qwen 2.5 7B (Ollama) drafts structured reply paragraphs solely from supplied facts.",
            },
            {
              step: "03. Python Checks",
              owner: "Validation",
              detail: "Independent validator checks cause title, jurat, verification, and mandatory fields.",
            },
            {
              step: "04. Score & Export",
              owner: "Validation",
              detail: "Scores 6 weighted dimensions; loops up to 2 revisions or exports DOCX + JSON audit.",
            },
          ],
        },
      },
      {
        id: "scoring",
        label: "02 / 6-Dim Scoring",
        title: "Weighted Hybrid Quality Framework (100.0% PASS)",
        description:
          "Inspect the exact weighting across the 6 audit dimensions and how Writ Petition 1847 of 2026 scored across deterministic and semantic checks.",
        visual: {
          type: "analytics_slide",
          tabs: [
            {
              id: "weights-bars",
              label: "Dimension Weights (%)",
              kind: "bars",
              caption: "6 evaluation criteria combined into the overall audit score (0–100%)",
              rows: [
                { name: "Entity Accuracy (Parties, Dates, Case #)", primary: "20.0% weight", secondary: "100.0% scored", percent: 100, accent: true },
                { name: "Completeness (Reply Points & Prayer)", primary: "20.0% weight", secondary: "100.0% scored", percent: 100, accent: true },
                { name: "Structure (Cause Title, Jurat, Verification)", primary: "15.0% weight", secondary: "100.0% scored", percent: 75 },
                { name: "Consistency & Template Fidelity", primary: "15.0% + 15.0%", secondary: "100.0% scored", percent: 75 },
                { name: "Hallucination Check (Strict Source Lock)", primary: "15.0% weight", secondary: "100.0% scored", percent: 75 },
              ],
            },
            {
              id: "audit-kpis",
              label: "Sample Audit Result",
              kind: "metrics",
              stats: [
                { label: "Overall Status", value: "100.0%", note: "PASS on first pass", accent: true },
                { label: "Revisions Needed", value: "0 / 2", note: "Zero deterministic errors" },
                { label: "Input Volume", value: "7 Pages", note: "2,290 words across 3 PDFs" },
                { label: "Generated Filing", value: "32 Paras", note: "373 words in DOCX export" },
              ],
            },
          ],
        },
      },
      {
        id: "deliverables",
        label: "03 / Artifacts & Tests",
        title: "Local Execution, Exports & Verification Suite",
        description:
          "Served via FastAPI and Streamlit with deterministic test coverage over extraction, DOCX layout rendering, and JSON report exports.",
        visual: {
          type: "analytics_slide",
          tabs: [
            {
              id: "specs-metrics",
              label: "Runtime & Exports",
              kind: "metrics",
              stats: [
                { label: "Local Model", value: "Qwen 2.5 7B", note: "Zero cloud upload (Ollama)", accent: true },
                { label: "API Endpoints", value: "4 Routes", note: "/health, /generate, /report, DOCX" },
                { label: "Offline Tests", value: "11 Passed", note: "Deterministic unit suite" },
                { label: "Exports", value: "DOCX + JSON", note: "python-docx + audit trail" },
              ],
            },
            {
              id: "honest-notes",
              label: "Engineering Notes",
              kind: "bars",
              caption: "Practical safeguards and code audit observations",
              rows: [
                { name: "Offline Unit Suite Coverage (pytest)", primary: "11 / 11 Passed", secondary: "3 E2E tests gated on Ollama", percent: 79, accent: true },
                { name: "Deterministic Validator Isolation", primary: "Code-Owned", secondary: "Runs independently before LLM judge", percent: 95, accent: true },
                { name: "Semantic Summary Nuance Check", primary: "Flagged cleanly", secondary: "Surfaced note even at 0 hard issues", percent: 65 },
              ],
            },
          ],
        },
      },
    ],
  },
  {
    slug: "pharma-inventory",
    categoryId: "agents-search",
    index: "06",
    title: "AI Pharmaceutical Inventory Intelligence",
    shortTitle: "Pharma Inventory",
    kicker: "NL-TO-LEDGER SYSTEM",
    period: "2026",
    summary:
      "Dual-service FastAPI pharmacy assistant that maps natural-language stock questions into 4 validated intents over a 541,521-entry SQLite ledger (SUM(IN) - SUM(OUT)) with strict store-level RBAC and zero SQL generation.",
    story:
      "Giving a chatbot direct SQL access over retail pharmacy inventory risks wrong stock math and cross-store data leaks. I engineered a two-service backend across 15 stores and 8,000 brand medicines where the AI only extracts structured intent—never touching the database—while Python computes real-time stock deterministically from batch IN and OUT movements.",
    star: {
      situation: [
        "Multi-store pharmacy staff need fast answers on medicine stock and low-inventory warnings across thousands of brands.",
        "Letting an AI write direct SQL queries risks wrong stock counts or leaking inventory across competing stores.",
      ],
      task: [
        "Compute live medicine stock deterministically from batch receipts and sales across 15 retail locations.",
        "Restrict shop operators strictly to their assigned store while supporting general pharmacy guidance.",
      ],
      action: [
        "Designed an append-only SQLite ledger calculating stock via SUM(IN) - SUM(OUT) across 60,537 batches.",
        "Put strict schema and role-based validation between intent extraction and inventory endpoints.",
        "Routed general questions safely to a 10-turn conversational fallback behind a dual-role interface.",
      ],
      result: [
        "Powered live lookups across 541,521 ledger movements, 8,000 brand medicines, and 3.80M live units in 9 cities.",
        "Guaranteed zero direct database access for the AI layer and verified Store 1 lookups over 1,397 active SKUs.",
      ],
    },
    dataScience: {
      headline: "SQLite Ledger Architecture, Store Rollout & Zero-SQL Safeguards",
      datasetFacts: [
        { label: "Ledger Movements", value: "541,521", note: "51.8K IN · 489.8K OUT (24m)" },
        { label: "Retail Network", value: "15 Stores", note: "9 UP cities · 1 central depot" },
        { label: "Catalogue & Batches", value: "8,000 Brands", note: "571 generics · 60,537 batches" },
        { label: "Net Store Stock", value: "3.80M Units", note: "1,397 active brands in Store 1" },
      ],
      findings: [
        "Append-Only Ledger Math: Rather than storing mutable counters, SQLAlchemy aggregates SUM(IN) - SUM(OUT) across 51,750 central warehouse dispatches (17,018,934 units), 51,750 matching store receipts (17,018,934 units), and 438,021 retail sales (13,218,537 units), leaving 3,800,397 net units across 15 stores.",
        "Catalog & Batch Depth: Tracks 8,000 brand medicines across 571 generic formulations and 871 manufacturers, with 4,350 distinct active brands stocked inside 60,537 tracked batches over a simulated 24-month horizon (Feb 2026 – Jan 2028).",
        "Strict 4-Intent & RBAC Guardrail: The LLM outputs strictly one of 4 validated intents (store inventory, brand stock in store, global brand stock, low-stock triage) or triggers general advice fallback; 15 Shop Operators are locked to their own store_id while 1 Admin accesses cross-store totals.",
        "Code-Level Execution Clarification: UI inventory tables are formatted deterministically in Python (capped to the first 50 preview rows while keeping exact total_items counts), while llama3 runs strictly on JSON intent parsing and conversational fallback backed by 10-turn session memory.",
      ],
      tables: [
        {
          id: "ledger-movements",
          tabLabel: "Ledger Breakdown",
          title: "SQLite Double-Entry Movement Ledger (pharma.db · 541,521 Rows)",
          takeaway:
            "Every store replenishment mirrors a central warehouse dispatch, guaranteeing full historical traceability alongside 438,021 retail sales transactions.",
          columns: ["Movement Stream", "Transaction Count", "Total Units", "Ledger Role"],
          rows: [
            ["Warehouse OUT Dispatches (store_id = NULL)", "51,750", "17,018,934", "Central UP depot outbound"],
            ["Store IN Receipts (store_id 1–15)", "51,750", "17,018,934", "Store replenishment credit"],
            ["Retail Store OUT Sales (store_id 1–15)", "438,021", "13,218,537", "Customer dispensing debit"],
            ["Net Live Retail Inventory (15 Stores)", "541,521 total", "3,800,397", "SUM(Store IN) - SUM(Store OUT)"],
          ],
        },
        {
          id: "network-catalog",
          tabLabel: "Network & Intents",
          title: "9-City Store Coverage & Validated Chatbot Paths",
          takeaway:
            "Low-stock checks classify severity deterministically using < 50 unit thresholds (Critical = 0, Warning = 1–10, Low = 11–50).",
          columns: ["Layer / Scope", "Exact Count / Rule", "Access Control", "Notes"],
          rows: [
            ["Core Urban Hubs (Lucknow, Kanpur, Noida)", "9 Stores (3 each)", "Assigned Shop Operator", "Supplied from Lucknow depot"],
            ["Regional Cities (6 UP Cities)", "6 Stores (1 each)", "Assigned Shop Operator", "Ayodhya, Bareilly, Meerut, Bahraich, Gonda, Kasganj"],
            ["Inventory Service Intents (4 Paths)", "Store, Brand, Global, Low", "Admin or Store-Locked", "Python ORM · 50-row UI preview cap"],
            ["Conversational Pharmacy Fallback", "Ollama llama3 (10 turns)", "Admin & Operator", "Triggered on InvalidIntentException"],
          ],
        },
      ],
    },
    tags: ["Python", "FastAPI", "SQL & Ledger Systems", "Streamlit"],
    githubUrl: "https://github.com/Prashant04092003/Pharma-Inventory-Mangement",
    liveUrl: "https://pharma-inventory-mangement-4r3iedzoeghzzkov9lpcsw.streamlit.app/",
    featuredOnHome: false,
    photoIndex: 1,
    theme: {
      bg: "#F4F1EA",
      surface: "#EAE5D8",
      border: "rgba(20, 20, 19, 0.18)",
      text: "#141413",
      muted: "#5A5751",
      accent: "#D9381E",
      tagBg: "rgba(20, 20, 19, 0.05)",
      isDark: false,
    },
    slides: [
      {
        id: "ui-pharma-1",
        label: "01 / Chatbot Workspace",
        title: "Dual-Role Store Queries & Advisory Fallback",
        description:
          "Switch cleanly between Shop Operator ledger tables across 15 retail stores (8,000 brands) and Admin conversational pharmacy Q&A.",
        visual: {
          type: "analytics_slide",
          tabs: [
            {
              id: "ui-store-ledger",
              label: "UI: Store Ledger (1,397)",
              kind: "screenshot",
              src: "/projects/pharma-inventory-1.jpg",
              width: 880,
              height: 572,
              alt: "Pharmacy Inventory Chatbot Shop Operator query listing 1,397 in-stock medicines for Store 1",
              caption: "Shop Operator view (Store 1) querying all inventory and surfacing 1,397 active in-stock brands.",
            },
            {
              id: "ui-admin-fallback",
              label: "UI: Admin AI Fallback",
              kind: "screenshot",
              src: "/projects/pharma-inventory-2.jpg",
              width: 880,
              height: 495,
              alt: "Pharmacy Inventory Chatbot Admin mode answering a conversational headache recommendation query",
              caption: "Admin mode routing an out-of-ledger question ('Recommend medicine for headache') to the llama3 conversational fallback.",
            },
            {
              id: "ledger-kpis",
              label: "Database Scale",
              kind: "metrics",
              stats: [
                { label: "Total Transactions", value: "541,521", note: "24-month ledger window", accent: true },
                { label: "Retail Coverage", value: "15 Stores", note: "9 UP cities · 1 depot" },
                { label: "Tracked Batches", value: "60,537", note: "8,000 brands · 571 generics" },
                { label: "Net Store Stock", value: "3.80M", note: "17.02M IN - 13.22M Store OUT" },
              ],
            },
          ],
        },
      },
      {
        id: "guardrails-intents",
        label: "02 / Guardrails & Intents",
        title: "4 Locked Intents, RBAC & Low-Stock Triage",
        description:
          "Intent validation blocks unauthorized store access, injects default low-stock cutoffs, and keeps table formatting 100% deterministic.",
        visual: {
          type: "analytics_slide",
          tabs: [
            {
              id: "intent-rules",
              label: "RBAC & Triage Rules",
              kind: "bars",
              caption: "Backend control layers enforcing zero SQL risk and strict store isolation",
              rows: [
                { name: "Operator Store Lock (15 Shop Operators)", primary: "Assigned store_id only", secondary: "Blocks cross-store queries", percent: 100, accent: true },
                { name: "4 Whitelisted Inventory Intents", primary: "Store · Brand · Global · Low", secondary: "Rejects free-form SQL prompts", percent: 95, accent: true },
                { name: "Low-Stock Severity Tiers (<50 units)", primary: "Critical 0 · Warn 1–10", secondary: "Low 11–50 · Deterministic Python", percent: 85 },
                { name: "UI Response Cap & Chat History", primary: "50-row preview · 10 turns", secondary: "Preserves exact total_items count", percent: 75 },
              ],
            },
            {
              id: "ledger-split",
              label: "IN vs OUT Volume",
              kind: "metrics",
              stats: [
                { label: "Depot Dispatches", value: "51,750", note: "17,018,934 units shipped", accent: true },
                { label: "Store Receipts", value: "51,750", note: "17,018,934 units stocked" },
                { label: "Retail Sales (OUT)", value: "438,021", note: "13,218,537 units dispensed" },
                { label: "Store 1 Active SKUs", value: "1,397", note: "Verified live positive balance" },
              ],
            },
          ],
        },
      },
      {
        id: "safety",
        label: "03 / Zero-SQL Flow",
        title: "Zero Direct LLM Database Access",
        description:
          "Click any stage to trace how natural-language questions pass through Ollama intent extraction, RBAC validation, and SQLAlchemy ledger math.",
        visual: {
          type: "pipeline",
          caption: "Dual-Service Controlled Query Flow",
          nodes: [
            {
              step: "01. Intent Parsing",
              owner: "Model / LLM",
              detail: "Local llama3 parses user questions strictly into 4 JSON intents or triggers conversational fallback.",
            },
            {
              step: "02. RBAC Validator",
              owner: "Validation",
              detail: "Enforces Admin vs. Shop Operator store_id boundaries and injects default threshold = 50.",
            },
            {
              step: "03. Ledger Math",
              owner: "Python / Code",
              detail: "FastAPI Inventory Service queries SQLAlchemy SUM(IN) - SUM(OUT) across 60,537 batches.",
            },
            {
              step: "04. Format & Memory",
              owner: "Python / Code",
              detail: "Deterministic ResponseFormatter structures stock tables (50-row cap) and saves 10-turn history.",
            },
          ],
        },
      },
    ],
  },
  {
    slug: "ioos",
    categoryId: "applied-ml",
    index: "07",
    title: "IOOS — Integrated Operations Optimization",
    shortTitle: "IOOS Logistics",
    kicker: "OPERATIONS & LOGISTICS",
    period: "2025 – 2026",
    summary:
      "Decision-intelligence platform for Indian freight operations tackling 46.7% late deliveries across 2,004 km avg routes—predicting shipment cost and delay risk before dispatch while ranking depot, fleet, and carrier options on cost (60%), speed (30%), and CO₂ (10%).",
    story:
      "Across India-wide shipments averaging 2,004 km, nearly half of deliveries ran late—including half of Express orders—while blind carrier and fleet choices pushed up fuel and delay costs. I built a predictive logistics control tower that forecasts cost and delay risk before dispatch and recommends the best warehouse, carrier, and vehicle combination for each order.",
    star: {
      situation: [
        "Across long-haul Indian freight routes averaging 2,004 km, 46.7% of shipments ran late—including 50.0% of Express orders.",
        "Carrier reliability swung wildly from 74.2% down to 36.4%, driving 26.5% negative customer recommendations.",
      ],
      task: [
        "Replace reactive post-delivery tracking with pre-dispatch cost and delay predictions.",
        "Score candidate warehouse, fleet, and carrier options cleanly across cost, speed, and carbon impact.",
      ],
      action: [
        "Unified order, depot inventory, fleet capacity, weather, cost, and customer feedback records.",
        "Trained shipping cost and pre-dispatch on-time prediction models after stripping future-data leakage.",
        "Ranked route options at 60% cost, 30% reliability, and 10% CO₂ inside a 5-tab India route dashboard.",
      ],
      result: [
        "Cut delivery cost prediction error by 37.5% (down to ₹95 average error) with 70.3% F1 on timeliness risk.",
        "Scored 1,664 workable routes across 133 orders, bringing top-choice carbon down to 312.7 kg CO₂ vs. 774.1 kg overall.",
      ],
    },
    dataScience: {
      headline: "Dashboard KPIs, Carrier Reliability, Fleet Emissions & Forecasts",
      datasetFacts: [
        { label: "On-Time Rate", value: "53.3%", note: "4.43d promised · 5.51d actual" },
        { label: "Avg Cost & Rating", value: "₹574.17", note: "3.64 / 5 avg customer rating" },
        { label: "Network & Fleet", value: "5 Depots", note: "50 trucks (28 ready · 19 active)" },
        { label: "Route Emissions", value: "0.425 kg/km", note: "Quickship lowest: 627 kg/plan" },
      ],
      findings: [
        "Promised vs. Actual Delivery Gap: Customers are promised delivery in 4.43 days on average, yet real orders take 5.51 days—leaving 46.7% late (30.0% slightly delayed, 16.7% severely delayed), with even Express shipments hitting only 50.0% on-time.",
        "2x Reliability Gap Across Carriers: Quickship delivers 74.2% on-time with a 4.10 / 5 rating and lowest carbon footprint (627.1 kg/plan), while Globaltransit drops to 36.4% on-time and a 3.09 / 5 rating.",
        "Route Planning & Predictive Models: Before dispatch, tuned models predict delivery cost (75.1% R², ₹95.20 avg error—37.5% better than baseline) and on-time chance (70.3% F1, 81.3% recall) to rank Top 8 routes by Cost (60%), Reliability (30%), and CO₂ (10%).",
        "Sustainability & Stakeholder Briefings: Tracks emissions from Express Bikes (0.098 kg/km) to Large Trucks (0.503 kg/km) across 5 Indian hubs (Mumbai, Delhi, Chennai, Kolkata, Bangalore) with on-demand Gemini 2.5 Flash chart summaries.",
      ],
      tables: [
        {
          id: "carrier-scorecard",
          tabLabel: "Carrier Scorecard",
          title: "Historical On-Time Rate, Rating & Average Emissions Across 5 Carriers",
          takeaway:
            "On-time performance varies more than 2x across carriers, directly shaping the 30% timeliness weight inside the Smart Route Planner.",
          columns: ["Carrier", "On-Time Rate", "Customer Rating", "Avg Plan CO₂"],
          rows: [
            ["Quickship", "74.2%", "4.10 / 5.0", "627.1 kg"],
            ["Ecodeliver", "62.5%", "4.00 / 5.0", "758.0 kg"],
            ["Speedylogistics", "48.8%", "3.51 / 5.0", "752.5 kg"],
            ["Reliableexpress", "47.5%", "3.58 / 5.0", "923.5 kg"],
            ["Globaltransit", "36.4%", "3.09 / 5.0", "773.3 kg"],
          ],
        },
        {
          id: "fleet-sustainability",
          tabLabel: "Fleet & Depots",
          title: "Vehicle Fleet Breakdown & CO₂ Intensity (50 Vehicles Across 5 Indian Hubs)",
          takeaway:
            "28 vehicles are ready for dispatch, 19 are in transit, and 3 are under maintenance across 5 regional warehouses holding ~2,448 stock units per slot.",
          columns: ["Vehicle Class", "Fleet Count", "CO₂ Intensity", "Primary Dispatch Role"],
          rows: [
            ["Large Truck", "14 vehicles", "0.503 kg / km", "Heavy trunk & industrial freight"],
            ["Small Van", "13 vehicles", "0.284 kg / km", "Fast urban & short-haul drops"],
            ["Refrigerated", "12 vehicles", "0.422 kg / km", "Cold-chain & perishable stock"],
            ["Medium Truck", "9 vehicles", "0.368 kg / km", "Mid-volume intercity lanes"],
            ["Express Bike", "2 vehicles", "0.098 kg / km", "Lightweight urgent parcel runs"],
          ],
        },
        {
          id: "forecast-accuracy",
          tabLabel: "Cost & Delay ML",
          title: "Delivery Cost & Pre-Dispatch Delay Model Results",
          takeaway:
            "Tuned gradient boosting cuts average delivery cost error from ₹152 down to ₹95 while catching 81.3% of on-time outcomes cleanly.",
          columns: ["Forecast Task", "Approach", "Accuracy / Fit", "Error / Recall"],
          rows: [
            ["Delivery Cost Baseline", "Linear Regression", "22.8% R²", "₹152.38 MAE"],
            ["Delivery Cost Tree Ensemble", "Random Forest", "60.2% R²", "₹118.29 MAE"],
            ["Delivery Cost Winner", "Tuned XGBoost", "75.1% R²", "₹95.20 MAE (-37.5% error)"],
            ["Pre-Dispatch Timeliness", "Tuned XGBoost Classifier", "70.3% F1 · 66.5% AUC", "81.3% Recall · 63.3% Acc"],
          ],
        },
      ],
    },
    tags: ["Python", "Machine Learning", "Operations Optimization", "Streamlit"],
    githubUrl: "https://github.com/Prashant04092003/IOOS",
    liveUrl: "https://sssadadacfadsfafasdca.streamlit.app/",
    featuredOnHome: false,
    photoIndex: 2,
    theme: {
      bg: "#232B24",
      surface: "#1B221C",
      border: "rgba(240, 238, 230, 0.2)",
      text: "#F0EEE6",
      muted: "#B6BEB5",
      accent: "#E8FF5A",
      tagBg: "rgba(240, 238, 230, 0.06)",
      isDark: true,
    },
    slides: [
      {
        id: "operations-overview",
        label: "01 / Control Tower",
        title: "Tab 1 · Operations Overview & India Hub Map",
        description:
          "Starts with a live inventory and fleet view across 5 Indian warehouse cities (2,448 avg stock units, 50 vehicles) and an interactive India delivery network map.",
        visual: {
          type: "analytics_slide",
          tabs: [
            {
              id: "ui-india-map",
              label: "UI: Network Map",
              kind: "screenshot",
              src: "/projects/ioos-1.jpg",
              width: 880,
              height: 621,
              alt: "IOOS Operations Overview Geographic Network Activity Map showing warehouse arcs across India",
              caption: "Tab 1 (Operations Overview): India warehouse-to-destination arcs with one-click AI insight generation.",
            },
            {
              id: "fleet-depots",
              label: "Assets & Fleet",
              kind: "metrics",
              stats: [
                { label: "Total Orders", value: "200", note: "150 complete multi-module", accent: true },
                { label: "Warehouse Depots", value: "5 Cities", note: "2,448 avg stock units" },
                { label: "Fleet Ready / Active", value: "28 / 19", note: "50 total · 3 in maintenance" },
                { label: "Active Carriers", value: "5 Partners", note: "Priority, hub & category filters" },
              ],
            },
          ],
        },
      },
      {
        id: "historical-insights",
        label: "02 / Delay Drivers",
        title: "Tab 2 · Why 46.7% of Deliveries Ran Late",
        description:
          "Benchmarks historical cost (₹574.17), promised vs. actual delivery days (4.43d vs. 5.51d), customer ratings (3.64 / 5), and carrier performance side by side.",
        visual: {
          type: "analytics_slide",
          tabs: [
            {
              id: "carrier-bars",
              label: "Carrier On-Time (%)",
              kind: "bars",
              caption: "On-time rate and customer satisfaction across the 5 shipping carriers",
              rows: [
                { name: "Quickship", primary: "74.2% on-time", secondary: "4.10 / 5 rating · Lowest CO₂", percent: 74, accent: true },
                { name: "Ecodeliver", primary: "62.5% on-time", secondary: "4.00 / 5 rating", percent: 63, accent: true },
                { name: "Speedylogistics", primary: "48.8% on-time", secondary: "3.51 / 5 rating", percent: 49 },
                { name: "Reliableexpress", primary: "47.5% on-time", secondary: "3.58 / 5 rating", percent: 48 },
                { name: "Globaltransit", primary: "36.4% on-time", secondary: "3.09 / 5 rating", percent: 36 },
              ],
            },
            {
              id: "hist-kpis",
              label: "Delay & Rating KPIs",
              kind: "metrics",
              stats: [
                { label: "Promised Delivery", value: "4.43 Days", note: "vs. 5.51 days actual", accent: true },
                { label: "On-Time Rate", value: "53.3%", note: "46.7% delayed (50% Express)" },
                { label: "Avg Delivery Cost", value: "₹574.17", note: "Historical order baseline" },
                { label: "Customer Rating", value: "3.64 / 5", note: "Drops to 3.09 on Globaltransit" },
              ],
            },
          ],
        },
      },
      {
        id: "ui-route-planner",
        label: "03 / Route Planner",
        title: "Tab 3 · Original vs. Top 8 Ranked Routes",
        description:
          "For any selected order, compares the original shipment ('Before') against the Top 8 ranked warehouse-vehicle routes ('After') weighted by Cost (60%), On-Time Chance (30%), and CO₂ (10%).",
        visual: {
          type: "analytics_slide",
          tabs: [
            {
              id: "ui-top8-table",
              label: "UI: Top 8 Plan Table",
              kind: "screenshot",
              src: "/projects/ioos-2.jpg",
              width: 880,
              height: 576,
              alt: "IOOS Smart Route Planner comparing Original Order Details against Top 8 Optimized Plans",
              caption: "Tab 3 (Smart Route Planner): Side-by-side 'Before' order summary and Top 8 ranked dispatch plans.",
            },
            {
              id: "ui-route-arc",
              label: "UI: Route Map (Rank 2)",
              kind: "screenshot",
              src: "/projects/ioos-3.jpg",
              width: 880,
              height: 438,
              alt: "IOOS Route Map for Selected Plan Rank 2 showing Mumbai to Delhi arc over 1,153.24 km",
              caption: "Interactive route preview: Mumbai → Delhi (1,153.24 km, 23.22h ETA) with distance and timing metrics.",
            },
            {
              id: "fixed-weights",
              label: "Scoring Formula",
              kind: "bars",
              caption: "How IOOS ranks candidate warehouse, truck, and carrier plans per order",
              rows: [
                { name: "Cost Efficiency Score", primary: "60.0%", secondary: "Prioritizes affordable dispatch options", percent: 60, accent: true },
                { name: "On-Time Reliability Score", primary: "30.0%", secondary: "Favors proven high-reliability carriers", percent: 30, accent: true },
                { name: "CO₂ Impact Reduction", primary: "10.0%", secondary: "Rewards shorter, cleaner routes", percent: 10 },
              ],
            },
          ],
        },
      },
      {
        id: "sustainability-ml",
        label: "04 / Green & ML Insights",
        title: "Tabs 4–5 · Carbon Tracking, Forecasts & AI Notes",
        description:
          "Compares vehicle and carrier emissions per trip, surfaces cost/delay model accuracy, lets managers download filtered CSVs, and generates Gemini 2.5 Flash chart briefings.",
        visual: {
          type: "analytics_slide",
          tabs: [
            {
              id: "vehicle-co2",
              label: "CO₂ by Vehicle Type",
              kind: "bars",
              caption: "Average emissions per kilometer across the 5 fleet vehicle classes (0.425 kg/km route avg)",
              rows: [
                { name: "Express Bike (2 units)", primary: "0.098 kg/km", secondary: "Cleanest light-parcel fleet", percent: 20, accent: true },
                { name: "Small Van (13 units)", primary: "0.284 kg/km", secondary: "Low-emission city vans", percent: 56, accent: true },
                { name: "Medium Truck (9 units)", primary: "0.368 kg/km", secondary: "Mid-range intercity haulers", percent: 73 },
                { name: "Refrigerated (12 units)", primary: "0.422 kg/km", secondary: "Temperature-controlled cargo", percent: 84 },
                { name: "Large Truck (14 units)", primary: "0.503 kg/km", secondary: "Highest load, highest CO₂/km", percent: 100 },
              ],
            },
            {
              id: "forecast-kpis",
              label: "Prediction Results",
              kind: "metrics",
              stats: [
                { label: "Cost Fit (XGBoost)", value: "75.1% R²", note: "₹95.20 MAE (-37.5% vs linear)", accent: true },
                { label: "On-Time F1", value: "70.3%", note: "81.3% recall · 66.5% AUC" },
                { label: "Top-Plan Avg CO₂", value: "312.7 kg", note: "vs. 774.1 kg option pool avg" },
                { label: "AI Stakeholder Briefs", value: "Gemini 2.5", note: "Data Explorer + chart insights" },
              ],
            },
          ],
        },
      },
    ],
  },
  {
    slug: "drug-efficacy-rwe",
    categoryId: "healthcare-stats",
    index: "08",
    title: "Drug Efficacy Using Real-World Evidence",
    shortTitle: "DeCodeX RWE",
    kicker: "CAUSAL INFERENCE · DECODEX 2025",
    period: "2025",
    summary:
      "Compared two real-world asthma treatments across 18,215 patients using fair group balancing—showing 46.6% fewer flare-ups and higher follow-through for Drug S despite sicker baseline patients.",
    story:
      "Doctors in real hospitals do not hand out drugs at random: mild cases usually received Drug D, while sicker patients were far more likely to get Drug S. Built for DeCodeX 2025 across 18,215 patient records, this study levels the playing field across age and prior illness to show which treatment actually works better and when its higher cost is worth it.",
    star: {
      situation: [
        "Across 18,215 real-world asthma records, doctors gave Drug D mostly to mild patients (84.0%) and Drug S to sicker, higher-cost cases (62.5% of severe cases).",
        "Because patient groups started off unequal, raw comparisons hid which medicine actually prevented more flare-ups.",
      ],
      task: [
        "Compare Drug D and Drug S on a fair apples-to-apples footing across age and illness severity.",
        "Give clinics a clear rule on when stronger attack protection justifies higher drug costs.",
      ],
      action: [
        "Scored each patient's health and treatment history before medication started.",
        "Weighted records so both groups matched fairly (< 8.9% max baseline gap).",
        "Compared flare-up counts, follow-through rates, and spending across mild, moderate, and severe tiers.",
      ],
      result: [
        "Balanced estimates showed Drug S cut asthma flare-ups by 46.6% (0.088 vs. 0.165 per patient).",
        "Medication follow-through climbed from 23.8% to 31.2% on Drug S—guiding clinics toward Drug S for high-risk care and Drug D for mild budget cases.",
      ],
    },
    dataScience: {
      headline: "Fair Group Balancing, Flare-Up Comparison & Cost Tradeoff (18,215 Patients)",
      datasetFacts: [
        { label: "Patients Studied", value: "18,215", note: "Real-world asthma records (14–63 yrs)" },
        { label: "Flare-Up Drop", value: "46.6%", note: "Drug S 0.088 vs. Drug D 0.165" },
        { label: "Follow-Through Gain", value: "31.2% vs 23.8%", note: "+7.5% higher adherence on Drug S" },
        { label: "Balanced Group Gap", value: "< 8.9%", note: "Down from 64.6% spending gap" },
      ],
      findings: [
        "Why Raw Data Lied: Doctors prescribed Drug D to 84.0% of Mild patients (18,050 total) while prescribing Drug S to 62.5% of Severe patients—so Drug S started with much sicker patients (severity score 8.48 vs. 6.18) and 6.7x higher severe-group drug costs ($1,619.63 vs. $242.83).",
        "Leveling the Playing Field: Propensity weighting trimmed baseline differences—such as prior asthma spending (64.6% gap), rhinitis (35.3%), and prior asthma days (29.1%)—so every matched baseline measure stayed below 8.9%.",
        "Clinical Benefit vs. Cost Tradeoff: Adjusted estimates showed Drug S cut flare-ups by 46.6% (0.0880 vs. 0.1648, p < 0.0001) and lifted patient adherence from 23.8% to 31.2%, making it the stronger choice for severe cases while Drug D fits lower-cost mild management.",
        "Transparent Model Note: Group-level treatment gaps held consistently across balanced tests, whereas single-patient count prediction varied between the team report run (68.2% R²) and the final notebook split (-2.6% R²) due to sparse 0-to-2 patient flare-up counts.",
      ],
      tables: [
        {
          id: "drug-comparison",
          tabLabel: "Drug S vs. Drug D",
          title: "Balanced Outcome, Adherence & Baseline Comparison",
          takeaway:
            "Drug S outperformed Drug D on both flare-up reduction and medication follow-through even though physicians assigned it to higher-severity patients.",
          columns: ["Measure", "Drug S", "Drug D", "Clinical Takeaway"],
          rows: [
            ["Balanced Estimated Flare-Ups", "0.0880 / patient", "0.1648 / patient", "46.6% relative reduction (p < 0.0001)"],
            ["Raw Observed Flare-Ups", "0.15 / patient", "0.18 / patient", "Lower despite sicker starting patients"],
            ["Medication Adherence Rate", "31.2%", "23.8%", "+7.5% stronger patient follow-through"],
            ["Baseline Severity Score", "8.48", "6.18", "Doctors routed harder cases to Drug S"],
          ],
        },
        {
          id: "severity-mix",
          tabLabel: "Severity & Cost",
          title: "Prescription Split & Pre-Index Spending by Asthma Severity (n = 18,127 Categorized)",
          takeaway:
            "As patient severity climbs from Mild to Severe, average asthma spend rises 6.7x and Drug S share increases nearly 4x (16.0% → 62.5%).",
          columns: ["Severity Tier", "Patients", "Share on Drug S", "Share on Drug D", "Avg Pre-Asthma Spend"],
          rows: [
            ["Mild (Score 0–33)", "18,050", "16.0%", "84.0%", "$242.83"],
            ["Moderate (Score 34–66)", "69", "43.5%", "56.5%", "$916.47"],
            ["Severe (Score 67–100)", "8", "62.5%", "37.5%", "$1,619.63"],
          ],
        },
      ],
    },
    tags: ["Python", "Causal Inference", "Statistical Analysis"],
    githubUrl: "https://github.com/Prashant04092003/Drug-Efficacy-Analysis-Using-Real-World-Evidence",
    featuredOnHome: false,
    photoIndex: 3,
    theme: {
      bg: "#EAE3D2",
      surface: "#DFD7C3",
      border: "rgba(25, 24, 21, 0.2)",
      text: "#191815",
      muted: "#575248",
      accent: "#D9381E",
      tagBg: "rgba(25, 24, 21, 0.05)",
      isDark: false,
    },
    slides: [
      {
        id: "bias-problem",
        label: "01 / Why Raw Data Lied",
        title: "Sicker Patients Received Drug S Far More Often",
        description:
          "Simple averages mislead because physicians prescribed Drug D to 84.0% of mild cases while giving Drug S to 62.5% of severe patients.",
        visual: {
          type: "analytics_slide",
          tabs: [
            {
              id: "severity-bars",
              label: "Prescription Split (%)",
              kind: "bars",
              caption: "Share of patients receiving Drug S vs. Drug D across asthma severity tiers",
              rows: [
                { name: "Mild Cases (18,050 patients · $243 avg)", primary: "16.0% Drug S", secondary: "84.0% prescribed Drug D", percent: 16 },
                { name: "Moderate Cases (69 patients · $916 avg)", primary: "43.5% Drug S", secondary: "56.5% prescribed Drug D", percent: 44, accent: true },
                { name: "Severe Cases (8 patients · $1,620 avg)", primary: "62.5% Drug S", secondary: "37.5% prescribed Drug D", percent: 63, accent: true },
              ],
              note: "88 patients with a baseline severity score of 0 sit outside the 3 categorized tiers across 18,215 total records.",
            },
            {
              id: "imbalance-kpis",
              label: "Before vs. After Balance",
              kind: "metrics",
              stats: [
                { label: "Total Cohort", value: "18,215", note: "Asthma patients (14–63 yrs)", accent: true },
                { label: "Starting Spend Gap", value: "64.6%", note: "Before weighting (raw SMD)" },
                { label: "Post-Weight Gap", value: "< 8.9%", note: "Matched on age & illness" },
                { label: "Severity Difference", value: "8.48 vs 6.18", note: "Sicker patients got Drug S" },
              ],
            },
          ],
        },
      },
      {
        id: "fair-comparison",
        label: "02 / Fair Comparison",
        title: "46.6% Fewer Flare-Ups & Better Follow-Through",
        description:
          "Once age, comorbidities, and prior treatment history were balanced fairly, Drug S delivered nearly half the estimated flare-ups and higher patient adherence.",
        visual: {
          type: "analytics_slide",
          tabs: [
            {
              id: "outcome-kpis",
              label: "Key Results",
              kind: "metrics",
              stats: [
                { label: "Flare-Up Drop", value: "46.6%", note: "0.088 vs. 0.165 per patient", accent: true },
                { label: "Follow-Through Rate", value: "31.2%", note: "vs. 23.8% on Drug D" },
                { label: "Statistical Confidence", value: "p < 0.0001", note: "Consistent response curve" },
                { label: "Raw Flare-Up Avg", value: "0.15 vs 0.18", note: "Even before risk adjustment" },
              ],
            },
            {
              id: "outcome-bars",
              label: "Side-by-Side (%)",
              kind: "bars",
              caption: "Adjusted outcomes and medication adherence after group balancing",
              rows: [
                { name: "Drug S · Adjusted Flare-Ups", primary: "0.088 / patient", secondary: "46.6% lower than Drug D", percent: 53, accent: true },
                { name: "Drug D · Adjusted Flare-Ups", primary: "0.165 / patient", secondary: "Higher & more variable risk", percent: 100 },
                { name: "Drug S · Treatment Adherence", primary: "31.2%", secondary: "+7.5 percentage points higher", percent: 62, accent: true },
                { name: "Drug D · Treatment Adherence", primary: "23.8%", secondary: "Lower patient follow-through", percent: 48 },
              ],
            },
          ],
        },
      },
      {
        id: "clinical-takeaway",
        label: "03 / Which Drug When?",
        title: "Clinical Outcomes vs. Treatment Cost Tradeoff",
        description:
          "Balancing health improvement against spending gives clinics clear prescribing guidance across patient risk tiers.",
        visual: {
          type: "comparison",
          leftTitle: "Use Drug S (Outcome Priority)",
          leftSubtitle: "High-risk & severe asthma",
          leftItems: [
            "Cuts estimated asthma flare-ups by 46.6% on balanced groups.",
            "Boosts patient follow-through from 23.8% up to 31.2%.",
            "Preferred where attack prevention outweighs higher drug spend ($1,620 severe avg).",
          ],
          rightTitle: "Use Drug D (Cost Priority)",
          rightSubtitle: "Cost-sensitive mild care",
          rightItems: [
            "Significantly lower pre- & post-treatment cost ($243 mild avg).",
            "Already covers 84.0% of mild low-risk patients.",
            "Works when budget sensitivity leads over attack reduction.",
          ],
        },
      },
    ],
  },
  {
    slug: "diabetic-readmission",
    categoryId: "healthcare-stats",
    index: "09",
    title: "Early Readmission Risk in Diabetic Patients",
    shortTitle: "Diabetic Readmission",
    kicker: "CLINICAL ML · HACK-A-STAT 2025",
    period: "2025",
    summary:
      "Audited 69,169 diabetic hospital visits across 130 US hospitals—uncovering HbA1c and stay-length readmission signals while exposing why 95.4% surface accuracy only caught 4 out of 643 early returnees.",
    story:
      "Only 4.6% of diabetic hospital stays lead to a quick 30-day return visit, which makes standard risk models look 75% to 95.4% accurate on paper just by guessing no return nearly every time. Built for Hack-A-Stat 2025 across 69,169 visits from 130 US hospitals, this study links blood-sugar spikes to medication adjustments and exposes why balanced training is essential before screening patients.",
    star: {
      situation: [
        "Across 69,169 diabetic hospital visits from 130 US hospitals, early 30-day returns occur in just 4.6% of stays.",
        "Standard risk models look 75.0%–95.4% accurate on paper while missing nearly every returning patient.",
      ],
      task: [
        "Clean ten years of sparse clinical records (removing 96.9% missing weight entries).",
        "Identify real warning drivers and audit why accuracy alone fails rare medical outcomes.",
      ],
      action: [
        "Imputed missing lab values and medical specialties across 47 kept clinical features.",
        "Tested statistical links connecting HbA1c blood-sugar spikes to insulin and metformin changes.",
        "Audited 3-outcome and 30-day binary models via confusion-matrix, ROC, and PR checks.",
      ],
      result: [
        "Proved 95.4% binary accuracy (75.0% 3-class) hid a 0.6% catch rate (just 4 of 643 early returns, 10.0% PR-AUC).",
        "Established elevated HbA1c, drug shifts, diagnosis count, and longer stays as key discharge flags alongside balanced retraining.",
      ],
    },
    dataScience: {
      headline: "69,169 Hospital Visits, HbA1c Risk Signals & The Accuracy Trap",
      datasetFacts: [
        { label: "Hospital Visits", value: "69,169", note: "10 years · 130 US hospitals" },
        { label: "Early Returns (<30d)", value: "4.6%", note: "643 of 13,834 test stays" },
        { label: "Surface vs. Catch Rate", value: "95.4% vs 0.6%", note: "Caught 4 / 643 early returns" },
        { label: "ROC / PR-AUC", value: "65.0% / 10.0%", note: "66.5% 5-fold cross-val" },
      ],
      findings: [
        "Messy Clinical Cleanup (69,169 Stays): Removed weight (~96.9% missing / ~67,000 nulls), imputed A1C results by mode, and tested Random Forest, SVM, Naive Bayes, and XGBoost classifiers specifically to fill unknown '?' medical_specialty records before readmission modeling.",
        "Clinical Warning Drivers: Statistical tests linked higher HbA1c blood-sugar results directly to medication adjustments (Metformin and Insulin shifts), alongside higher readmission risk for longer hospital stays and multiple diagnoses.",
        "The 75% vs. 95.4% Accuracy Trap: The 3-outcome classifier (<30 / >30 / No) hit 75.0% accuracy purely by predicting 'No Readmission' (74.8% of stays), while the binary 30-day classifier hit 95.4% raw accuracy because 95.35% did not return within 30 days—catching only 4 of 643 early readmissions (639 missed).",
        "Cross-Validation Reality Check: Stratified 5-fold validation averaged 66.5% alongside 65.0% ROC-AUC and 10.0% PR-AUC, proving that future hospital deployments must use oversampling (SMOTE) or class-weighted loss rather than accuracy-optimized baselines.",
      ],
      tables: [
        {
          id: "model-audit",
          tabLabel: "Model Audit",
          title: "3-Class vs. Binary 30-Day Model Comparison (13,834 Test Encounters)",
          takeaway:
            "High overall accuracy came from predicting the overwhelming 'No Early Return' majority rather than actually catching <30-day patients.",
          columns: ["Model Setup", "Reported Accuracy", "5-Fold CV / AUC", "Early (<30d) Catch Rate"],
          rows: [
            ["3-Outcome Classifier (<30 / >30 / No)", "75.0%", "Majority = 74.8% 'No'", "0.0% recall (0 of 643 caught)"],
            ["Binary 30-Day Classifier (<30 vs Rest)", "95.4%", "66.5% CV · 65.0% ROC-AUC", "0.6% recall (4 of 643 caught · 10.0% PR-AUC)"],
          ],
        },
        {
          id: "confusion-matrix",
          tabLabel: "Confusion Matrix",
          title: "Binary 30-Day Readmission Breakdown (Test Split: 13,834 Stays)",
          takeaway:
            "Only 2 false alarms occurred, yet 639 out of 643 true early readmissions slipped through unflagged—making raw accuracy dangerously misleading in healthcare.",
          columns: ["Outcome Category", "Patient Stays", "Share of Test Set", "Clinical Implication"],
          rows: [
            ["True Negatives (Correctly cleared)", "13,189", "95.3%", "Did not return within 30 days"],
            ["False Negatives (Missed <30d risk)", "639", "4.6%", "99.4% of true early returnees missed"],
            ["True Positives (Flagged <30d risk)", "4", "0.03%", "0.6% minority recall"],
            ["False Positives (False alarm)", "2", "0.01%", "Precision 66.7% on 6 flagged cases"],
          ],
        },
      ],
    },
    tags: ["Python", "Machine Learning", "Clinical Analytics"],
    githubUrl: "https://github.com/Prashant04092003/Predicting-Early-Readmission-Risk-in-Diabetic-Patients",
    featuredOnHome: false,
    photoIndex: 0,
    theme: {
      bg: "#C5C8A8",
      surface: "#B8BC99",
      border: "rgba(38, 34, 22, 0.22)",
      text: "#262216",
      muted: "#4F4934",
      accent: "#D9381E",
      tagBg: "rgba(38, 34, 22, 0.06)",
      isDark: false,
    },
    slides: [
      {
        id: "clinical-drivers",
        label: "01 / Warning Signs",
        title: "What Tracks Readmission Across 69,169 Visits",
        description:
          "Cleaned ten years of records across 130 US hospitals (cutting 96.9% missing weight entries) and found blood-sugar spikes, drug changes, and longer stays track with early returns.",
        visual: {
          type: "analytics_slide",
          tabs: [
            {
              id: "cohort-stats",
              label: "Hospital Dataset",
              kind: "metrics",
              stats: [
                { label: "Cleaned Stays", value: "69,169", note: "Across 130 US hospitals", accent: true },
                { label: "Early Returns (<30d)", value: "4.6%", note: "Severe class imbalance" },
                { label: "Weight Dropped", value: "96.9%", note: "~67,000 missing values" },
                { label: "Features Kept", value: "47 Cols", note: "HbA1c, meds, stay length" },
              ],
            },
            {
              id: "clinical-bars",
              label: "Key Risk Drivers",
              kind: "bars",
              caption: "Primary clinical factors linked to early readmission risk in statistical testing",
              rows: [
                { name: "Elevated HbA1c Blood-Sugar Spikes", primary: "Drives med shifts", secondary: "Tied to insulin & metformin changes", percent: 90, accent: true },
                { name: "Hospital Stay Duration & Diagnoses", primary: "Right-skewed risk", secondary: "Longer stays raise return odds", percent: 78, accent: true },
                { name: "Prescription Changes Before Discharge", primary: "Adjustment flag", secondary: "Frequent insulin intensification", percent: 70 },
              ],
            },
          ],
        },
      },
      {
        id: "accuracy-trap",
        label: "02 / The Accuracy Trap",
        title: "Why 95.4% Accuracy Only Caught 4 Patients",
        description:
          "Because 95.35% of patients do not return within 30 days, accuracy looks impressive on paper while missing 639 of 643 true early readmissions.",
        visual: {
          type: "analytics_slide",
          tabs: [
            {
              id: "validation-kpis",
              label: "Validation Reality",
              kind: "metrics",
              stats: [
                { label: "Binary Test Acc", value: "95.4%", note: "Driven by 95.35% non-returns" },
                { label: "Early Return Recall", value: "0.6%", note: "Only 4 of 643 caught", accent: true },
                { label: "ROC-AUC / CV Acc", value: "65.0% / 66.5%", note: "5-fold stratified check" },
                { label: "PR-AUC (Rare Class)", value: "10.0%", note: "Exposes minority-class gap", accent: true },
              ],
            },
            {
              id: "confusion-bars",
              label: "Test Matrix (13,834)",
              kind: "bars",
              caption: "Outcome breakdown across the 13,834 held-out hospital encounters",
              rows: [
                { name: "True Negatives (Correctly Cleared)", primary: "13,189 stays", secondary: "95.3% of held-out split", percent: 95 },
                { name: "False Negatives (Missed <30d Returns)", primary: "639 missed", secondary: "99.4% of early returnees missed", percent: 85, accent: true },
                { name: "True Positives (Early Return Caught)", primary: "4 caught", secondary: "2 false alarms · 66.7% precision", percent: 6, accent: true },
              ],
            },
          ],
        },
      },
      {
        id: "hospital-path",
        label: "03 / Clinical Action",
        title: "From Accuracy-Biased Models to Safe Screening",
        description:
          "Turning audit findings into practical pre-discharge screening and class-balanced model retraining.",
        visual: {
          type: "comparison",
          leftTitle: "Unbalanced Baseline",
          leftSubtitle: "Misleading 95.4% accuracy",
          leftItems: [
            "Predicts 'no return' 99.96% of the time.",
            "Misses 639 out of 643 early readmissions.",
            "3-class split hit 75.0% with zero <30d catches.",
          ],
          rightTitle: "Recommended Screening",
          rightSubtitle: "Safety-first discharge rules",
          rightItems: [
            "Flag elevated HbA1c + medication changes prior to discharge.",
            "Prioritize patients with extended stays and multiple diagnoses.",
            "Retrain with SMOTE or class-weighted loss for high recall.",
          ],
        },
      },
    ],
  },
  {
    slug: "diabetes-ode",
    categoryId: "healthcare-stats",
    index: "10",
    title: "Deterministic Mathematical Model of Diabetes",
    shortTitle: "Diabetes ODE Model",
    kicker: "MATHEMATICAL MODELING · CLINICAL STATS",
    period: "2025",
    summary:
      "6-equation mathematical simulation of glucose, insulin, diet, BMI, and cholesterol dynamics paired with 100-round bootstrap analysis and 3-class clinical risk classification (94.0% test accuracy across 1,000 patients).",
    story:
      "Type 2 Diabetes progresses gradually as blood sugar, insulin, diet, body weight, and cholesterol affect one another. Across 1,000 patient lab profiles, this project pairs a 6-equation metabolic progression simulator with bootstrap risk testing to spot key blood markers early and show where rare prediabetic cases get overlooked.",
    star: {
      situation: [
        "Type 2 Diabetes progresses slowly as blood sugar, insulin, diet, body weight, and cholesterol feed into each other.",
        "Across 1,000 patient lab records (mean age 54, mean HbA1c 8.28, mean BMI 29.6), teams needed both a progression model and clear risk screening.",
      ],
      task: [
        "Simulate how glucose, insulin, diet, weight, and lipids balance or drift over time.",
        "Identify reliable lab markers separating Non-Diabetic, Prediabetic, and Diabetic profiles.",
      ],
      action: [
        "Solved and checked equilibrium stability across a 6-equation metabolic progression system.",
        "Ran 100 bootstrap resampling rounds across ten lab features to confirm top risk indicators.",
        "Evaluated 3-class classification accuracy across held-out patient profiles.",
      ],
      result: [
        "Confirmed HbA1c, BMI, triglycerides, and VLDL as primary warning markers.",
        "Achieved 94.0% test accuracy (97.0% Diabetic F1, 83.0% Non-Diabetic F1) while pinpointing lower 33.3% Prediabetic recall.",
      ],
    },
    dataScience: {
      headline: "6-Equation Metabolic Simulation, Bootstrap Testing & 3-Class Patient Screening",
      datasetFacts: [
        { label: "Patient Profiles", value: "1,000", note: "Ages 20–79 · mean age 54" },
        { label: "Test Accuracy", value: "94.0%", note: "80/20 split (90.5% in full report)" },
        { label: "Linked Equations", value: "6 States", note: "Glucose, Insulin, Diet, BMI, HDL, LDL" },
        { label: "Bootstrap Validation", value: "100 Runs", note: "HbA1c, BMI & VLDL lead risk" },
      ],
      findings: [
        "Patient Baseline (1,000 Lab Profiles): Subjects averaged 54 years of age, 8.28 HbA1c (well above the 6.5 diabetic threshold), and 29.6 BMI—with Diabetic patients clustering older with elevated Cholesterol and HbA1c across radar and boxplot comparisons.",
        "Bootstrap Marker Confirmation (100 Resamples): Repeated multinomial resampling across clinical blood panels isolated HbA1c, BMI, triglycerides (TG), and VLDL as top separating risk signals while keeping HDL protective.",
        "3-Class Screening vs. Prediabetes Blind Spot: The 80/20 test model reached 94.0% overall accuracy (n = 200), catching Diabetic (97.0% F1) and Non-Diabetic (83.0% F1) profiles reliably, while rare Prediabetic cases dropped to 44.0% F1 (33.3% recall; 15.0% F1 in the 400-row report split).",
        "ODE Stability & Longitudinal Limit: Analytical Jacobian eigenvalues confirmed the 6-equation glucose-insulin system settles to a stable equilibrium (all negative eigenvalues), recovering synthetic kinetic parameters within < 0.1% error while exposing numerical overflow when fit onto static single-visit rows.",
      ],
      tables: [
        {
          id: "classification-report",
          tabLabel: "Patient Screening",
          title: "3-Class Multinomial Test Performance Across 1,000 Patient Records (Test n = 200)",
          takeaway:
            "Overall test accuracy reached 94.0% (compared to 90.5% on the earlier 400-row report split), though identifying rare Prediabetic (P) cases remains the main sensitivity bottleneck.",
          columns: ["Patient Group", "Test Cases", "Precision", "Recall", "F1 Score"],
          rows: [
            ["Diabetic (Y)", "172 (+1 spacing label)", "97.0%", "97.0%", "97.0%"],
            ["Non-Diabetic (N)", "21", "76.0%", "90.0%", "83.0%"],
            ["Prediabetic (P)", "6", "67.0%", "33.0%", "44.0%"],
            ["Overall Weighted Avg", "200 stays", "93.0%", "94.0%", "94.0%"],
          ],
        },
        {
          id: "ode-variables",
          tabLabel: "6-Equation System",
          title: "Coupled Differential Equations & Clinical Risk Predictors",
          takeaway:
            "Every diagonal Jacobian entry carries a strictly negative decay term (-k), guaranteeing biological convergence under balanced kinetic rates.",
          columns: ["State / Variable", "Physiological Role", "Key Linked Driver", "Clinical Pattern"],
          rows: [
            ["G(t) · Glucose", "Blood sugar concentration", "Cellular uptake decay -(k₁-k₃)G", "HbA1c tracks chronic elevation (8.28 mean)"],
            ["I(t) · Insulin", "Glucose-regulated hormone", "Driven by k₄G · regulates satiety", "Feedback loop controls sugar & intake"],
            ["D(t) & B(t) · Diet / BMI", "Caloric intake & body mass", "BMI grows with intake k₆D", "Avg BMI 29.6 · major negative classifier weight"],
            ["H(t) & L(t) · HDL / LDL", "Protective vs. atherogenic lipids", "Influenced by diet D(t) & BMI", "Higher LDL raises diabetes risk; HDL lowers"],
          ],
        },
      ],
    },
    tags: ["Python", "Mathematical Modeling", "Statistical Modeling"],
    githubUrl: "https://github.com/Prashant04092003/Analysing-Deterministic-Mathematical-Model-of-Diabetes-Mellitus",
    featuredOnHome: false,
    photoIndex: 6,
    theme: {
      bg: "#1D242B",
      surface: "#161B21",
      border: "rgba(241, 243, 245, 0.2)",
      text: "#F1F3F5",
      muted: "#AEB7C2",
      accent: "#FF4D2E",
      tagBg: "rgba(241, 243, 245, 0.06)",
      isDark: true,
    },
    slides: [
      {
        id: "clinical-drivers",
        label: "01 / Risk Markers",
        title: "Top Metabolic Drivers Across 1,000 Patient Profiles",
        description:
          "Combines visual radar/violin profiling with 100-round bootstrap estimation to isolate which blood tests separate healthy, prediabetic, and diabetic patients cleanly.",
        visual: {
          type: "analytics_slide",
          tabs: [
            {
              id: "cohort-kpis",
              label: "Patient Averages",
              kind: "metrics",
              stats: [
                { label: "Cohort Size", value: "1,000", note: "Patients aged 20–79 yrs", accent: true },
                { label: "Mean Age", value: "54 Yrs", note: "Higher median age in Class Y" },
                { label: "Average HbA1c", value: "8.28", note: "Above 6.5 diabetic threshold", accent: true },
                { label: "Average BMI", value: "29.6", note: "Overweight risk cluster" },
              ],
            },
            {
              id: "bootstrap-drivers",
              label: "Bootstrap Signals",
              kind: "bars",
              caption: "Strongest predictors identified across 100 bootstrap resampling runs",
              rows: [
                { name: "HbA1c (Average Blood Sugar)", primary: "Primary Marker", secondary: "Mean coeff -2.73 · separates N vs Y", percent: 96, accent: true },
                { name: "Body Mass Index (BMI)", primary: "Primary Marker", secondary: "Mean coeff -2.26 · weight-risk link", percent: 88, accent: true },
                { name: "VLDL & Triglycerides (TG)", primary: "Lipid Risk Pair", secondary: "Elevated dyslipidemia in Class Y", percent: 72 },
                { name: "HDL (Protective Cholesterol)", primary: "Protective Signal", secondary: "Higher HDL lowers risk (N class)", percent: 45 },
              ],
            },
          ],
        },
      },
      {
        id: "kinetic-system",
        label: "02 / 6-Equation System",
        title: "Simulating Glucose, Insulin, Diet, BMI & Cholesterol",
        description:
          "Six coupled rate equations capture how food intake, insulin feedback, weight gain, and cholesterol interact—while exposing why longitudinal follow-up is needed over static lab snapshots.",
        visual: {
          type: "analytics_slide",
          tabs: [
            {
              id: "ode-specs",
              label: "System Specs",
              kind: "metrics",
              stats: [
                { label: "Coupled Equations", value: "6 ODEs", note: "G, I, D, B, HDL & LDL", accent: true },
                { label: "Kinetic Parameters", value: "12 Rates", note: "Optimized via SciPy minimize" },
                { label: "System Stability", value: "6/6 Stable", note: "All eigenvalues strictly < 0", accent: true },
                { label: "Synthetic Recovery", value: "< 0.1% Err", note: "Exact parameter fit on reference curve" },
              ],
            },
            {
              id: "ode-realism",
              label: "Simulation Reality",
              kind: "bars",
              caption: "Comparing synthetic benchmark fit vs. single-visit clinical snapshot challenges",
              rows: [
                { name: "Theoretical System Equilibrium", primary: "Mathematically Stable", secondary: "6 negative Jacobian eigenvalues", percent: 95, accent: true },
                { name: "Synthetic Curve Parameter Fit", primary: "1.0000 vs 1.000", secondary: "Converged within < 0.1% error", percent: 94, accent: true },
                { name: "Single-Visit Row Fit Limitation", primary: "Cross-sectional limit", secondary: "Requires multi-visit time series", percent: 42 },
              ],
            },
          ],
        },
      },
      {
        id: "screening-accuracy",
        label: "03 / Screening Fit",
        title: "94.0% Classification Fit & Prediabetes Sensitivity Gap",
        description:
          "Separates Diabetic and Non-Diabetic profiles with high precision while highlighting lower recall on the small Prediabetes minority.",
        visual: {
          type: "analytics_slide",
          tabs: [
            {
              id: "class-f1-bars",
              label: "Per-Class F1 (%)",
              kind: "bars",
              caption: "Held-out test F1 score across clinical classes (n = 200 test split · 94.0% overall accuracy)",
              rows: [
                { name: "Diabetic Class (Y · 172 test stays)", primary: "97.0% F1", secondary: "97.0% precision · 97.0% recall", percent: 97, accent: true },
                { name: "Non-Diabetic Class (N · 21 stays)", primary: "83.0% F1", secondary: "76.0% precision · 90.0% recall", percent: 83, accent: true },
                { name: "Prediabetic Class (P · 6 stays)", primary: "44.0% F1", secondary: "67.0% precision · 33.0% recall", percent: 44 },
              ],
              note: "An earlier 40%-split check in the project report scored 90.5% overall accuracy with 15.0% Prediabetic F1.",
            },
            {
              id: "audit-kpis",
              label: "Summary Audit",
              kind: "metrics",
              stats: [
                { label: "Overall Accuracy", value: "94.0%", note: "Weighted F1: 94.0% (n = 200)", accent: true },
                { label: "Diabetic Catch Rate", value: "97.0%", note: "167 of 172 test cases" },
                { label: "Prediabetic Catch", value: "33.3%", note: "Minority class bottleneck", accent: true },
                { label: "Data Cleaning Fix", value: "Strip Strings", note: "Removed stray 'Y ' label duplicate" },
              ],
            },
          ],
        },
      },
    ],
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featuredOnHome);
export const getProjectBySlug = (slug: string) =>
  PROJECTS.find((p) => p.slug === slug);
export const getProjectsByCategory = (categoryId: CategoryId) =>
  PROJECTS.filter((p) => p.categoryId === categoryId);
