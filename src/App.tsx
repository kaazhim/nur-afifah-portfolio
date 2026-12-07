import React, { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { CommandPalette } from './components/CommandPalette';
import { LandingView } from './components/LandingView';
import { ProjectDialog } from './components/ProjectDialog';
import { ResumeDialog } from './components/ResumeDialog';
import { WelcomeView } from './components/WelcomeView';
import {
  PROFILE,
  type ProjectItem,
} from './data/portfolioData';

type PageView = 'welcome' | 'landing';

function getInitialView(): PageView {
  if (typeof window === 'undefined') return 'welcome';
  const hash = window.location.hash;
  if (hash && hash !== '#welcome') {
    return 'landing';
  }
  return 'welcome';
}

function buildPlainTextResume(): string {
  return [
    'NUR AFIFAH BINTI ZULKAFLI@ZALKAFLI',
    'Statistics | Data Analyst | Business Analyst',
    `Serdang, Selangor | ${PROFILE.email} | ${PROFILE.linkedinUrl}`,
    '',
    'CAREER OBJECTIVE',
    'Detail-oriented final-year Statistics student from Universiti Putra Malaysia (UPM) aiming to secure an internship as a Data Analyst where analytical and problem-solving skills can be utilized to interpret complex datasets, identify trends, and provide actionable recommendations that enhance business decision-making.',
    '',
    'EDUCATION',
    '- Universiti Putra Malaysia (UPM) | Bachelor of Science in Statistics (Hons.) | CGPA: 3.45 | July 2024 – July 2027',
    '- Centre of Foundation Studies in Science, Universiti Putra Malaysia | Foundation in Agricultural Science | CGPA: 3.85 | 2022 – 2023',
    '- Sekolah Menengah Sains Tuanku Jaafar | SPM: 2A+, 5A, 2A- | 2017 – 2021',
    '',
    'CORE STRENGTHS',
    'R Programming | R Shiny | Python (Jupyter) | XGBoost | Power BI | SQL | Tableau | Excel | SPSS | Regression | Forecasting | Spatial Analysis | Modelling | Financial Mathematics | SAS',
    '',
    'WORK EXPERIENCE',
    'Event Crew – Cashier (Part-Time) | Sept 2025 – Present',
    "Watson's Personal Care Stores Sdn. Bhd. (Watsons)",
    '  * Financial Reconciliation: Managed the POS terminal, processing nearly a hundred transactions daily while ensuring 100% accuracy in cash, e-wallet, and credit card reconciliation at the end of each shift.',
    '  * Inventory Auditing: Assisted supervisors in handling stock counts and asset reconciliation during the event dismantle day.',
    '  * Data Integrity: Maintained meticulous records of product returns, item exchanges, and promotional discounts to ensure clean sales data for the backend management team.',
    '',
    'Sales Promoter (Part-Time) | Dec 2025 – Present',
    'Skintific Malaysia (My Fimidea Network Technology Sdn. Bhd.)',
    '  * Performance Tracking: Handled daily sales transactions and tracked revenue metrics, consistently achieving or exceeding personal daily sales targets.',
    '  * Consumer Insight: Analyzed customer preferences and purchasing objections on the spot to tailor product pitches, gaining direct insight into customer buying patterns.',
    '  * Reporting: Compiled simple end-of-day sales, inventory reports, and customer counts for team supervisors to help evaluate the financial performance of the event campaign.',
    '',
    'LEADERSHIP & INVOLVEMENT',
    '- Participant – Malaysia Data Innovation Talent (MDIT) Datathon 2026: Global Challenge | Nov 2026 | Byte Me Analytics, Universiti Putra Malaysia',
    '  * Co-developed PriceShield MY (SDG 9), auditing 172,214 official KPDN PriceCatcher records across 145 Selangor premises and deploying an interactive R Shiny decision-support dashboard.',
    '- Protocol Committee – Malam Apresiasi Semai Budi (MASEB) | Stage Usher (Second Year) | Stage Manager (Third Year)',
    '  * Assisted with stage protocols, guided participants and VIPs, and supported the smooth flow of the formal dinner programme.',
    '- Participant – Seminar Visualisasi Data: An Introduction to Power BI | 20 June 2026 | Department of Mathematics and Statistics',
    '  * Gained hands-on exposure to Microsoft Power BI, including data visualization, dashboard creation, and basic data calculations.',
    '- Participant – Data Challenge 5.0 | Feb 2026 – Mar 2026 | Organized by UKM Statistics Club',
    '  * Collaborated in a team research project titled "Broken Pipelines: Does Poverty Disrupt Education Completion and Drive Unemployment in Malaysia?"',
    '  * Explored the relationship between poverty, educational attainment, and unemployment in Malaysia through a statistics-focused research project.',
    '- Participant – Gen AI Prompt Engineering Workshop | 29 May 2026 | Organized by Cognizant Malaysia',
    '  * Gained practical understanding of prompt engineering techniques to improve AI-generated outputs.',
    '- President – Netball Championship Co-Curricular Programme | Jan 2024',
    '  * Led the planning, organization, and overall coordination of a netball championship as part of a university co-curricular programme.',
    '',
    'PROJECTS',
    '- PriceShield MY: Forecasting Essential Grocery Prices and Evaluating Smarter Shopping Decisions in Selangor | MDIT Datathon 2026 | Live Dashboard: https://afifahzulkafli.shinyapps.io/priceshield-my/',
    '  * Audited 172,214 KPDN PriceCatcher (OpenDOSM) records across 145 Selangor premises (Jan 2025 – Oct 2026) in Python (pandas, statsmodels, XGBoost) and deployed a six-module interactive R Shiny dashboard.',
    '  * Benchmarked Naive, SARIMA, and recursive XGBoost via a zero-leakage four-origin rolling backtest (105 matched days per staple) and evaluated 26,920 complete baskets across incremental travel-cost scenarios (RM 0 – RM 8).',
    '- Identifying and Analyzing Volatility Regimes in the USD/MYR Exchange Rate Using Markov-Switching Models | Final Year Project',
    '  * Applied Python, Monte Carlo simulation, and Markov-Switching Models to identify and analyze exchange rate volatility regimes using historical USD/MYR data.',
    '- Customer Churn Analysis Using Logistic Regression | Categorical Data Analysis | Group Project',
    '  * Analyzed telecommunications customer data using R, applying Chi-square tests, odds ratios, relative risk, and binary logistic regression to identify factors associated with customer churn.',
    "- Forecasting Malaysia's Consumer Price Index (CPI) | Time Series Analysis | Group Project",
    '  * Analyzed 309 monthly CPI observations from 2000 to 2025, comparing ARIMA, SARIMA, ETS, NNAR, and regression forecasting models.',
    '- Mental Health and Academic Performance Analysis Using SAS | Applications of Selected Statistical Packages | Group Project',
    "  * Utilized SAS and two-way ANOVA to examine relationships between students' CGPA, depression, study stress, and study hours through descriptive statistics, correlation analysis, and regression modelling.",
    '',
    'REFERENCES',
    '- Dr. Hani Syahida binti Zulkafli | UPM Statistics Lecturer (Contact details available upon request)',
    '- Ahmad Farhan | Watsons Event Supervisor (Contact details available upon request)',
  ].join('\n');
}

export const App: React.FC = () => {
  const [view, setView] = useState<PageView>(getInitialView);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [announcement, setAnnouncement] = useState('');

  const welcomeHeadingRef = useRef<HTMLHeadingElement | null>(null);
  const landingHeadingRef = useRef<HTMLHeadingElement | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    document.title =
      view === 'welcome'
        ? `Welcome | ${PROFILE.displayName} — Statistics & Data Analyst`
        : `${PROFILE.displayName} — Statistics & Data Analyst Portfolio`;
  }, [view]);

  useEffect(() => {
    const onGlobalKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onGlobalKey);
    return () => {
      window.removeEventListener('keydown', onGlobalKey);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const announce = useCallback((message: string) => {
    setAnnouncement('');
    window.setTimeout(() => setAnnouncement(message), 40);
  }, []);

  const switchView = useCallback((nextView: PageView, sectionHash?: string) => {
    const applyDomUpdate = () => {
      flushSync(() => {
        setView(nextView);
      });
      if (nextView === 'landing' && sectionHash) {
        const targetEl = document.querySelector<HTMLElement>(sectionHash);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'auto', block: 'start' });
        }
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };

    const afterTransition = () => {
      if (nextView === 'landing') {
        if (sectionHash) {
          window.history.replaceState(null, '', sectionHash);
          const targetEl = document.querySelector<HTMLElement>(sectionHash);
          if (targetEl) {
            targetEl.scrollIntoView({ behavior: 'auto', block: 'start' });
            return;
          }
        } else {
          window.history.replaceState(null, '', '#portfolio');
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
        landingHeadingRef.current?.focus();
      } else {
        window.history.replaceState(null, '', '#welcome');
        window.scrollTo({ top: 0, behavior: 'auto' });
        welcomeHeadingRef.current?.focus();
      }
    };

    if (typeof document.startViewTransition !== 'function') {
      applyDomUpdate();
      afterTransition();
      return;
    }

    const transition = document.startViewTransition(applyDomUpdate);
    transition.finished.finally(afterTransition);
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setEmailCopied(true);
      announce(`Copied ${PROFILE.email} to clipboard.`);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setEmailCopied(false), 2600);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
      announce(`Opened email link for ${PROFILE.email}.`);
    }
  }, [announce]);

  const handleDownloadResume = useCallback(() => {
    const text = buildPlainTextResume();
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Nur_Afifah_Data_Analyst_Resume.txt';
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    announce('Downloaded privacy-safe plain-text resume.');
  }, [announce]);

  const handleJumpSection = useCallback(
    (hash: string) => {
      if (view !== 'landing') {
        switchView('landing', hash);
        return;
      }
      const target = document.querySelector<HTMLElement>(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    },
    [view, switchView]
  );

  return (
    <>
      {view === 'welcome' ? (
        <WelcomeView
          onEnterPortfolio={(sectionHash) => switchView('landing', sectionHash)}
          onOpenResume={() => setResumeOpen(true)}
          headingRef={welcomeHeadingRef}
        />
      ) : (
        <LandingView
          onReturnWelcome={() => switchView('welcome')}
          onSelectProject={(project) => setSelectedProject(project)}
          onOpenResume={() => setResumeOpen(true)}
          onOpenSearch={() => setSearchOpen(true)}
          onCopyEmail={handleCopyEmail}
          emailCopied={emailCopied}
          onAnnounce={announce}
          headingRef={landingHeadingRef}
        />
      )}

      <ProjectDialog
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <ResumeDialog
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
        onCopyEmail={handleCopyEmail}
        onDownloadResume={handleDownloadResume}
      />

      <CommandPalette
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectProject={(project) => {
          if (view !== 'landing') switchView('landing', '#projects');
          setSelectedProject(project);
        }}
        onOpenResume={() => setResumeOpen(true)}
        onDownloadResume={handleDownloadResume}
        onCopyEmail={handleCopyEmail}
        onReturnWelcome={() => switchView('welcome')}
        onJumpSection={handleJumpSection}
      />

      {/* Centralized polite live region for non-visible announcements */}
      <div className="visually-hidden" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>
    </>
  );
};

export default App;
