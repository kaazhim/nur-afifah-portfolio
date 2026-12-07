export interface StarBreakdown {
  situation: string;
  task: string;
  action: string;
  result: string;
}

export interface AboutChapter {
  id: string;
  number: string;
  tabLabel: string;
  eyebrow: string;
  headline: string;
  body: string;
  metricValue: string;
  metricLabel: string;
  flowerAccent: 'lily-stargazer' | 'lily-pastel-trio' | 'lily-velvet-wine';
}

export interface EducationItem {
  institution: string;
  program: string;
  result: string;
  period: string;
  badgeCode: string;
  lang?: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  badgeCode: string;
  location?: string;
  summary: string;
  star: StarBreakdown;
  highlights: { label: string; detail: string }[];
}

export interface InvolvementItem {
  title: string;
  organization: string;
  period: string;
  badgeCode: string;
  roleNote?: string;
  lang?: string;
  description: string;
}

export type SkillCategory = 'Programming & Query' | 'BI & Visualization' | 'Statistical Methods';

export type SkillLogoId =
  | 'r'
  | 'python'
  | 'sql'
  | 'sas'
  | 'spss'
  | 'powerbi'
  | 'tableau'
  | 'excel'
  | 'regression'
  | 'forecasting'
  | 'spatial'
  | 'finance';

export interface SkillItem {
  name: string;
  category: SkillCategory;
  note: string;
  logo: SkillLogoId;
}

export interface ApproachStep {
  number: string;
  title: string;
  subtitle: string;
  summary: string;
  practices: string[];
  toolsUsed: string[];
  deliverable: string;
}

export type ProjectChartType = 'priceshield' | 'volatility' | 'cpi' | 'churn' | 'anova';

export interface ProjectItem {
  id: string;
  title: string;
  shortTitle: string;
  context: string;
  yearTag: string;
  tools: string[];
  summary: string;
  star: StarBreakdown;
  objective: string;
  methodology: string[];
  keyFindings: string[];
  chartType: ProjectChartType;
  chartTitle: string;
  chartCaption: string;
  chartNote: string;
  liveRepoOrReportUrl?: string;
}

export const PROFILE = {
  displayName: 'Nur Afifah',
  fullName: 'Nur Afifah Binti Zulkafli@Zalkafli',
  headline: 'Statistics, data analysis, and grounded business insight.',
  welcomeGreeting: 'Welcome to the portfolio of',
  welcomeIntro:
    'Final-year B.Sc. Statistics (Hons.) student at Universiti Putra Malaysia, turning complex economic, behavioural, and operational datasets into clear decisions.',
  tagline: 'Statistics · Data Analyst · Business Analyst',
  availability: 'Seeking a Data Analyst Internship',
  location: 'Serdang, Selangor, Malaysia',
  email: 'nurafifahzulkafli2503@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/nur-afifah-615436430',
  portraitUrl: '/portrait.jpg' as string | null,
  headshotUrl: '/portrait-headshot.jpg' as string | null,
  objective:
    'Detail-oriented final-year Statistics student at Universiti Putra Malaysia (UPM) seeking a Data Analyst internship where rigorous statistical modelling, clean data stewardship, and visual storytelling support practical business decisions.',
  aboutLeadStatement:
    'A final-year Statistics student who genuinely enjoys turning messy real-world datasets into clear, dependable decisions.',
  aboutParagraphs: [
    'I am Nur Afifah Binti Zulkafli@Zalkafli, an undergraduate pursuing a Bachelor of Science in Statistics (Honours) at Universiti Putra Malaysia in Serdang, Selangor.',
    'My academic work centres on quantitative modelling—from Markov-Switching volatility regimes on USD/MYR exchange rates and 25-year Consumer Price Index forecasting to logistic regression churn studies and SAS factorial analysis. Alongside university research, part-time event retail roles have trained me to reconcile daily transactions accurately, audit inventory cleanly, and translate real customer feedback into concise supervisor reports.',
  ],
  quickFacts: [
    { label: 'B.Sc. Statistics (Hons.)', value: 'CGPA 3.45', sub: 'UPM · 2024–2027' },
    { label: 'Foundation in Agricultural Science', value: 'CGPA 3.85', sub: 'ASPer UPM · 2022–2023' },
    { label: 'Core analytical stack', value: 'R · Python · SQL', sub: 'Power BI · Tableau · SAS' },
  ],
};

