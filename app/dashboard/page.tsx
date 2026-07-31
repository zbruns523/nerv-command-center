"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type Job = {
  id: string;
  code: string;
  company: string;
  role: string;
  years: string;

  system: string;
  mission: string;

  environment: string[];
  responsibilities: string[];
  challenges: string[];
  outcomes: string[];
  lessons: string;

  sectors: string[];
};

const jobs: Job[] = [
  {
    id: "vanguard",
    code: "A-05",
    company: "VANGUARD",
    role: "SECURITY OPERATIONS ANALYST",
    years: "2026",

    system: "ENTERPRISE BANKING IDENTITY PLATFORM",

    mission:
      "Operate identity lifecycle management across more than thirty banking applications while maintaining secure, compliant, and timely user access.",

    environment: [
      "SailPoint IIQ",
      "ServiceNow",
      "Jira",
      "Outlook",
      "Excel",
      "Enterprise Banking Applications",
    ],

    responsibilities: [
      "Identity lifecycle operations",
      "Provisioning / Deprovisioning",
      "Role mapping validation",
      "Approval workflow review",
      "Stakeholder coordination",
      "Operational documentation",
    ],

    challenges: [
      "Complex approval chains",
      "Least-privilege enforcement",
      "High request volume",
      "Audit readiness",
      "Cross-functional coordination",
    ],

    outcomes: [
      "Maintained secure access governance",
      "Improved documentation consistency",
      "Introduced Jira workflows",
      "Standardized operational procedures",
    ],

    lessons:
      "Enterprise identity is as much about repeatable process and communication as it is about technology.",

    sectors: ["IAM", "SECOPS", "IT OPS"],
  },

  {
    id: "booz",
    code: "A-04",
    company: "BOOZ ALLEN HAMILTON",
    role: "Senior Consultant",
    years: "2023–2025",

    system: "ENTERPRISE PRODUCTION OPERATIONS",

    mission:
      "Maintain production reliability for enterprise applications through monitoring, incident response, and root cause analysis.",

    environment: [
      "Splunk",
      "Dynatrace",
      "AppDynamics",
      "ServiceNow",
      "Jira",
    ],

    responsibilities: [
      "Production monitoring",
      "Incident response",
      "Root cause analysis",
      "Release support",
      "Application troubleshooting",
    ],

    challenges: [
      "Production outages",
      "Performance degradation",
      "Critical incidents",
      "Complex enterprise systems",
    ],

    outcomes: [
      "Improved production visibility",
      "Reduced troubleshooting time",
      "Supported application reliability",
    ],

    lessons:
      "Observability only creates value when engineers can rapidly interpret and act on operational data.",

    sectors: ["OBSERVABILITY", "APP SUPPORT", "IT OPS"],
  },

  {
    id: "inspire",
    code: "A-03",
    company: "INSPIRE CLEAN ENERGY",
    role: "IT & SECURITY ANALYST",
    years: "2021–2022",

    system: "CORPORATE IDENTITY & SECURITY PLATFORM",

    mission:
      "Scale IT and security operations while supporting rapid organizational growth.",

    environment: [
      "AWS",
      "Okta",
      "Azure AD",
      "Signal Sciences",
      "OneTrust",
      "Google Workspace",
    ],

    responsibilities: [
      "Identity administration",
      "Cloud security",
      "Compliance support",
      "Automation",
      "Executive IT",
      "Vendor reviews",
    ],

    challenges: [
      "Rapid company growth",
      "Access governance",
      "Compliance requirements",
      "Operational scale",
    ],

    outcomes: [
      "Reduced onboarding effort",
      "Improved IAM maturity",
      "Strengthened security posture",
    ],

    lessons:
      "Security succeeds when it enables the business rather than becoming a bottleneck.",

    sectors: ["IAM", "CLOUD", "GRC", "SECOPS"],
  },

  {
    id: "upenn",
    code: "A-02",
    company: "UNIVERSITY OF PENNSYLVANIA",
    role: "IT Support Engineer",
    years: "2019–2020",

    system: "ENTERPRISE ENDPOINT PLATFORM",

    mission:
      "Maintain endpoint reliability across enterprise Windows and macOS environments.",

    environment: [
      "Jamf",
      "IBM BigFix",
      "Windows",
      "macOS",
      "Active Directory",
    ],

    responsibilities: [
      "Endpoint lifecycle",
      "Imaging",
      "Software deployment",
      "Hardware support",
      "Device management",
    ],

    challenges: [
      "Mixed operating systems",
      "Enterprise scale",
      "High support demand",
    ],

    outcomes: [
      "Maintained endpoint availability",
      "Improved deployment consistency",
      "Supported enterprise users",
    ],

    lessons:
      "Reliable infrastructure begins with disciplined endpoint engineering.",

    sectors: ["ENDPOINT", "IT OPS", "APP SUPPORT"],
  },

  {
    id: "hte",
    code: "A-01",
    company: "HTE INNOVATIONS",
    role: "Systems Integration Engineer",
    years: "2013–2015",

    system: "NETWORK INFRASTRUCTURE",

    mission:
      "Design and deploy residential networking and integrated technology systems.",

    environment: [
      "Routers",
      "Switches",
      "Firewalls",
      "Control4",
      "IP Cameras",
    ],

    responsibilities: [
      "Infrastructure deployment",
      "Network troubleshooting",
      "Firewall configuration",
      "Cable installation",
    ],

    challenges: [
      "Custom installations",
      "Physical infrastructure",
      "Customer environments",
    ],

    outcomes: [
      "Delivered reliable deployments",
      "Built strong networking fundamentals",
    ],

    lessons:
      "Everything in IT ultimately depends on dependable infrastructure.",

    sectors: ["NETWORK", "IT OPS", "SECOPS"],
  },
];

