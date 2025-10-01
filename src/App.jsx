import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, ExternalLink, Download, Github, Linkedin, Award, Briefcase, GraduationCap, BookOpen, Wrench, Star } from "lucide-react";
import { Card, CardContent } from "./components/ui/card";
import { Badge } from "./components/ui/badge";
import { Button } from "./components/ui/button";

const profile = {
  name: "Rohan Kishor Shinde",
  title: "Technical Solutions Engineer • AI/ML & Data Platforms",
  location: "Pune, India",
  phone: "+91 83088 32789",
  email: "shinderohan115@gmail.com",
  social: [
    { label: "GitHub", icon: Github, href: "#" },
    { label: "LinkedIn", icon: Linkedin, href: "#" },
  ],
};

const education = [
  {
    school: "SRM University",
    degree: "B.Tech in Computer Science and Engineering (with IT)",
    period: "Sep 2020 – May 2024",
    details: ["CGPA: 9.74", "GRE: 321 (V154/Q167/AWA 4.5)", "IELTS: 8.5 (L9/R9/W7.5/S7.5)"],
  },
];

const experience = [
  {
    company: "Databricks",
    role: "Technical Solutions Engineer",
    location: "Bangalore, India",
    period: "Jan 2024 – Present",
    highlights: [
      "Promoted from intern to full‑time based on performance.",
      "Optimized enterprise workloads on Databricks across AWS & Azure; tuned Spark jobs (Python/SQL).",
      "Managed cloud architecture, autoscaling & cost efficiency for Lakehouse deployments.",
      "Deployed & refined AI/ML endpoints and Vector Search to improve latency & reliability.",
      "Governed Unity Catalog policies, lineage tracking & compliance across workspaces.",
      "Automated diagnostics for logs, pipeline health and environment bootstrapping.",
      "Authored company‑wide KBs & best practices; on‑call for critical escalations.",
      "Partnered with Product/Engineering/SAs to channel customer feedback into features.",
    ],
  },
  {
    company: "Accenture",
    role: "Packaged Application Developer Intern",
    location: "Bangalore, India",
    period: "Jun 2023 – Jul 2023",
    highlights: [
      "Built cloud‑native Java/Spring microservices on AWS with Docker.",
      "Supported schema design on RDS; collaborated via Bitbucket workflows.",
    ],
  },
  {
    company: "Bleezur",
    role: "Software Development Intern",
    location: "Bangalore, India",
    period: "Aug 2022 – May 2023",
    highlights: [
      "Developed full‑stack MERN apps integrating WhatsApp Business API & AI chatbots.",
      "Built Angular/React components for enterprise ITSM workflows.",
    ],
  },
];

const certifications = [
  { issuer: "AWS", items: ["Solutions Architect – Professional", "Machine Learning – Specialty", "Data Engineer – Associate"]},
  { issuer: "Databricks", items: ["Data Engineer – Associate", "Data Engineer – Professional", "Generative AI Engineer – Associate"]},
];

const publications = [
  "A Hybrid Explainable AI Framework for Enhancing Trust and Transparency in Autonomous Vehicles (2025, ICESCI)",
  "Adaptive Multimodal Learning for Robot Decision‑Making in Dynamic Environments (2025, ICCAR)",
  "Enhancing Privacy in Distributed AI Systems Through Decentralized Federated Learning (2025, GCET)",
  "BERT: A Paradigm Shift in Natural Language Processing (2024, ICI SDAIA)",
  "Student Performance Prediction Using AI‑ML and Business Intelligence (2024, ICCCAA – Best Paper)",
  "Heart Disease Prediction using Jellyfish Search Optimization and Deep Residual Networks (2023, SSRG – Best Paper)",
  "Bio‑Inspired Spiking Neural Networks for Real‑Time Biomedical Signal Processing (2025, IIIIT – Under Publication)",
];

const projects = [
  { title: "Toxic Voice Classification with CNN‑LSTM & AI‑SHAP", period: "Aug 2023 – Nov 2023", blurb: "Explainable hybrid models for detecting offensive speech." },
  { title: "Emotion‑Based Chatbot for Song Recommendations", period: "May 2023 – Jul 2023", blurb: "NLP‑driven sentiment detection recommending music." },
  { title: "F1 Simulation using NEAT & RNN", period: "Jan 2023 – Apr 2023", blurb: "Reinforcement learning‑based racing simulation." },
  { title: "IoT‑Enabled Smart Doorbell", period: "Jun 2022 – Nov 2022", blurb: "Arduino & sensors for real‑time alerts." },
  { title: "Mini Compiler ‘Nexus’", period: "Feb 2022 – May 2022", blurb: "Translating algorithmic code to assembly (Dijkstra, QuickSort)." },
];

