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

export const LINKEDIN_URL = 'https://www.linkedin.com/in/vineet-parikh';

export const roles: string[] = ['Math + Business @ Waterloo'];

export const jobs: Job[] = [
  {org:'DCM', title:'Cyber Security Analyst', where:'Brampton, Canada',
   pts:['Traced <b>20+</b> threat actors behind fraudulent and suspicious activity by writing <b>SQL</b> queries across location, device and activity logs from <b>300+</b> servers and <b>1,500+</b> workstations, helping IT Security protect financial data.',
        'Prepared network data for <b>3+ PCI</b> and <b>SOC 2</b> audits by structuring <b>10,000+</b> records into <b>9+</b> governed, audit-ready datasets in SQL and Excel, classifying assets, Sysmon, internal/external agents and firewalls.',
        'Reported the company\u2019s risk exposure to senior leadership by building <b>4+ Power BI</b> dashboards that track <b>15+</b> risk metrics across Cisco endpoint, malware detection and cryptographic key data from <b>300+</b> servers.',
        'Helped build an <b>AI agent</b> that automates the team\u2019s recurring <b>quarterly audit</b> tasks, taking repetitive manual work off the audit cycle so analysts can spend that time on review instead.'],
   tags:['SQL','Power BI','Excel','PCI','SOC 2','Sysmon','Cisco','Palo Alto','Arctic Wolf','AI agents']},
  {org:'Vankadel', title:'Data Analyst', where:'Leeds, England (Remote)',
   pts:['Automated the conversion of <b>50+</b> unstructured fraud documents from <b>9+</b> domains into structured billing, charge and cancellation records by building a <b>Python</b> data pipeline with Requests, pandas and NumPy.',
        'Uncovered <b>20+</b> recurring fraud schemes and <b>13+</b> high-risk companies by writing SQL queries in <b>PostgreSQL</b> that segmented <b>1,000+</b> records and classified <b>500+</b> cases by fraud type across subscription services.',
        'Helped <b>11+</b> companies prevent <b>\u00a390K+</b> in fraud by turning SQL query results into <b>5+</b> written risk reports with insights and recommendations on fraud trends across <b>20+</b> subscription services.'],
   tags:['Python','Requests','pandas','NumPy','PostgreSQL']},
  {org:'VEX Robotics', title:'Software Engineer', where:'Fort McMurray, Canada',
   pts:['Raised system robustness to <b>97%</b> by building a <b>Python</b> pipeline that validated <b>1,000+</b> raw sensor logs with z-score data-quality checks and structured them into DataFrames for statistical analysis.',
        'Cut settling time to <b>0.6s</b> across <b>5+ PID</b> controllers by running <b>100+</b> controlled tests and applying statistical analysis in NumPy and pandas to compare <b>500+</b> sensor readings and measure oscillation amplitude.',
        'Enabled the <b>Pure Pursuit</b> algorithm to calculate movement angles and navigate complex paths by fusing IMU and rotation sensor data into an <b>odometry</b> system that tracks robot position live during autonomous runs.',
        'Won <b>4+</b> Provincial Awards for documenting the team\u2019s engineering process by turning test data, statistical findings and mathematical concepts into <b>6+</b> visual reports for judges and the team\u2019s engineering notebook.'],
   tags:['Python','pandas','NumPy','PID control','Odometry','C++']}
];

export const projects: Project[] = [
  {name:'Phylo', cat:'Robotics', kind:'Git for Engineering', badge:'In progress', link:'https://github.com/dhruvshukl3062/Phylo',
   desc:'Version control for physical engineering. Engineers log hardware changes by voice or text, Phylo drafts a structured commit, and a dependency graph flags every verification test the change made stale, with what-if simulations and a shared timeline.',
   tags:['TypeScript','Next.js','Supabase','Claude API','Playwright']},
  {name:'AI Tax Return Optimizer', cat:'Finance', kind:'Finance · AI',
   desc:'Reads tax documents, checks them against CRA T1 / T1-M rules, and models over $8,000 in deductions. Started as a browser tool on the Anthropic API, then rebuilt in Python and Streamlit with pdfplumber and structured JSON parsing.',
   tags:['Python','pandas','Claude API','Streamlit']},
  {name:'PayeeShield', cat:'Fraud', kind:'Fintech · Fraud prevention', link:'https://github.com/Vineet1100/PayeeShield',
   desc:'Flags anomalous purchase patterns across 400+ payment logs with a pandas pipeline on SQLite and scikit-learn anomaly models. Biometric identity scans and a one-time CVV that rotates every 2 minutes caught 100% of simulated attacks, tracked on a live Streamlit dashboard.',
   tags:['Python','pandas','scikit-learn','SQLite','Streamlit','Claude']},
  {name:'StabiliKnee', cat:'ML', kind:'MakeUofT Hackathon', badge:'3rd place', link:'https://github.com/Vineet1100/StabiliKnee',
   desc:'TinyML knee stabilization model trained on 2,500+ data points per test, with C++ movement thresholds, under 30 ms latency and a 70% cut in dislocation risk in live testing. 1,100+ synthetic stress-pattern points from the Gemini API reduced false alarms by 85%.',
   tags:['C++','TinyML','Gemini API']},
  {name:'Robo_6ix', cat:'Robotics', kind:'Autonomy · Simulation', link:'https://github.com/Vineet1100/Robo_6ix',
   desc:'A digital prototype of a self-driving robotaxi that navigates downtown Toronto, dodges pedestrians and streetcars, picks riders up right at their door, and learns from every trip.',
   tags:['Python','Flask']},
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
  { title: 'Libraries', items: ['pandas', 'NumPy', 'Requests', 'BeautifulSoup', 'scikit-learn', 'Streamlit', 'Flask', 'pdfplumber', 'openpyxl'] },
  { title: 'Databases & cloud', items: ['PostgreSQL', 'SQLite', 'Azure', 'Git & GitHub'] },
  { title: 'Dashboarding', items: ['Power BI', 'Excel'] },
];

export const companies: Company[] = [
  { name: 'DCM', role: 'Cyber Security Analyst' },
  { name: 'Vankadel', role: 'Data Analyst' },
  { name: 'VEX Robotics', role: 'Software Engineer' },
];