/**
 * Oatside-inspired modular story chapters for the interactive About Me section.
 * Grounded 100% in Nur Afifah's real academic & work journey.
 */
export const ABOUT_CHAPTERS: AboutChapter[] = [
  {
    id: 'origin',
    number: '01',
    tabLabel: 'Who I am',
    eyebrow: 'Chapter 01 · Serdang, Selangor',
    headline: 'Curiosity first, spreadsheets second.',
    body:
      'I am Nur Afifah Binti Zulkafli@Zalkafli, a final-year B.Sc. Statistics (Hons.) student at Universiti Putra Malaysia. I like asking why patterns move—whether it is a sudden jump in USD/MYR currency volatility, 25 years of Malaysian inflation, or why certain customers quietly stop renewing.',
    metricValue: 'UPM',
    metricLabel: 'B.Sc. Statistics (Hons.) · CGPA 3.45',
    flowerAccent: 'lily-stargazer',
  },
  {
    id: 'craft',
    number: '02',
    tabLabel: 'How I work',
    eyebrow: 'Chapter 02 · Rigour meets clarity',
    headline: 'Clean data beats loud guesswork every time.',
    body:
      'Between university projects in Python, R, SAS, and SQL and working busy event shifts at Watsons and Skintific, I learned both sides of analytics: building sound models on paper, and reconciling nearly a hundred real transactions a day with 100% end-of-shift accuracy.',
    metricValue: '100%',
    metricLabel: 'Shift reconciliation accuracy across cash, e-wallet & card',
    flowerAccent: 'lily-pastel-trio',
  },
  {
    id: 'next',
    number: '03',
    tabLabel: 'What comes next',
    eyebrow: 'Chapter 03 · Open for internship',
    headline: 'Ready to help a real analytics team ship clarity.',
    body:
      'From leading university event protocols as MASEB Stage Manager to shipping a live R Shiny grocery forecasting app for MDIT Datathon 2026 and collaborating on UKM Data Challenge 5.0, I thrive in collaborative teams. I am currently looking for a Data Analyst or Business Analyst internship in Malaysia where careful statistical thinking turns into practical business action.',
    metricValue: '3.85',
    metricLabel: 'Foundation CGPA (ASPer UPM) · 5 full analytical studies',
    flowerAccent: 'lily-velvet-wine',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: 'Universiti Putra Malaysia (UPM)',
    program: 'Bachelor of Science in Statistics (Hons.)',
    result: 'CGPA 3.45',
    period: 'July 2024 – July 2027',
    badgeCode: 'UPM',
  },
  {
    institution: 'Centre of Foundation Studies in Science, UPM',
    program: 'Foundation in Agricultural Science',
    result: 'CGPA 3.85',
    period: '2022 – 2023',
    badgeCode: 'ASP',
  },
  {
    institution: 'Sekolah Menengah Sains Tuanku Jaafar',
    program: 'Sijil Pelajaran Malaysia (SPM)',
    result: '2A+, 5A, 2A-',
    period: '2017 – 2021',
    badgeCode: 'STJ',
    lang: 'ms',
  },
];