const skills = {
  Programming: ["Python", "Java", "C++", "JavaScript", "TypeScript", "SQL", "R", "MATLAB", "Bash"],
  Frameworks: ["Apache Spark", "PySpark", "TensorFlow", "PyTorch", "Keras", "scikit‑learn", "Pandas", "NumPy", "Matplotlib", "React", "Angular", "Node.js", "Spring Boot", "Flask", "FastAPI"],
  Cloud: ["AWS (EC2, S3, RDS, Lambda, SageMaker, Athena, Glue, Redshift)", "Azure Data Lake", "Databricks Lakehouse", "Delta Lake", "Unity Catalog", "Snowflake"],
  ML: ["CNN", "RNN/LSTM", "Generative AI", "LLMs (BERT, GPT)", "Explainable AI (SHAP, LIME)", "Feature Engineering", "HPO", "Reinforcement Learning (NEAT, PPO, DQN)"],
  DataEng: ["Airflow", "AWS Step Functions", "Kafka", "Kinesis", "Modeling & Warehousing", "Batch/Stream", "ETL/ELT Optimization"],
  DevOps: ["Docker", "Kubernetes", "Terraform", "Jenkins", "GitHub Actions", "Bitbucket Pipelines", "Monitoring (Prometheus, Grafana)"],
  Security: ["TCP/IP", "DNS", "DHCP", "VPN", "SNMP", "IDS/IPS", "Wireshark/TCPdump", "Cloud Security", "IAM/RBAC"],
  Databases: ["MySQL", "PostgreSQL", "MongoDB", "Cassandra", "SQLite"],
};

const honors = [
  "3rd Place – Semicolon 8.0 (SRM Hackathon)",
  "2nd Place – Codigo (NWC Competitive Coding)",
  "Rotary Club International – Active Member",
  "Class Representative (IT, SRM) – 3 years",
  "Literary Head – Networking & Communications Association",
  "Volunteering: blood donation, tree planting, cleanliness & awareness drives",
];

const Section = ({ icon: Icon, title, children }) => (
  <section className="scroll-mt-24" id={title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}>
    <div className="flex items-center gap-2 mb-4">
      <Icon className="h-5 w-5" />
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
    </div>
    <Card className="border-border/60 shadow-sm">
      <CardContent className="p-6 space-y-4">{children}</CardContent>
    </Card>
  </section>
);

const Chip = ({ children }) => (
  <Badge variant="secondary" className="rounded-full px-3 py-1 text-sm font-medium">{children}</Badge>
);

