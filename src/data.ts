// Content for the portfolio. Edit this file to change what the site shows.

export interface Job {
  org: string;
  title: string;
  where: string;
  /** Bullet points; may contain <b> tags to highlight figures. */
  pts: string[];
  tags: string[];
}

export type ProjectCategory = 'Fraud' | 'ML' | 'Finance' | 'Robotics';

export interface Project {
  name: string;
  cat: ProjectCategory;
  kind: string;
  desc: string;
  tags: string[];
  link?: string;
  /** Link to a live demo hosted on this site. */
  demo?: string;
  badge?: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface Company {
  name: string;
  role: string;
}

export const LINKEDIN_URL = 'https://www.linkedin.com/in/vineet-parikh-424a0824b';

/** Which focus the site shows: vineetparikh.vercel.app shows 'fintech', every other address shows 'lab'. */
export type Variant = 'lab' | 'fintech';

export interface VariantContent {
  lead: string;
  labels: [string, string, string];
  tickerMark: string;
}

export const variants: Record<Variant, VariantContent> = {
  lab: {
    lead: 'I turn data into decisions across analytics, engineering and hardware. Currently a Cyber Security Analyst at DCM and a Data Analyst at Vankadel.',
    labels: ['Data', 'Engineering', 'Hardware'],
    tickerMark: '\u25CF',
  },
  // Same home page as 'lab'; only the colours and background differ (see styles.css and main.ts)
  fintech: {
    lead: 'I turn data into decisions across analytics, engineering and hardware. Currently a Cyber Security Analyst at DCM and a Data Analyst at Vankadel.',
    labels: ['Data', 'Finance', 'Security'],
    tickerMark: '\u25CF',
  },
};

export const roles: string[] = ['Math + Business @ University of Waterloo'];

export const jobs: Job[] = [
  {org:'DCM', title:'Cyber Security Analyst', where:'Brampton, Canada',
   pts:['Identified <b>20+</b> threat actors behind fraudulent and suspicious activity across <b>300+</b> servers and <b>1,500+</b> workstations by writing <b>SQL</b> queries that correlated location, device and activity logs.',
        'Made network data audit-ready for <b>3+ PCI</b> and <b>SOC 2</b> audits by structuring <b>10,000+</b> records into <b>9+</b> governed datasets in SQL and Excel, classifying assets, Sysmon agents and firewalls.',
        'Gave senior leadership a clear view of risk exposure across <b>15+</b> metrics by building <b>4+ Power BI</b> dashboards on Cisco endpoint, malware detection and cryptographic key data from <b>300+</b> servers.',
        'Reduced manual effort on <b>quarterly audits</b> by helping build an <b>AI agent</b> that automates the team\u2019s recurring audit tasks.'],
   tags:['SQL','Python','Power BI','Excel','PCI','SOC 2','Sysmon','Cisco','Palo Alto Networks','Arctic Wolf']},
  {org:'Vankadel', title:'Data Analyst', where:'Leeds, England (Remote)',
   pts:['Converted <b>50+</b> unstructured fraud documents from <b>9+</b> domains into structured billing, charge and cancellation records by building a <b>Python</b> pipeline with Requests, pandas and NumPy.',
        'Uncovered <b>20+</b> recurring fraud schemes and <b>13+</b> high-risk companies by writing <b>PostgreSQL</b> queries that segmented <b>1,000+</b> records and classified <b>500+</b> cases by fraud type.',
        'Helped <b>11+</b> companies prevent <b>\u00a390K+</b> in fraud by turning SQL findings into <b>5+</b> risk reports with recommendations on fraud trends across <b>20+</b> subscription services.'],
   tags:['Python','Requests','pandas','NumPy','PostgreSQL']},
  {org:'VEX Robotics', title:'Software Engineer', where:'Fort McMurray, Canada',
   pts:['Raised system robustness to <b>97%</b> by building a <b>Python</b> pipeline that validated <b>1,000+</b> raw sensor logs with z-score checks and structured them into DataFrames for analysis.',
        'Cut settling time to <b>0.6s</b> across <b>5+ PID</b> controllers by running <b>100+</b> controlled tests and comparing <b>500+</b> sensor readings in NumPy and pandas.',
        'Won <b>4+</b> Provincial Awards by turning test data, statistical findings and mathematical concepts into <b>6+</b> visual reports for judges and the team\u2019s engineering notebook.'],
   tags:['Python','pandas','NumPy','PID control','Odometry','C++']}
];

export const projects: Project[] = [
  {name:'Phylo', cat:'Robotics', kind:'Git for Engineering', link:'https://github.com/dhruvshukl3062/Phylo',
   desc:'Version control for physical engineering. Engineers log hardware changes by voice or text, Phylo drafts a structured commit, and a dependency graph flags every verification test the change made stale, with what-if simulations and a shared timeline.',
   tags:['TypeScript','Next.js','Supabase','Claude API','Playwright']},
  {name:'ScamGuard', cat:'Fraud', kind:'Fraud prevention · Voice AI', badge:'In progress', demo:'scamguard/voice.html',
   desc:'Listens to a phone call and flags authorized push payment scam tactics as they happen, such as requests for codes, gift cards, crypto or remote access, plus spoofed caller ID and look-alike links. It never ends the call: it warns the user and gives safety steps matched to the tactics it found. Tested on 110 scripted calls with a frozen, unseen test set, which showed keyword rules overfit and set up a meaning-based model as the next step.',
   tags:['Python','scikit-learn','JavaScript','Web Speech API']},
  {name:'PayeeShield', cat:'Fraud', kind:'Fintech · Fraud prevention', link:'https://github.com/Vineet1100/PayeeShield',
   desc:'Flags anomalous purchase patterns across 400+ payment logs with a pandas pipeline on SQLite and scikit-learn anomaly models. Biometric identity scans and a one-time CVV that rotates every 2 minutes caught 100% of simulated attacks, tracked on a live Streamlit dashboard.',
   tags:['Python','SQL','pandas','scikit-learn','Flask','FastAPI','SQLite','Streamlit']},
  {name:'AML Transaction Monitor', cat:'Fraud', kind:'Compliance \u00b7 AML', link:'https://github.com/Vineet1100/fintrac-aml-etl-detector',
   desc:'Cleans a messy bank transaction log into typed Parquet and flags structuring, money mule pass-through and sudden account drains against FINTRAC and BSA/AML reporting thresholds. Caught all 6 planted illicit transactions at 85.7% precision while sending only 0.14% of activity to review, and a threshold sweep across 400,000+ transactions backs a rule tuning memo for a Fraud & Disputes team.',
   tags:['Python','pandas','NumPy','PyArrow','Streamlit']},
  {name:'StabiliKnee', cat:'ML', kind:'MakeUofT Hackathon', badge:'3rd place', link:'https://github.com/Vineet1100/StabiliKnee',
   desc:'TinyML knee stabilization model trained on 2,500+ data points per test, with C++ movement thresholds, under 30 ms latency and a 70% cut in dislocation risk in live testing. 1,100+ synthetic stress-pattern points from the Gemini API reduced false alarms by 85%.',
   tags:['C++','TinyML','Gemini API']},
  {name:'Robo_6ix', cat:'Robotics', kind:'Autonomy · Simulation', link:'https://github.com/Vineet1100/Robo_6ix',
   desc:'A digital prototype of a self-driving robotaxi that navigates downtown Toronto, dodges pedestrians and streetcars, picks riders up right at their door, and learns from every trip.',
   tags:['Python','JavaScript','Flask','pandas','NumPy','scikit-learn']},
  {name:'PID Auto-Tuner', cat:'Robotics', kind:'Machine Data',
   desc:'Python script that parses LemLib sensor logs after every test run and computes Ziegler-Nichols constants, so PID tuning is based on data instead of guesswork.',
   tags:['Python','NumPy','Control theory']}
];

export const categories: Record<'All' | ProjectCategory, string> = {
  All: 'All',
  Fraud: 'Fraud & security',
  ML: 'ML & AI',
  Finance: 'Finance',
  Robotics: 'Robotics',
};

export const skills: SkillGroup[] = [
  { title: 'Languages', items: ['Python', 'SQL', 'C++', 'TypeScript'] },
  { title: 'Libraries', items: ['pandas', 'NumPy', 'Requests', 'BeautifulSoup', 'scikit-learn', 'Streamlit', 'Flask', 'FastAPI', 'PyArrow', 'pdfplumber', 'openpyxl'] },
  { title: 'Databases & cloud', items: ['PostgreSQL', 'SQLite', 'Azure', 'Git & GitHub'] },
  { title: 'Dashboarding', items: ['Power BI', 'Excel'] },
  { title: 'Tools', items: ['Microsoft Office', 'ServiceNow', 'Arctic Wolf', 'Cisco', 'Fortinet', 'Palo Alto Networks'] },
];

export const companies: Company[] = [
  { name: 'DCM', role: 'Cyber Security Analyst' },
  { name: 'Vankadel', role: 'Data Analyst' },
  { name: 'VEX Robotics', role: 'Software Engineer' },
];