export const SKILLS: SkillItem[] = [
  {
    name: 'R Programming & Shiny',
    category: 'Programming & Query',
    note: 'Interactive R Shiny web deployment (PriceShield MY), logistic regression, Chi-square tests, and time-series modelling.',
    logo: 'r',
  },
  {
    name: 'Python (Jupyter)',
    category: 'Programming & Query',
    note: 'pandas, statsmodels, XGBoost, Monte Carlo simulations, Markov-Switching models, and leakage-tested backtests.',
    logo: 'python',
  },
  {
    name: 'SQL',
    category: 'Programming & Query',
    note: 'Relational querying, structured filtering, joins, and clean analytical table preparation.',
    logo: 'sql',
  },
  {
    name: 'SAS',
    category: 'Programming & Query',
    note: 'Two-way ANOVA, correlation analysis, and formal statistical package workflows.',
    logo: 'sas',
  },
  {
    name: 'SPSS',
    category: 'Programming & Query',
    note: 'Descriptive summaries, hypothesis testing, and behavioural dataset diagnostics.',
    logo: 'spss',
  },
  {
    name: 'Power BI',
    category: 'BI & Visualization',
    note: 'Interactive KPI dashboards, visual narratives, and calculated business measures.',
    logo: 'powerbi',
  },
  {
    name: 'Tableau',
    category: 'BI & Visualization',
    note: 'Exploratory charts and executive-ready visual reporting.',
    logo: 'tableau',
  },
  {
    name: 'Microsoft Excel',
    category: 'BI & Visualization',
    note: 'Reconciliation sheets, daily sales tracking, pivot summaries, and data validation.',
    logo: 'excel',
  },
  {
    name: 'Regression & Modelling',
    category: 'Statistical Methods',
    note: 'Binary logistic regression, odds ratios, linear models, and diagnostics.',
    logo: 'regression',
  },
  {
    name: 'Time-Series Forecasting',
    category: 'Statistical Methods',
    note: 'ARIMA, SARIMA, ETS, NNAR, and out-of-sample model comparison.',
    logo: 'forecasting',
  },
  {
    name: 'Spatial Analysis',
    category: 'Statistical Methods',
    note: 'Geographic pattern examination and location-linked quantitative reasoning.',
    logo: 'spatial',
  },
  {
    name: 'Financial Mathematics',
    category: 'Statistical Methods',
    note: 'Exchange-rate volatility regimes, risk structure, and quantitative finance foundations.',
    logo: 'finance',
  },
];