export default function App() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background to-muted/20 text-foreground antialiased">
      <header className="sticky top-0 z-30 backdrop-blur supports-[backdrop-filter]:bg-white/80 border-b border-border/60">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-2xl bg-primary/10 grid place-items-center font-bold">RS</div>
            <span className="font-semibold">Rohan Shinde</span>
          </div>
          <nav className="hidden md:flex gap-4 text-sm">
            {["Experience","Education","Certifications","Publications","Projects","Skills","Honors"].map((t) => (
              <a key={t} href={`#${t.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`} className="hover:underline underline-offset-4">{t}</a>
            ))}
          </nav>
          <div className="flex gap-2">
            <Button variant="secondary" asChild>
              <a href="#contact"><ExternalLink className="h-4 w-4 mr-2"/>Contact</a>
            </Button>
            <Button variant="default" onClick={() => window.print()}>
              <Download className="h-4 w-4 mr-2"/>Save PDF
            </Button>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-4 pt-10 pb-6">
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="grid md:grid-cols-[1.2fr_.8fr] gap-6 items-start">
          <Card className="border-border/60 shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <h1 className="text-3xl font-bold tracking-tight">{profile.name}</h1>
                  <p className="mt-1 text-muted-foreground">{profile.title}</p>
                </div>
                <div className="h-16 w-16 md:h-20 md:w-20 rounded-2xl bg-primary/10 grid place-items-center text-lg font-bold">RS</div>
              </div>
              <div id="contact" className="mt-4 grid sm:grid-cols-2 gap-2 text-sm">
                <div className="flex items-center gap-2"><MapPin className="h-4 w-4"/> {profile.location}</div>
                <a className="flex items-center gap-2 hover:underline" href={`tel:${profile.phone.replace(/\s/g, "")}`}><Phone className="h-4 w-4"/> {profile.phone}</a>
                <a className="flex items-center gap-2 hover:underline" href={`mailto:${profile.email}`}><Mail className="h-4 w-4"/> {profile.email}</a>
                <div className="flex items-center gap-3">
                  {profile.social.map((s) => (
                    <a key={s.label} href={s.href} className="inline-flex items-center gap-1 hover:underline"><s.icon className="h-4 w-4"/>{s.label}</a>
                  ))}
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Technical Solutions Engineer at Databricks with end‑to‑end experience in Spark performance, AI/ML systems, Vector Search, and Lakehouse reliability across AWS & Azure. Passionate about trustworthy AI and real‑world impact.
              </p>
            </CardContent>
          </Card>

          <Card className="border-border/60 shadow">
            <CardContent className="p-6 space-y-3">
              <div className="flex items-center gap-2"><Award className="h-4 w-4"/><h3 className="font-semibold">At a Glance</h3></div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <Stat kpi="9.74" label="CGPA"/>
                <Stat kpi="321" label="GRE" sub="V154/Q167/AWA 4.5"/>
                <Stat kpi="8.5" label="IELTS" sub="L9/R9/W7.5/S7.5"/>
                <Stat kpi="3+" label="Internships/Industry"/>
              </div>
              <div className="pt-2 flex flex-wrap gap-2">
                {["Spark Tuning","Unity Catalog","Vector Search","AWS & Azure","GenAI"].map((t) => <Chip key={t}>{t}</Chip>)}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </section>

      <div className="mx-auto max-w-6xl px-4 pb-14 space-y-10">
        <Section icon={Briefcase} title="Experience">
          <div className="space-y-6">
            {experience.map((job) => (
              <div key={job.company} className="grid md:grid-cols-[1fr_3fr] gap-4">
                <div>
                  <h3 className="font-semibold">{job.role}</h3>
                  <p className="text-sm text-muted-foreground">{job.company} • {job.location}</p>
                  <p className="text-xs text-muted-foreground mt-1">{job.period}</p>
                </div>
                <ul className="list-disc pl-5 space-y-1 text-sm">
                  {job.highlights.map((h, i) => <li key={i}>{h}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section icon={GraduationCap} title="Education">
          {education.map((e) => (
            <div key={e.school} className="grid md:grid-cols-[1fr_3fr] gap-4">
              <div>
                <h3 className="font-semibold">{e.school}</h3>
                <p className="text-sm text-muted-foreground">{e.degree}</p>
                <p className="text-xs text-muted-foreground mt-1">{e.period}</p>
              </div>
              <div className="flex flex-wrap gap-2 items-center">
                {e.details.map((d) => <Chip key={d}>{d}</Chip>)}
              </div>
            </div>
          ))}
        </Section>

        <Section icon={Star} title="Certifications">
          <div className="grid md:grid-cols-2 gap-6">
            {certifications.map((c) => (
              <div key={c.issuer}>
                <h3 className="font-semibold mb-2">{c.issuer}</h3>
                <ul className="list-disc pl-5 space-y-1 text-sm">
                  {c.items.map((it) => <li key={it}>{it}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section icon={BookOpen} title="Publications">
          <ul className="list-disc pl-5 space-y-1 text-sm">
            {publications.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </Section>

        <Section icon={Wrench} title="Projects">
          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((p) => (
              <Card key={p.title} className="border-border/30">
                <CardContent className="p-5">
                  <h3 className="font-semibold">{p.title}</h3>
                  <p className="text-xs text-muted-foreground mb-2">{p.period}</p>
                  <p className="text-sm">{p.blurb}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </Section>

        <Section icon={Wrench} title="Skills">
          <div className="grid md:grid-cols-2 gap-6">
            {Object.entries(skills).map(([k, v]) => (
              <div key={k}>
                <h3 className="font-semibold mb-2">{k.replace(/([A-Z])/g, ' $1').trim()}</h3>
                <div className="flex flex-wrap gap-2">
                  {v.map((s) => <Chip key={s}>{s}</Chip>)}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section icon={Award} title="Honors & Activities">
          <ul className="list-disc pl-5 space-y-1 text-sm">
            {honors.map((h) => <li key={h}>{h}</li>)}
          </ul>
        </Section>

        <footer className="text-center text-xs text-muted-foreground pt-8">
          <p>© {new Date().getFullYear()} {profile.name}. Built with React + Tailwind. Print to save as PDF.</p>
        </footer>
      </div>
    </main>
  );
}

function Stat({ kpi, label, sub }) {
  return (
    <div className="rounded-2xl border border-border/60 p-3">
      <div className="text-2xl font-bold leading-none">{kpi}</div>
      <div className="text-xs text-muted-foreground mt-1">{label}</div>
      {sub && <div className="text-[10px] text-muted-foreground/80 mt-1">{sub}</div>}
    </div>
  );
}
