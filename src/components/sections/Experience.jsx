import { motion } from "framer-motion";
import { FiBriefcase, FiCalendar, FiMapPin } from "react-icons/fi";

const roles = [
  {
    title: "AI Quality Analyst (Contract)",
    company: "Turing",
    period: "Sep 2026 - Nov 2026",
    location: "Remote",
    summary: "Evaluated AI-generated outputs against analytical and quality standards.",
    bullets: [
      "Evaluated AI-generated outputs for accuracy, relevance, factual consistency, and adherence to structured task guidelines.",
      "Applied analytical rubric criteria to identify edge cases, hallucinations, and quality gaps, supporting reliable model performance.",
    ],
  },
  {
    title: "Junior Software Developer",
    company: "Study Buddy",
    period: "Jul 2026 - Aug 2026",
    location: "Kolkata, India",
    summary:
      "Developed AI-powered software applications and database-driven solutions.",
    bullets: [
      "Built and maintained a data pipeline for a UK job-search workflow, extracting, structuring, cleaning, and validating job-application records for downstream reporting.",
      "Developed an interactive React.js dashboard visualizing job-application activity and cost metrics.",
      "Built backend data APIs with Node.js and Express.js plus PostgreSQL queries for structured data retrieval and reporting.",
    ],
  },
  {
    title: "Data Analyst",
    company: "Dr. Prasanta Banerji Homeopathic Research Clinic",
    period: "Apr 2026 - Jul 2026",
    location: "Kolkata, India",
    summary:
      "Automated workflows and improved healthcare reporting quality.",
    bullets: [
      "Saved 15+ hours per week of manual staff effort by building automated data pipelines with Google Apps Script and Google Workspace.",
      "Reduced data-entry errors by 18% by identifying root causes and adding real-time validation checks.",
      "Delivered structured weekly analytics reports on patient/treatment metrics and operational trends, supporting scheduling and inventory planning.",
    ],
  },
  {
    title: "ADM ISMO Analyst Trainee",
    company: "Cognizant",
    period: "Jan 2026 - Apr 2026",
    location: "India",
    summary:
      "Supported enterprise applications through monitoring, incident resolution, and ITIL-based service management.",
    bullets: [
      "Supported enterprise applications and monitored system performance, helping maintain ~99.9% uptime under ITIL incident management practices.",
      "Triaged, documented, and escalated ERP application issues within SLA timelines with clear status summaries.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-28 bg-slate-950/45">
      <div className="section-shell">
        <div className="max-w-3xl">
          <div className="section-label">Experience</div>
          <h2 className="section-title">Professional experience in data analysis, automation, software development, and enterprise support.</h2>
        </div>

        <div className="mt-10 grid gap-5">
          {roles.map((role, index) => (
            <motion.article
              key={`${role.company}-${role.title}`}
              className="panel panel-hover p-5 sm:p-7"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-white">{role.title}</h3>
                  <div className="mt-2 flex items-center gap-2 text-sm font-bold text-sky-200">
                    <FiBriefcase aria-hidden="true" />
                    {role.company}
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 text-xs font-bold text-slate-300">
                  <span className="tag"><FiCalendar className="mr-2" aria-hidden="true" />{role.period}</span>
                  <span className="tag"><FiMapPin className="mr-2" aria-hidden="true" />{role.location}</span>
                </div>
              </div>

              <p className="muted-copy mt-5">{role.summary}</p>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {role.bullets.map((bullet) => (
                  <li key={bullet} className="rounded-lg border border-slate-800 bg-slate-950/38 p-4 text-sm leading-6 text-slate-300">
                    {bullet}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