export const APPROACH_STEPS: ApproachStep[] = [
  {
    number: '01',
    title: 'Frame the question',
    subtitle: 'Anchor every analysis to a concrete decision',
    summary:
      'Before opening a script or dashboard, I clarify what decision needs to be made, which variables truly matter, and how uncertainty should be communicated.',
    practices: [
      'Translate broad prompts—such as customer churn or exchange-rate instability—into testable statistical hypotheses.',
      'Define target metrics, time horizons, and comparison baselines upfront.',
    ],
    toolsUsed: ['Study design', 'Hypothesis framing', 'Domain research'],
    deliverable: 'Clear problem brief & measurable analytical criteria',
  },
  {
    number: '02',
    title: 'Audit and reconcile data',
    subtitle: 'Clean records come before clever models',
    summary:
      'Whether reconciling daily POS transactions or preparing 309 monthly economic observations, I verify completeness, unit consistency, and edge cases first.',
    practices: [
      'Check missing values, promotional adjustments, outliers, and structural breaks.',
      'Document cleaning rules transparently so backend teams and stakeholders can trust every number.',
    ],
    toolsUsed: ['SQL', 'Excel', 'Python (Jupyter)', 'R'],
    deliverable: 'Audited dataset with reproducible preparation notes',
  },
  {
    number: '03',
    title: 'Model and compare rigorously',
    subtitle: 'Test competing methods instead of trusting a single fit',
    summary:
      'I benchmark multiple statistical families—such as ARIMA vs. SARIMA vs. ETS vs. NNAR, or regime-switching simulations—and check model assumptions carefully.',
    practices: [
      'Evaluate effect sizes, confidence intervals, odds ratios, and out-of-sample error.',
      'Verify statistical assumptions via residual checks, ANOVA interaction diagnostics, and Chi-square tests.',
    ],
    toolsUsed: ['R Programming', 'Python', 'SAS', 'SPSS'],
    deliverable: 'Validated model comparison with clear assumptions',
  },
  {
    number: '04',
    title: 'Communicate for action',
    subtitle: 'Distil statistical output into plain, readable insight',
    summary:
      'Statistics only create value when non-technical readers can act on them. I present focused charts, clear trade-offs, and practical next steps.',
    practices: [
      'Choose direct visual encodings—bar/dot plots for comparisons, clean trajectories for time series.',
      'Highlight key takeaways and limitations upfront for managers and campaign leads.',
    ],
    toolsUsed: ['Power BI', 'Tableau', 'Executive summaries'],
    deliverable: 'Decision-ready report or interactive dashboard',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'priceshield-my',
    title: 'PriceShield MY: Forecasting Essential Grocery Prices and Evaluating Smarter Shopping Decisions in Selangor',
    shortTitle: 'PriceShield MY — Selangor Grocery Forecasting & R Shiny App',
    context: 'MDIT Datathon 2026: Global Challenge · Byte Me Analytics · UPM',
    yearTag: 'Live R Shiny App · 172,214 Records',
    tools: ['R Shiny', 'Python (Jupyter)', 'SARIMA', 'XGBoost', 'OpenDOSM / KPDN', 'Chronological Backtesting'],
    summary:
      'Built and deployed a public R Shiny decision-support app backed by a zero-leakage Python forecasting pipeline across 172,214 official KPDN PriceCatcher records from 145 Selangor premises.',
    star: {
      situation:
        'Essential grocery prices across Selangor vary sharply by date, product, and store, yet raw official price tables do not tell households whether short-term forecasts are dependable or if switching stores still saves money after extra travel costs.',
      task:
        'Audit 188,812 KPDN PriceCatcher records (Jan 2025 – Oct 2026), run an independent leakage-free forecasting benchmark for four staples, quantify complete-basket savings under travel-cost scenarios, and deploy an interactive public dashboard.',
      action:
        'Joined and audited 172,214 valid four-product records across 145 Selangor premises in Python (pandas, statsmodels, XGBoost), benchmarked Naive, SARIMA, and recursive XGBoost across four chronological 30-day origins (105 matched days per item; verified with a 316-row mutation check yielding RM 0.00 leakage), evaluated 26,920 complete baskets across RM 0–RM 8 travel assumptions, and shipped a 6-module R Shiny app.',
      result:
        'Demonstrated that simpler models outperformed recursive XGBoost (Naive led for chicken RM 0.1533 and onion RM 0.1151 MAE; SARIMA led for Grade C eggs RM 0.5681 and sawi RM 0.8411), quantified a RM 2.91 median gross basket advantage that drops from 69.93% positive net advantage at RM 2 travel cost to 12.26% at RM 5, and launched the live app at afifahzulkafli.shinyapps.io/priceshield-my.',
    },
    objective:
      'Combine official KPDN PriceCatcher open data with chronologically validated forecasting and transparent complete-basket cost comparisons so Selangor shoppers can weigh store-switching decisions realistically.',
    methodology: [
      'Audited 188,812 OpenDOSM PriceCatcher records into 172,214 zero-duplicate records across 145 Selangor premises (612 observed days of 669) for standard chicken (1 kg), yellow onion (1 kg), Grade C eggs (tray of 30), and sawi hijau (1 kg).',
      'Evaluated Naive, training-AIC-selected SARIMA, and past-only recursive XGBoost across four 30-day rolling origins (Jun–Sep 2026, 105 matched target dates with ≥20 reporting premises) and passed a 316-row post-origin mutation test (RM 0.00 difference across 720 predictions).',
      'Constructed 26,920 complete four-item store-date baskets across 5,244 district-date groups, stress-testing net price advantage across RM 0–RM 8 travel costs and flagged-price exclusion before deploying a six-section R Shiny dashboard.',
    ],
    keyFindings: [
      'Model complexity did not guarantee lower error: Naive achieved the lowest MAE on chicken (RM 0.1533) and yellow onion (RM 0.1151), while SARIMA led on Grade C eggs (RM 0.5681) and sawi hijau (RM 0.8411).',
      'Median gross basket advantage was RM 2.91 per four-item basket, but assumed travel costs sharply eroded gains—positive net advantage fell from 69.93% at RM 2 to 47.92% at RM 3 and 12.26% at RM 5.',
      'Strict separation between observed historical prices, rolling backtests, and fixed-origin planning forecasts prevented overstated savings claims inside the live R Shiny app.',
    ],
    chartType: 'priceshield',
    chartTitle: 'Empirical Backtest MAE & Basket Travel-Cost Sensitivity (Verified MDIT 2026 Data)',
    chartCaption:
      'Switch between the 4-origin rolling MAE comparison (105 matched days/product) and complete-basket travel-cost sensitivity (5,244 district-date groups, 26,920 baskets).',
    chartNote:
      'Verified empirical outputs from the Byte Me Analytics MDIT Datathon 2026 submission (KPDN PriceCatcher via OpenDOSM, 1 Jan 2025 – 31 Oct 2026). Explore the full six-module dashboard live on shinyapps.io.',
    liveRepoOrReportUrl: 'https://afifahzulkafli.shinyapps.io/priceshield-my/',
  },
  {
    id: 'usd-myr-volatility',
    title: 'Identifying and Analyzing Volatility Regimes in the USD/MYR Exchange Rate Using Markov-Switching Models',
    shortTitle: 'USD/MYR Exchange Rate Volatility Regimes',
    context: 'Final Year Project · Universiti Putra Malaysia',
    yearTag: 'Final Year Project',
    tools: ['Python (Jupyter)', 'Markov-Switching Models', 'Monte Carlo Simulation', 'Financial Mathematics'],
    summary:
      'Modelled shifts between calm and turbulent volatility regimes in historical USD/MYR exchange-rate data using Markov-Switching specifications and Monte Carlo simulation.',
    star: {
      situation:
        'Exchange rates like USD/MYR experience sudden transitions between calm stability and macroeconomic stress, which standard constant-variance models overlook.',
      task:
        'Identify distinct low-volatility and high-volatility regimes in historical USD/MYR exchange-rate movements and evaluate how long turbulent states persist.',
      action:
        'Prepared historical USD/MYR return series in Python (Jupyter), estimated Markov-Switching regime models with transition probabilities, and ran Monte Carlo simulations to stress-test volatility paths.',
      result:
        'Delivered a structured two-regime currency risk framework that isolates abrupt market turbulence more cleanly than single-regime baselines and quantifies expected regime persistence.',
    },
    objective:
      'Standard constant-variance models miss sudden periods of currency stress. This final year project investigates how the USD/MYR exchange rate transitions between low-volatility and high-volatility regimes over time.',
    methodology: [
      'Prepared historical USD/MYR return series in Python (Jupyter) to examine volatility clustering and tail behaviour.',
      'Estimated regime-switching parameters via Markov-Switching models to separate calm vs. turbulent market states and quantify transition probabilities.',
      'Ran Monte Carlo simulations to stress-test regime persistence and inspect simulated volatility paths under varying market conditions.',
    ],
    keyFindings: [
      'Distinct low-volatility and high-volatility states capture abrupt macroeconomic shocks more cleanly than single-regime models.',
      'Regime probability curves highlight stress episodes early, offering a structured lens for currency risk monitoring.',
      'Monte Carlo paths verify stability and quantify how long elevated volatility regimes typically persist once triggered.',
    ],
    chartType: 'volatility',
    chartTitle: 'Smoothed High-Volatility Regime Probability (Illustrative Model Output)',
    chartCaption:
      'Regime-switching probability separates calm exchange-rate periods (Regime 1) from stress clusters (Regime 2) across a multi-year USD/MYR window.',
    chartNote:
      'Visual summary structured around the Python Markov-Switching methodology; complete empirical notebooks and thesis outputs are available upon request.',
  },
  {
    id: 'malaysia-cpi-forecasting',
    title: "Forecasting Malaysia's Consumer Price Index (CPI)",
    shortTitle: "Forecasting Malaysia's Consumer Price Index",
    context: 'Time Series Analysis · Group Project',
    yearTag: '309 Monthly Observations',
    tools: ['Time Series Analysis', 'ARIMA', 'SARIMA', 'ETS', 'NNAR', 'Regression'],
    summary:
      'Evaluated 309 monthly Malaysian CPI observations spanning 2000 to 2025, benchmarking five statistical and neural forecasting families head-to-head.',
    star: {
      situation:
        'Reliable inflation forecasts support pricing and policy decisions, yet 25 years of Malaysian CPI data combine steady trend momentum with periodic macroeconomic shifts.',
      task:
        'Compare five competing econometric, smoothing, and neural time-series models across 309 monthly observations (2000–2025) to find the most dependable forecasting specification.',
      action:
        'Audited the 309-month CPI series for stationarity, trend, and seasonality, then fitted and benchmarked ARIMA, SARIMA, ETS, NNAR, and Regression models on accuracy and stability.',
      result:
        'Produced a clear five-model accuracy comparison showing how trend-aware classical models trade off interpretability against NNAR flexibility across long-run inflation horizons.',
    },
    objective:
      'Compare classical econometric models against exponential smoothing and neural autoregression to identify the most reliable forecasting approach for Malaysia’s long-run Consumer Price Index.',
    methodology: [
      'Compiled and inspected 309 monthly CPI observations from 2000 through 2025 for trend, seasonality, and stationarity.',
      'Fitted five competing forecasting approaches: ARIMA, seasonal ARIMA (SARIMA), Error-Trend-Seasonal (ETS), Neural Network Autoregression (NNAR), and Regression.',
      'Compared model fit and forecast accuracy across error metrics to assess bias, responsiveness, and long-horizon stability.',
    ],
    keyFindings: [
      'Capturing smooth trend momentum alongside modest seasonal structure significantly improves forecast stability across 25 years of CPI data.',
      'Benchmarking classical linear models against NNAR clarifies the practical trade-off between interpretability and nonlinear flexibility.',
      'Transparent multi-model comparison guards against relying on a single specification during inflation shifts.',
    ],
    chartType: 'cpi',
    chartTitle: '25-Year CPI Trajectory & Model Forecast Benchmark (Illustrative Preview)',
    chartCaption:
      'Toggle between ARIMA, SARIMA, ETS, NNAR, and Regression to inspect how each candidate model tracks recent CPI movement.',
    chartNote:
      'Visual summary illustrating the 2000–2025 (n = 309) five-model benchmark design; full empirical tables and scripts are available upon request.',
  },
  {
    id: 'customer-churn-logistic',
    title: 'Customer Churn Analysis Using Logistic Regression',
    shortTitle: 'Telecommunications Customer Churn Analysis',
    context: 'Categorical Data Analysis · Group Project',
    yearTag: 'Categorical Data Analysis',
    tools: ['R Programming', 'Binary Logistic Regression', 'Chi-Square Tests', 'Odds Ratios', 'Relative Risk'],
    summary:
      'Analyzed telecommunications subscriber records in R using Chi-square tests, relative risk, odds ratios, and binary logistic regression to pinpoint churn drivers.',
    star: {
      situation:
        'Telecommunications providers face recurring revenue loss from subscriber churn, and surface-level metrics often confuse correlated symptoms with true cancellation drivers.',
      task:
        'Isolate statistically significant customer and service attributes linked to churn and express their impact on an intuitive scale for retention teams.',
      action:
        'Screened categorical variables in R using Pearson Chi-square tests, computed relative risk and odds ratios, and estimated a multivariable binary logistic regression model.',
      result:
        'Delivered adjusted odds ratios highlighting elevated churn segments (such as short-tenure and flexible-contract subscribers) so retention outreach can focus where impact is highest.',
    },
    objective:
      'Determine which customer attributes and service characteristics significantly elevate the likelihood of subscriber cancellation so retention teams can prioritise outreach.',
    methodology: [
      'Conducted contingency-table screening in R using Pearson Chi-square tests to establish statistically meaningful associations with churn.',
      'Quantified risk magnitudes via relative risk and odds ratios to separate strong retention levers from weak signals.',
      'Built a multivariable binary logistic regression model to estimate adjusted churn odds while controlling for overlapping customer traits.',
    ],
    keyFindings: [
      'Odds ratios provide an intuitive business scale—making it clear to retention managers which customer segments face elevated churn risk.',
      'Short-tenure and flexible month-to-month contracts typically carry substantially higher churn odds than long-term commitments.',
      'Combining hypothesis screening with adjusted logistic regression avoids mistaking correlated symptoms for primary churn drivers.',
    ],
    chartType: 'churn',
    chartTitle: 'Adjusted Odds Ratios for Customer Churn Factors (Illustrative Forest Plot)',
    chartCaption:
      'Factors right of the 1.0 reference line increase churn odds; factors to the left are protective retention signals (dot = odds ratio, horizontal bar = 95% confidence interval).',
    chartNote:
      'Visual forest plot summarizing the R logistic regression and odds-ratio framework; full R scripts and diagnostic outputs are available upon request.',
  },
  {
    id: 'mental-health-sas-anova',
    title: 'Mental Health and Academic Performance Analysis Using SAS',
    shortTitle: 'Mental Health & Academic Performance in SAS',
    context: 'Applications of Selected Statistical Packages · Group Project',
    yearTag: 'Two-Way ANOVA · SAS',
    tools: ['SAS', 'Two-Way ANOVA', 'Correlation Analysis', 'Regression Modelling', 'Descriptive Statistics'],
    summary:
      'Used SAS and two-way ANOVA alongside correlation and regression modelling to examine how study stress, depression indicators, and study hours relate to student CGPA.',
    star: {
      situation:
        'Academic performance in university rarely depends on study time alone—student stress levels, mental well-being, and weekly study habits interact simultaneously.',
      task:
        'Test both individual main effects and combined interaction effects connecting depression indicators, study stress, and weekly study hours to student CGPA.',
      action:
        'Ran descriptive summaries and correlation matrices in SAS, performed two-way ANOVA across stress and study-hour groups, and paired factorial findings with regression checks.',
      result:
        'Produced an assumption-checked statistical profile showing how structured weekly study habits paired with manageable stress align with stronger academic outcomes.',
    },
    objective:
      'Explore both main effects and interaction effects among psychological well-being, study stress, weekly study hours, and academic performance (CGPA) in university students.',
    methodology: [
      'Generated descriptive summaries and correlation matrices in SAS to map baseline distributions across CGPA, depression, study stress, and study hours.',
      'Applied two-way ANOVA to evaluate whether study stress and study-hour habits independently affect CGPA or interact with one another.',
      'Complemented factorial testing with regression modelling to examine continuous relationships and verify variance assumptions.',
    ],
    keyFindings: [
      'Factorial two-way ANOVA reveals how academic outcomes shift across combinations of stress intensity and weekly study discipline rather than looking at one variable in isolation.',
      'Moderate, structured study hours paired with manageable stress consistently align with stronger academic outcomes.',
      'Combining descriptive summaries, correlation checks, and ANOVA provides a complete picture suitable for student welfare planning.',
    ],
    chartType: 'anova',
    chartTitle: 'Mean CGPA Across Study Stress & Weekly Study Hours (Illustrative Interaction Plot)',
    chartCaption:
      'Compare how mean CGPA responds across low, moderate, and high study stress levels under different weekly study-hour groups.',
    chartNote:
      'Visual interaction profile illustrating the SAS two-way ANOVA structure; complete SAS code and output summaries are available upon request.',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Sales Promoter (Part-Time)',
    organization: 'Skintific Malaysia (My Fimidea Network Technology Sdn. Bhd.)',
    period: 'Dec 2025 – Present',
    badgeCode: 'SK',
    summary:
      'Tracked live campaign revenue metrics, interpreted buyer preferences in real time, and compiled structured end-of-day sales reports for supervisors.',
    star: {
      situation:
        'High-traffic promotional retail events generate fast-moving customer buying patterns that supervisors need summarized accurately at the end of every shift.',
      task:
        'Handle live customer sales, hit daily personal revenue targets, and deliver structured daily sales, stock, and visitor summaries.',
      action:
        'Tracked daily transaction performance, observed buyer preferences and objections on the floor to tailor recommendations, and compiled clean end-of-day sales, inventory, and customer-count reports.',
      result:
        'Consistently met or exceeded personal daily sales targets while giving supervisors dependable campaign metrics for post-event review.',
    },
    highlights: [
      {
        label: 'Situation',
        detail:
          'High-traffic beauty retail campaigns demanded real-time sales monitoring and accurate end-of-day campaign visibility.',
      },
      {
        label: 'Task',
        detail:
          'Manage daily customer transactions against personal sales targets while capturing structured inventory and footfall summaries.',
      },
      {
        label: 'Action',
        detail:
          'Monitored live revenue metrics, observed shopper preferences and objections to refine recommendations, and compiled end-of-day sales, inventory, and customer-count reports.',
      },
      {
        label: 'Result',
        detail:
          'Consistently met or exceeded personal daily sales targets and supplied supervisors with clear campaign performance data.',
      },
    ],
  },
  {
    role: 'Event Crew — Cashier (Part-Time)',
    organization: "Watson's Personal Care Stores Sdn. Bhd. (Watsons)",
    period: 'Sept 2025 – Present',
    badgeCode: 'WT',
    summary:
      'Maintained 100% end-of-shift payment reconciliation accuracy across high-volume retail events while preserving clean backend sales and stock records.',
    star: {
      situation:
        'Busy Watsons pop-up retail events process nearly a hundred transactions per shift across cash, e-wallet, and credit cards alongside promotional discounts and exchanges.',
      task:
        'Operate the POS terminal reliably, balance every payment method at shift close, and protect backend sales and stock accuracy during event operations.',
      action:
        'Processed high-volume checkouts carefully, maintained meticulous logs of product returns, item exchanges, and promotional discounts, and assisted supervisors with physical stock counts during event dismantle.',
      result:
        'Achieved 100% end-of-shift financial reconciliation accuracy across all tenders and delivered clean, audit-ready sales data for backend management.',
    },
    highlights: [
      {
        label: 'Situation',
        detail:
          'High-volume Watsons retail events processed nearly a hundred daily transactions across mixed payment methods and promotional offers.',
      },
      {
        label: 'Task',
        detail:
          'Ensure zero-error shift reconciliation across cash, e-wallet, and card tenders while keeping backend sales and stock logs clean.',
      },
      {
        label: 'Action',
        detail:
          'Operated the POS terminal carefully, logged every return, exchange, and promotional discount, and supported supervisors with physical stock counts and asset reconciliation during event dismantle.',
      },
      {
        label: 'Result',
        detail:
          'Maintained 100% shift payment reconciliation accuracy and safeguarded clean sales records for backend reporting.',
      },
    ],
  },
];