const sectors = [
  "IAM",
  "SECOPS",
  "OBSERVABILITY",
  "APP SUPPORT",
  "CLOUD",
  "GRC",
  "IT OPS",
  "NETWORK",
  "ENDPOINT",
];

const colors: Record<string, string> = {
  IAM: "#6fffc1",
  SECOPS: "#ff5947",
  OBSERVABILITY: "#ffd45e",
  "APP SUPPORT": "#5fe5ff",
  CLOUD: "#9f88ff",
  GRC: "#ff87ce",
  "IT OPS": "#a9ff68",
  NETWORK: "#62a9ff",
  ENDPOINT: "#ff9f52",
};

export default function DashboardPage() {
  const [selectedId, setSelectedId] = useState("vanguard");

  const selectedJob = useMemo(
    () => jobs.find((job) => job.id === selectedId) ?? jobs[0],
    [selectedId]
  );

  return (
    <main style={styles.page}>
      <style>{`
        @keyframes blink {
          0%,45% {opacity:1;}
          46%,100% {opacity:.15;}
        }

        @keyframes scan {
          from {transform:translateY(-30vh);}
          to {transform:translateY(120vh);}
        }

        * {
          box-sizing:border-box;
        }

        button{
          font:inherit;
        }

        .job-node:hover{
          border-color:#6fffc1!important;
          background:rgba(111,255,193,.08)!important;
        }

        @media(max-width:980px){
          .dashboard-grid{
            grid-template-columns:1fr!important;
          }

          .header-grid{
            grid-template-columns:1fr!important;
          }

          .system-readout{
            grid-template-columns:1fr 1fr!important;
          }
        }

        @media(max-width:620px){

          .system-readout{
            grid-template-columns:1fr!important;
          }

          .page-shell{
            padding:14px!important;
          }
        }

      `}</style>

      <div style={styles.scanLine} />

      <div className="page-shell" style={styles.shell}>
        <header className="header-grid" style={styles.header}>

          <div>

            <div style={styles.microText}>
              CAREER ANALYSIS TERMINAL // NODE 02
            </div>

            <h1 style={styles.title}>
              ENGINEERING KNOWLEDGE MATRIX
            </h1>

            <div style={styles.subtitle}>
              SUBJECT: ZACHARY BRUNS
            </div>

          </div>

          <div style={styles.headerStatus}>

            <span>
              SYSTEM <strong style={{color:"#6fffc1"}}>ONLINE</strong>
            </span>

            <span>
              PROFILE <strong style={{color:"#ffd45e"}}>ACTIVE</strong>
            </span>

            <Link href="/security" style={styles.returnLink}>
              SECURITY
            </Link>

            <Link href="/privacy" style={styles.returnLink}>
              PRIVACY
            </Link>

            <Link href="/" style={styles.returnLink}>
              ← RETURN TO ENTRY
            </Link>

          </div>

        </header>

        <section className="system-readout" style={styles.readout}>

          <div style={styles.readoutCell}>
            <span>EMPLOYMENT NODES</span>
            <strong>05</strong>
          </div>

          <div style={styles.readoutCell}>
            <span>SECTOR NODES</span>
            <strong>09</strong>
          </div>

          <div style={styles.readoutCell}>
            <span>PRIMARY VECTOR</span>
            <strong>SECURITY / OPERATIONS</strong>
          </div>

          <div style={styles.readoutCell}>
            <span>MODE</span>
            <strong>INTERACTIVE</strong>
          </div>

        </section>

        <section className="dashboard-grid" style={styles.dashboard}>

          <aside style={styles.column}>

            <div style={styles.sectionTitle}>
              EMPLOYMENT / INPUT NODES
            </div>

            <div style={styles.jobList}>
              {jobs.map((job) => {

                const selected = job.id === selectedId;

                return (

                  <button
                    key={job.id}
                    className="job-node"
                    type="button"
                    onClick={() => setSelectedId(job.id)}
                    style={{
                      ...styles.jobNode,
                      borderColor: selected ? "#6fffc1" : "#315f50",
                      background: selected
                        ? "rgba(111,255,193,.08)"
                        : "rgba(0,0,0,.22)",
                    }}
                  >

                    <div style={styles.jobTop}>

                      <span style={styles.jobCode}>
                        {job.code}
                      </span>

                      <span style={styles.jobYears}>
                        {job.years}
                      </span>

                    </div>

                    <div style={styles.company}>
                      {job.company}
                    </div>

                    <div style={styles.role}>
                      {job.role}
                    </div>

                  </button>

                );

              })}
            </div>

          </aside>

          <section style={styles.centerColumn}>

            <div style={styles.sectionTitle}>
              ENGINEERING REVIEW
            </div>

            <div style={styles.selectedPanel}>

              <div style={styles.selectedTop}>

                <div>

                  <div style={styles.selectedCompany}>
                    {selectedJob.company}
                  </div>

                  <div style={styles.selectedRole}>
                    {selectedJob.role}
                  </div>

                </div>

              </div>

              <div style={styles.reviewSection}>

                <div style={styles.reviewLabel}>
                  SYSTEM
                </div>

                <div style={styles.reviewText}>
                  {selectedJob.system}
                </div>

              </div>

              <div style={styles.reviewSection}>

                <div style={styles.reviewLabel}>
                  MISSION
                </div>

                <div style={styles.reviewText}>
                  {selectedJob.mission}
                </div>

              </div>

              <div style={styles.reviewSection}>

                <div style={styles.reviewLabel}>
                  TECHNICAL ENVIRONMENT
                </div>

                <div style={styles.reviewGrid}>

                  {selectedJob.environment.map(item => (

                    <div
                      key={item}
                      style={styles.reviewChip}
                    >
                      {item}
                    </div>

                  ))}

                </div>

              </div>

              <div style={styles.reviewSection}>

                <div style={styles.reviewLabel}>
                  PRIMARY RESPONSIBILITIES
                </div>

                {selectedJob.responsibilities.map(item => (

                  <div
                    key={item}
                    style={styles.reviewBullet}
                  >
                    ▸ {item}
                  </div>

                ))}

              </div>

              <div style={styles.reviewSection}>

                <div style={styles.reviewLabel}>
                  ENGINEERING CHALLENGES
                </div>

                {selectedJob.challenges.map(item => (

                  <div
                    key={item}
                    style={styles.reviewBullet}
                  >
                    ▸ {item}
                  </div>

                ))}

              </div>

              <div style={styles.reviewSection}>

                <div style={styles.reviewLabel}>
                  OUTCOMES
                </div>

                {selectedJob.outcomes.map(item => (

                  <div
                    key={item}
                    style={styles.reviewBulletGreen}
                  >
                    ✓ {item}
                  </div>

                ))}

              </div>

              <div style={styles.reviewSection}>

                <div style={styles.reviewLabel}>
                  LESSONS LEARNED
                </div>

                <div style={styles.reviewText}>
                  {selectedJob.lessons}
                </div>

              </div>

            </div>

            <div style={styles.timeline}>

              <div style={styles.sectionTitle}>
                CAREER VECTOR
              </div>

              <div style={styles.timelineTrack}>

                {jobs
                  .slice()
                  .reverse()
                  .map((job,index)=>(

                  <button
                    key={job.id}
                    type="button"
                    onClick={()=>setSelectedId(job.id)}
                    style={styles.timelineNode}
                  >

                    <span
                      style={{
                        ...styles.timelineDot,
                        background:
                          job.id===selectedId
                            ? "#ff5947"
                            : "#6fffc1",
                      }}
                    />

                    <span style={styles.timelineYear}>
                      {job.years}
                    </span>

                    <span style={styles.timelineCompany}>
                      {job.company}
                    </span>

                    {index < jobs.length-1 && (

                      <span style={styles.timelineLine} />

                    )}

                  </button>

                ))}

              </div>

            </div>

          </section>
          <aside style={styles.column}>

            <div style={styles.sectionTitle}>
              CAPABILITY MATRIX
            </div>

            <div style={styles.sectorList}>

              {sectors.map((sector,index)=>{

                const connected =
                  selectedJob.sectors.includes(sector);

                return(

                  <div
                    key={sector}
                    style={{
                      ...styles.sectorNode,
                      color: connected
                        ? colors[sector]
                        : "#3b5f55",
                      borderColor: connected
                        ? colors[sector]
                        : "#29463d",
                      opacity: connected ? 1 : .45,
                    }}
                  >

                    <span style={styles.sectorNumber}>
                      {String(index+1).padStart(2,"0")}
                    </span>

                    <span style={styles.sectorName}>
                      {sector}
                    </span>

                    <span
                      style={{
                        ...styles.statusLight,
                        background: connected
                          ? colors[sector]
                          : "#29463d",
                        animation: connected
                          ? "blink 1.8s steps(1) infinite"
                          : "none",
                      }}
                    />

                  </div>

                );

              })}

            </div>

            <div style={styles.summaryPanel}>

              <div style={styles.summaryTitle}>
                SYSTEM INTERPRETATION
              </div>

              <p style={styles.summaryText}>
                ENGINEERING CAREER EVOLUTION DETECTED
              </p>

              <div style={styles.progression}>

                <span>NETWORK INFRASTRUCTURE</span>

                <span>↓</span>

                <span>ENDPOINT ENGINEERING</span>

                <span>↓</span>

                <span>IT OPERATIONS</span>

                <span>↓</span>

                <span>APPLICATION RELIABILITY</span>

                <span>↓</span>

                <span>SECURITY OPERATIONS</span>

                <span>↓</span>

                <span>IDENTITY ENGINEERING</span>

              </div>

            </div>

          </aside>

        </section>

        <footer style={styles.footer}>

          <span>
            SECURITY+ SY0-601
          </span>

          <span>
            PHILADELPHIA, PA
          </span>

          <Link
            href="/privacy"
            style={{ color: "#5d9377", textDecoration: "none" }}
          >
            Privacy
          </Link>

          <Link
            href="/security"
            style={{ color: "#5d9377", textDecoration: "none" }}
          >
            Security
          </Link>

          <span style={{color:"#6fffc1"}}>
            READY
          </span>

        </footer>

      </div>

    </main>

  );

}

