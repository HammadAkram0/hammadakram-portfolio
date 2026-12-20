import { useState } from "react";
import { Section } from "./Section";

const jobs = [
  {
    company: "Systems Limited",
    role: "Business Intelligence Engineer",
    period: "Apr 2026 – Present",
    location: "Lahore · Dubai Finance (DoF) client",
    bullets: [
      "Deliver Power BI reporting for the Dubai Finance (DoF) Unified Contact Centre (UCC), serving multiple public-sector entities",
      "Combined Genesys, Dynamics 365, Kore.ai, and Hive data into a shared semantic model covering contact-center performance, workforce, customer experience, and case management",
      "Built operational dashboards covering 90+ KPIs, and executive scorecards that combine 19 KPIs into weighted performance scores",
      "Migrated reporting to a new Microsoft Fabric architecture with a Direct Lake semantic model on a Gold lakehouse, rebuilding KPI measures on new fact and dimension tables",
      "Implemented Row-Level Security, documented KPI logic for audit and handover, and automated PDF report delivery with Power Automate",
      "Built Change Management and ITSM dashboards on ManageEngine data, and deployed reports to Power BI Report Server for a network without Power BI Service access",
    ],
  },
  {
    company: "North Star",
    role: "Senior BI Engineer",
    period: "Apr 2025 – Sep 2026",
    location: "Remote · London, UK",
    bullets: [
      "Built enterprise Power BI reporting for a UK import and supply business that sells to major retailers, covering sales orders, purchase orders, supplier shipments and forecasts",
      "Integrated an Azure SQL warehouse (ERP data), SharePoint Excel files and factory tracker workbooks, and combined them in Power Query so all the reports run from one model",
      "Created custom visuals with Deneb and DAX-driven SVG, including KPI cards and progress bars that compare current performance with the same period last year",
      "Set up order risk and delay tracking in DAX, flagging missing handover dates, late deliveries and pending approvals, with delays tagged by cause and factories and customers scored against a 96% target",
      "Added forecast and margin reporting against base and stretch targets, with margin by customer and supplier, comparisons with last year and a GBP/USD switch",
      "Built revenue reporting from completed, uninvoiced and parked invoices plus accruals, with invoice-to-sales-order reconciliation",
      "Built weekly sell-through reports across 11 retailers, with 6-week averages, same-week-last-year comparisons, and drillthrough and tooltip pages",
      "Implemented row-level security to control which data each user can access across all reports",
    ],
  },
  {
    company: "Tkxel",
    role: "Data Analytics Engineer",
    period: "Mar 2025 – Mar 2026",
    location: "Lahore",
    bullets: [
      "Reduced data refresh time from 5–6 hours to 20 minutes by redesigning end-to-end pipelines in Microsoft Fabric",
      "Built and deployed custom data agents in Microsoft Fabric using Copilot Studio",
      "Led data engineering projects using Azure Data Factory, Data Lake Gen2, Databricks, and Synapse",
      "Implemented medallion architecture for scalable pipelines and warehousing",
      "Configured SSRS for automated report subscriptions and secure data access",
      "Optimized DAX measures and T-SQL queries, reducing report latency by 30%",
    ],
  },
  {
    company: "PostEx",
    role: "Business Intelligence Engineer",
    period: "Oct 2024 – Mar 2025",
    location: "Lahore",
    bullets: [
      "Developed a centralized financial ledger in Power BI to reduce manual reporting work for the finance team",
      "Built Centralized Order Performance Dashboard with real-time insights",
      "Designed data warehousing solutions using incremental refresh",
      "Implemented Gen2 Dataflows for efficient ETL from MySQL databases",
      "Set up on-premises data gateway for secure Power BI connectivity",
      "Automated data refresh processes minimizing manual intervention",
    ],
  },
  {
    company: "CrecenTech",
    role: "Data Analyst",
    period: "May 2022 – Sep 2024",
    location: "Lahore",
    bullets: [
      "Developed tailored dashboards in Power BI and Looker Studio for real-time marketing insights",
      "Contributed to 50–60% time reduction by automating processes",
      "Collaborated with Project Managers to deliver data-driven solutions",
      "Created performance dashboards for the Quality Engineering Department",
      "Demonstrated expertise in CRM systems (Podio, Salesforce)",
      "Provided extensive training to new resources",
    ],
  },
  {
    company: "CapperSoft",
    role: "KYC Analyst",
    period: "Nov 2021 – Feb 2022",
    location: "Lahore",
    bullets: [
      "Verified customer documents against global regulatory frameworks",
      "Used OCR software to extract and validate customer information",
      "Reconciled sensitive data ensuring 100% accuracy",
      "Collaborated with team to enhance KYC procedures",
    ],
  },
];

export function Experience() {
  const [active, setActive] = useState(0);
  const job = jobs[active];

  return (
    <Section id="experience" number="02" title="Experience">
      <div className="grid md:grid-cols-[200px_1fr] gap-8">
        <div className="flex md:flex-col overflow-x-auto md:overflow-visible border-b md:border-b-0 md:border-l border-border">
          {jobs.map((j, i) => (
            <button
              key={j.company}
              onClick={() => setActive(i)}
              className={`px-4 py-3 text-sm font-mono text-left whitespace-nowrap md:border-l-2 md:-ml-px border-b-2 md:border-b-0 transition-all ${
                active === i
                  ? "text-primary border-primary bg-primary/5"
                  : "text-muted-foreground border-transparent hover:text-primary hover:bg-primary/5"
              }`}
            >
              {j.company}
            </button>
          ))}
        </div>
        <div className="animate-fade-up" key={active}>
          <h3 className="text-xl font-bold text-foreground">
            {job.role} <span className="text-primary">@ {job.company}</span>
          </h3>
          <p className="text-sm text-muted-foreground font-mono mt-1 mb-5">
            {job.period} · {job.location}
          </p>
          <ul className="space-y-3">
            {job.bullets.map((b) => (
              <li key={b} className="flex gap-3 text-muted-foreground">
                <span className="text-primary mt-1.5">▹</span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
