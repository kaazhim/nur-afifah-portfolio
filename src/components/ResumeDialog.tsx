import React, { useEffect, useRef } from 'react';
import { PROFILE } from '../data/portfolioData';
import { CloseIcon, CopyIcon, DocumentIcon, PrintIcon } from './Icons';

interface ResumeDialogProps {
  open: boolean;
  onClose: () => void;
  onCopyEmail: () => void;
  onDownloadResume: () => void;
}

export const ResumeDialog: React.FC<ResumeDialogProps> = ({
  open,
  onClose,
  onCopyEmail,
  onDownloadResume,
}) => {
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Fallback for browsers without native <dialog closedby="any"> support
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  const handleCloseEvent = () => {
    if (dialogRef.current) {
      dialogRef.current.returnValue = '';
    }
    onClose();
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <dialog
      ref={dialogRef}
      className="editorial-dialog resume-modal-dialog"
      aria-labelledby="resume-dialog-title"
      onClose={handleCloseEvent}
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      <div className="dialog-header no-print">
        <div>
          <p className="dialog-context">Formal curriculum vitae</p>
          <h1 id="resume-dialog-title" className="dialog-title">
            Resume — {PROFILE.displayName}
          </h1>
        </div>
        <div className="resume-actions-bar">
          <button type="button" className="btn btn-primary k-icon-trigger" onClick={handlePrint}>
            <PrintIcon />
            <span>Print / Save PDF</span>
          </button>
          <button
            type="button"
            className="btn btn-secondary k-icon-trigger"
            onClick={onDownloadResume}
          >
            <DocumentIcon />
            <span>Download .txt</span>
          </button>
          <button
            type="button"
            className="icon-btn"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close resume dialog"
          >
            <CloseIcon />
          </button>
        </div>
      </div>

      <div className="dialog-body resume-modal-body">
        <article className="formal-cv-paper" aria-label="Formal resume of Nur Afifah Binti Zulkafli@Zalkafli">
          {/* Header */}
          <header className="formal-cv-header">
            <h2 className="formal-cv-name">NUR AFIFAH BINTI ZULKAFLI@ZALKAFLI</h2>
            <p className="formal-cv-tagline">Statistics | Data Analyst | Business Analyst</p>
            <p className="formal-cv-contact">
              <strong>Serdang, Selangor</strong>
              <span className="formal-cv-sep">|</span>
              <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
              <span className="formal-cv-sep">|</span>
              <a href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </p>
          </header>

          {/* Career Objective */}
          <section className="formal-cv-section">
            <h3 className="formal-cv-heading">CAREER OBJECTIVE</h3>
            <p className="formal-cv-paragraph">
              Detail-oriented <strong>final-year Statistics student</strong> from{' '}
              <strong>Universiti Putra Malaysia (UPM)</strong> aiming to secure an internship as a{' '}
              <strong>Data Analyst</strong> where analytical and problem-solving skills can be utilized
              to interpret complex datasets, identify trends, and provide actionable recommendations
              that enhance business decision-making.
            </p>
          </section>

          {/* Education */}
          <section className="formal-cv-section">
            <h3 className="formal-cv-heading">EDUCATION</h3>
            <div className="formal-cv-stack">
              <p className="formal-cv-line">
                <strong>Universiti Putra Malaysia (UPM)</strong> | Bachelor of Science in Statistics
                (Hons.) | CGPA: 3.45 | July 2024 – July 2027
              </p>
              <p className="formal-cv-line">
                <strong>Centre of Foundation Studies in Science, Universiti Putra Malaysia</strong> |
                Foundation in Agricultural Science | CGPA: 3.85 | 2022 – 2023
              </p>
              <p className="formal-cv-line">
                <strong>Sekolah Menengah Sains Tuanku Jaafar</strong> | SPM: 2A+, 5A, 2A- | 2017 – 2021
              </p>
            </div>
          </section>

          {/* Core Strengths */}
          <section className="formal-cv-section">
            <h3 className="formal-cv-heading">CORE STRENGTHS</h3>
            <p className="formal-cv-paragraph">
              R Programming | R Shiny | Python (Jupyter) | XGBoost | Power BI | SQL | Tableau |
              Excel | SPSS | Regression | Forecasting | Spatial Analysis | Modelling | Financial
              Mathematics | SAS
            </p>
          </section>

          {/* Work Experience */}
          <section className="formal-cv-section">
            <h3 className="formal-cv-heading">WORK EXPERIENCE</h3>

            <div className="formal-cv-entry">
              <div className="formal-cv-entry-head">
                <strong>Event Crew – Cashier (Part-Time)</strong>
                <strong>Sept 2025 – Present</strong>
              </div>
              <p className="formal-cv-org">Watson’s Personal Care Stores Sdn. Bhd. (Watsons)</p>
              <ul className="formal-cv-bullets">
                <li>
                  <strong>Financial Reconciliation:</strong> Managed the POS terminal, processing
                  nearly a hundred transactions daily while ensuring 100% accuracy in cash, e-wallet,
                  and credit card reconciliation at the end of each shift.
                </li>
                <li>
                  <strong>Inventory Auditing:</strong> Assisted supervisors in handling stock counts
                  and asset reconciliation during the event dismantle day.
                </li>
                <li>
                  <strong>Data Integrity:</strong> Maintained meticulous records of product returns,
                  item exchanges, and promotional discounts to ensure clean sales data for the
                  backend management team.
                </li>
              </ul>
            </div>

            <div className="formal-cv-entry">
              <div className="formal-cv-entry-head">
                <strong>Sales Promoter (Part-Time)</strong>
                <strong>Dec 2025 – Present</strong>
              </div>
              <p className="formal-cv-org">
                Skintific Malaysia (My Fimidea Network Technology Sdn. Bhd.)
              </p>
              <ul className="formal-cv-bullets">
                <li>
                  <strong>Performance Tracking:</strong> Handled daily sales transactions and tracked
                  revenue metrics, consistently achieving or exceeding personal daily sales targets.
                </li>
                <li>
                  <strong>Consumer Insight:</strong> Analyzed customer preferences and purchasing
                  objections on the spot to tailor product pitches, gaining direct insight into
                  customer buying patterns.
                </li>
                <li>
                  <strong>Reporting:</strong> Compiled simple end-of-day sales, inventory reports,
                  and customer counts for team supervisors to help evaluate the financial performance
                  of the event campaign.
                </li>
              </ul>
            </div>
          </section>

          {/* Leadership & Involvement */}
          <section className="formal-cv-section">
            <h3 className="formal-cv-heading">LEADERSHIP &amp; INVOLVEMENT</h3>

            <div className="formal-cv-entry">
              <p className="formal-cv-entry-title">
                <strong>
                  Participant – Malaysia Data Innovation Talent (MDIT) Datathon 2026: Global Challenge
                </strong>{' '}
                | Nov 2026
              </p>
              <p className="formal-cv-org">Byte Me Analytics | Universiti Putra Malaysia</p>
              <ul className="formal-cv-bullets">
                <li>
                  Co-developed PriceShield MY (SDG 9), auditing 172,214 official KPDN PriceCatcher
                  records across 145 Selangor premises and deploying an interactive R Shiny
                  decision-support dashboard.
                </li>
              </ul>
            </div>

            <div className="formal-cv-entry">
              <p className="formal-cv-entry-title">
                <strong>Protocol Committee – Malam Apresiasi Semai Budi (MASEB)</strong>
              </p>
              <p className="formal-cv-org">
                Stage Usher (Second Year) | Stage Manager (Third Year)
              </p>
              <ul className="formal-cv-bullets">
                <li>
                  Assisted with stage protocols, guided participants and VIPs, and supported the
                  smooth flow of the formal dinner programme.
                </li>
              </ul>
            </div>

            <div className="formal-cv-entry">
              <p className="formal-cv-entry-title">
                <strong>Participant – Seminar Visualisasi Data: An Introduction to Power BI</strong>
              </p>
              <p className="formal-cv-org">20 June 2026 | Department of Mathematics and Statistics</p>
              <ul className="formal-cv-bullets">
                <li>
                  Gained hands-on exposure to Microsoft Power BI, including data visualization,
                  dashboard creation, and basic data calculations.
                </li>
              </ul>
            </div>

            <div className="formal-cv-entry">
              <p className="formal-cv-entry-title">
                <strong>Participant – Data Challenge 5.0</strong> | Feb 2026 – Mar 2026
              </p>
              <p className="formal-cv-org">Organized by UKM Statistics Club</p>
              <ul className="formal-cv-bullets">
                <li>
                  Collaborated in a team research project titled &ldquo;Broken Pipelines: Does
                  Poverty Disrupt Education Completion and Drive Unemployment in Malaysia?&rdquo;
                </li>
                <li>
                  Explored the relationship between poverty, educational attainment, and unemployment
                  in Malaysia through a statistics-focused research project.
                </li>
              </ul>
            </div>

            <div className="formal-cv-entry">
              <p className="formal-cv-entry-title">
                <strong>Participant – Gen AI Prompt Engineering Workshop</strong> | 29 May 2026
              </p>
              <p className="formal-cv-org">Organized by Cognizant Malaysia</p>
              <ul className="formal-cv-bullets">
                <li>
                  Gained practical understanding of prompt engineering techniques to improve
                  AI-generated outputs.
                </li>
              </ul>
            </div>

            <div className="formal-cv-entry">
              <p className="formal-cv-entry-title">
                <strong>President – Netball Championship Co-Curricular Programme</strong> | Jan 2024
              </p>
              <ul className="formal-cv-bullets">
                <li>
                  Led the planning, organization, and overall coordination of a netball championship
                  as part of a university co-curricular programme.
                </li>
              </ul>
            </div>
          </section>

          {/* Projects */}
          <section className="formal-cv-section">
            <h3 className="formal-cv-heading">PROJECTS</h3>

            <div className="formal-cv-entry">
              <p className="formal-cv-entry-title">
                <strong>
                  PriceShield MY: Forecasting Essential Grocery Prices and Evaluating Smarter
                  Shopping Decisions in Selangor
                </strong>{' '}
                | <em>MDIT Datathon 2026</em>
              </p>
              <p className="formal-cv-org">
                Live Dashboard:{' '}
                <a
                  href="https://afifahzulkafli.shinyapps.io/priceshield-my/"
                  target="_blank"
                  rel="noreferrer"
                >
                  afifahzulkafli.shinyapps.io/priceshield-my
                </a>
              </p>
              <ul className="formal-cv-bullets">
                <li>
                  Audited 172,214 KPDN PriceCatcher (OpenDOSM) records across 145 Selangor premises
                  (Jan 2025 – Oct 2026) in Python (pandas, statsmodels, XGBoost) and deployed a
                  six-module interactive R Shiny dashboard.
                </li>
                <li>
                  Benchmarked Naive, SARIMA, and recursive XGBoost via a zero-leakage four-origin
                  rolling backtest (105 matched days per staple) and evaluated 26,920 complete
                  baskets across incremental travel-cost scenarios (RM 0 – RM 8).
                </li>
              </ul>
            </div>

            <div className="formal-cv-entry">
              <p className="formal-cv-entry-title">
                <strong>
                  Identifying and Analyzing Volatility Regimes in the USD/MYR Exchange Rate Using
                  Markov-Switching Models
                </strong>{' '}
                | <em>Final Year Project</em>
              </p>
              <ul className="formal-cv-bullets">
                <li>
                  Applied Python, Monte Carlo simulation, and Markov-Switching Models to identify and
                  analyze exchange rate volatility regimes using historical USD/MYR data.
                </li>
              </ul>
            </div>

            <div className="formal-cv-entry">
              <p className="formal-cv-entry-title">
                <strong>Customer Churn Analysis Using Logistic Regression</strong>
              </p>
              <p className="formal-cv-org">Categorical Data Analysis | Group Project</p>
              <ul className="formal-cv-bullets">
                <li>
                  Analyzed telecommunications customer data using R, applying Chi-square tests, odds
                  ratios, relative risk, and binary logistic regression to identify factors
                  associated with customer churn.
                </li>
              </ul>
            </div>

            <div className="formal-cv-entry">
              <p className="formal-cv-entry-title">
                <strong>Forecasting Malaysia&apos;s Consumer Price Index (CPI)</strong>
              </p>
              <p className="formal-cv-org">Time Series Analysis | Group Project</p>
              <ul className="formal-cv-bullets">
                <li>
                  Analyzed 309 monthly CPI observations from 2000 to 2025, comparing ARIMA, SARIMA,
                  ETS, NNAR, and regression forecasting models.
                </li>
              </ul>
            </div>

            <div className="formal-cv-entry">
              <p className="formal-cv-entry-title">
                <strong>Mental Health and Academic Performance Analysis Using SAS</strong>
              </p>
              <p className="formal-cv-org">
                Applications of Selected Statistical Packages | Group Project
              </p>
              <ul className="formal-cv-bullets">
                <li>
                  Utilized SAS and two-way ANOVA to examine relationships between students&apos;
                  CGPA, depression, study stress, and study hours through descriptive statistics,
                  correlation analysis, and regression modelling.
                </li>
              </ul>
            </div>
          </section>

          {/* References */}
          <section className="formal-cv-section">
            <h3 className="formal-cv-heading">REFERENCES</h3>
            <div className="formal-cv-stack">
              <div className="formal-cv-ref">
                <p>
                  <strong>Dr. Hani Syahida binti Zulkafli</strong> | UPM Statistics Lecturer
                </p>
                <p className="formal-cv-ref-note">Contact details available upon request</p>
              </div>
              <div className="formal-cv-ref">
                <p>
                  <strong>Ahmad Farhan</strong> | Watsons Event Supervisor
                </p>
                <p className="formal-cv-ref-note">Contact details available upon request</p>
              </div>
            </div>
          </section>
        </article>

        <div className="resume-actions-bar resume-bottom-actions no-print">
          <button type="button" className="btn btn-secondary k-icon-trigger" onClick={onCopyEmail}>
            <CopyIcon />
            <span>Copy email address</span>
          </button>
          <form method="dialog">
            <button type="submit" className="btn btn-ghost">
              Close
            </button>
          </form>
        </div>
      </div>
    </dialog>
  );
};