const styles: Record<string, React.CSSProperties> = {

  page:{
    minHeight:"100vh",
    background:"#020504",
    color:"#9fffd3",
    fontFamily:'"Courier New", monospace',
    overflowX:"hidden",
    position:"relative",
  },

  shell:{
    maxWidth:"1680px",
    margin:"0 auto",
    padding:"24px",
    position:"relative",
    zIndex:2,
  },

  scanLine:{
    position:"fixed",
    inset:"0 0 auto 0",
    height:"70px",
    pointerEvents:"none",
    background:
      "linear-gradient(transparent, rgba(111,255,193,.03), transparent)",
    animation:"scan 8s linear infinite",
    zIndex:5,
  },

  header:{
    display:"grid",
    gridTemplateColumns:"1fr auto",
    gap:"24px",
    borderBottom:"1px solid #315f50",
    paddingBottom:"18px",
  },

  microText:{
    color:"#61a989",
    fontSize:"11px",
    letterSpacing:".2em",
  },

  title:{
    color:"#ffd45e",
    fontSize:"28px",
    margin:"8px 0 4px",
    letterSpacing:".08em",
  },

  subtitle:{
    color:"#6fffc1",
    fontSize:"13px",
    letterSpacing:".18em",
  },

  headerStatus:{
    display:"grid",
    justifyItems:"end",
    gap:"6px",
    fontSize:"11px",
    color:"#7fb699",
  },

  returnLink:{
    color:"#ff9f52",
    textDecoration:"none",
  },

  readout:{
    display:"grid",
    gridTemplateColumns:"repeat(4,1fr)",
    marginTop:"16px",
    borderLeft:"1px solid #315f50",
    borderTop:"1px solid #315f50",
  },

  readoutCell:{
    borderRight:"1px solid #315f50",
    borderBottom:"1px solid #315f50",
    minHeight:"62px",
    display:"grid",
    alignContent:"center",
    gap:"6px",
    padding:"10px 12px",
    fontSize:"10px",
    color:"#5f9279",
  },

  dashboard:{
    display:"grid",
    gridTemplateColumns:
      "240px 1fr 240px",
    gap:"14px",
    marginTop:"14px",
  },
  column:{
    minWidth:0,
  },

  centerColumn:{
    minWidth:0,
  },

  sectionTitle:{
    minHeight:"32px",
    display:"flex",
    alignItems:"center",
    padding:"7px 10px",
    border:"1px solid #315f50",
    background:"rgba(111,255,193,.03)",
    color:"#ffd45e",
    fontSize:"11px",
    letterSpacing:".14em",
  },

  jobList:{
    display:"grid",
    gap:"8px",
    marginTop:"8px",
  },

  jobNode:{
    width:"100%",
    textAlign:"left",
    border:"1px solid #315f50",
    padding:"11px",
    cursor:"pointer",
    color:"#9fffd3",
    transition:"150ms ease",
  },

  jobTop:{
    display:"flex",
    justifyContent:"space-between",
    fontSize:"10px",
    color:"#65977d",
  },

  jobCode:{
    color:"#ff9f52",
  },

  jobYears:{
    color:"#61a989",
  },

  company:{
    marginTop:"8px",
    color:"#6fffc1",
    fontSize:"14px",
    letterSpacing:".08em",
  },

  role:{
    marginTop:"5px",
    color:"#82ab97",
    fontSize:"10px",
    lineHeight:1.5,
  },

  selectedPanel:{
    marginTop:"8px",
    border:"1px solid #315f50",
    padding:"18px",
    display:"grid",
    gap:"18px",
  },

  selectedTop:{
    borderBottom:"1px solid #315f50",
    paddingBottom:"12px",
  },

  selectedCompany:{
    color:"#6fffc1",
    fontSize:"20px",
    letterSpacing:".08em",
  },

  selectedRole:{
    color:"#7fae99",
    marginTop:"6px",
    fontSize:"11px",
  },

  reviewSection:{
    display:"grid",
    gap:"10px",
    borderBottom:"1px solid #244338",
    paddingBottom:"14px",
  },

  reviewLabel:{
    color:"#ffd45e",
    fontSize:"11px",
    letterSpacing:".15em",
  },

  reviewText:{
    color:"#95cdb1",
    fontSize:"13px",
    lineHeight:1.8,
  },

  reviewGrid:{
    display:"flex",
    flexWrap:"wrap",
    gap:"8px",
  },

  reviewChip:{
    padding:"6px 10px",
    border:"1px solid #315f50",
    color:"#6fffc1",
    fontSize:"11px",
    background:"rgba(111,255,193,.04)",
  },

  reviewBullet:{
    color:"#8ebea5",
    fontSize:"12px",
    lineHeight:1.8,
  },

  reviewBulletGreen:{
    color:"#6fffc1",
    fontSize:"12px",
    lineHeight:1.8,
  },

  timeline:{
    marginTop:"14px",
  },

  timelineTrack:{
    display:"grid",
    gridTemplateColumns:"repeat(5,minmax(110px,1fr))",
    border:"1px solid #315f50",
    borderTop:0,
    overflowX:"auto",
  },

  timelineNode:{
    position:"relative",
    background:"transparent",
    border:0,
    borderRight:"1px solid #315f50",
    minHeight:"100px",
    minWidth:"115px",
    cursor:"pointer",
    color:"#6fffc1",
    padding:"16px 8px",
  },

  timelineDot:{
    display:"block",
    width:"8px",
    height:"8px",
    margin:"0 auto 10px",
  },

  timelineYear:{
    display:"block",
    textAlign:"center",
    color:"#ff9f52",
    fontSize:"9px",
  },

  timelineCompany:{
    display:"block",
    marginTop:"8px",
    color:"#79b89c",
    fontSize:"9px",
    textAlign:"center",
  },

  timelineLine:{
    position:"absolute",
    top:"20px",
    right:"-50%",
    width:"100%",
    height:"1px",
    background:"#315f50",
    zIndex:-1,
  },

  sectorList:{
    display:"grid",
    gap:"8px",
    marginTop:"8px",
  },

  sectorNode:{
    display:"grid",
    gridTemplateColumns:"32px 1fr 8px",
    alignItems:"center",
    border:"1px solid",
    minHeight:"42px",
    padding:"8px",
    fontSize:"10px",
  },

  sectorNumber:{
    color:"#ff9f52",
  },

  sectorName:{
    letterSpacing:".08em",
  },

  statusLight:{
    width:"7px",
    height:"7px",
  },

  summaryPanel:{
    border:"1px solid #315f50",
    marginTop:"14px",
    padding:"12px",
  },

  summaryTitle:{
    color:"#ffd45e",
    fontSize:"10px",
    borderBottom:"1px solid #315f50",
    paddingBottom:"8px",
  },

  summaryText:{
    color:"#5d9377",
    fontSize:"10px",
    marginTop:"12px",
  },

  progression:{
    display:"grid",
    justifyItems:"center",
    gap:"4px",
    marginTop:"12px",
    color:"#6fffc1",
    fontSize:"9px",
  },

  footer:{
    display:"flex",
    justifyContent:"space-between",
    flexWrap:"wrap",
    gap:"12px",
    marginTop:"18px",
    paddingTop:"14px",
    borderTop:"1px solid #315f50",
    color:"#5d9377",
    fontSize:"10px",
    letterSpacing:".08em",
  },

}; 