export const INVOLVEMENTS: InvolvementItem[] = [
  {
    title: 'Participant — Malaysia Data Innovation Talent (MDIT) Datathon 2026: Global Challenge',
    organization: 'Byte Me Analytics · Universiti Putra Malaysia',
    period: 'Nov 2026',
    badgeCode: 'MDIT',
    description:
      'Co-authored PriceShield MY (SDG 9), auditing 172,214 KPDN PriceCatcher records across 145 Selangor premises, benchmarking Naive, SARIMA, and XGBoost with a zero-leakage rolling backtest, and deploying a live 6-module R Shiny dashboard.',
  },
  {
    title: 'Participant — Seminar Visualisasi Data: An Introduction to Power BI',
    organization: 'Department of Mathematics and Statistics, UPM',
    period: '20 June 2026',
    badgeCode: 'BI',
    lang: 'ms',
    description:
      'Completed hands-on Microsoft Power BI training covering visual storytelling, interactive dashboard layout, and calculated fields for business reporting.',
  },
  {
    title: 'Participant — Gen AI Prompt Engineering Workshop',
    organization: 'Cognizant Malaysia',
    period: '29 May 2026',
    badgeCode: 'CG',
    description:
      'Practised structured prompt design with industry mentors to improve analytical reliability and workflow speed in AI-assisted research.',
  },
  {
    title: 'Participant — Data Challenge 5.0',
    organization: 'UKM Statistics Club',
    period: 'Feb 2026 – Mar 2026',
    badgeCode: 'UKM',
    description:
      'Co-authored the statistical investigation "Broken Pipelines: Does Poverty Disrupt Education Completion and Drive Unemployment in Malaysia?" linking socioeconomic indicators.',
  },
  {
    title: 'Protocol Committee — Malam Apresiasi Semai Budi (MASEB)',
    organization: 'Universiti Putra Malaysia',
    period: 'Second & Third Year',
    badgeCode: 'MSB',
    roleNote: 'Stage Usher (Year 2) → Stage Manager (Year 3)',
    lang: 'ms',
    description:
      'Coordinated formal VIP stage protocols and earned promotion from Stage Usher to Stage Manager overseeing seamless ceremony execution.',
  },
  {
    title: 'President — Netball Championship Co-Curricular Programme',
    organization: 'Universiti Putra Malaysia',
    period: 'Jan 2024',
    badgeCode: 'UPM',
    description:
      'Directed tournament planning, scheduling, and team coordination as President, delivering an organized campus championship.',
  },
];
