import Link from "next/link";
import {
  ArrowRight, Award, Briefcase, Download, Gamepad2, Github, GraduationCap,
  Languages, Mail, MapPin, Phone, type LucideIcon,
} from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { mockEducation, mockJobs } from "@/lib/mockData";

export const metadata = {
  title: "Resume — Nguyen Hoang Gia Bao",
  description: "Nguyen Hoang Gia Bao is a Unity Game Developer at Rainbow 5S Game Studio, building C# gameplay systems and custom Unity Editor tools for casual and puzzle games.",
};

const awards = [
  {
    date: "Jul 2026",
    title: "2nd Prize – Prompt To Play Game Jam 2026",
    issuer: "VNGGames",
  },
  {
    date: "Aug 2026",
    title: "The Best Student of the Subject: Data Structures and Algorithms",
    issuer: "University of Greenwich",
  },
];

const skills = [
  { group: "Programming", details: "C#, gameplay systems, AI, multiplayer (Photon Fusion)" },
  { group: "Unity", details: "Unity 6 (URP), 2D/3D, physics, UI, custom Editor tools" },
  { group: "Game Design", details: "Gameplay mechanics, level design, narrative, boss encounters, difficulty balancing, game feel" },
  { group: "Tools", details: "Git/GitHub, Visual Studio, Photoshop, After Effects, Audition" },
  { group: "Soft Skills", details: "Problem-solving, teamwork, time management, self-directed learning" },
];

const card = "rounded-sm border border-[var(--border-md)] bg-[var(--bg-card)] p-6 sm:p-7";
const dateStyle = "text-xs leading-relaxed text-[var(--text-2)]";
const contactLink = "inline-flex items-center gap-2 hover:text-[var(--text)] hover:underline";

function SectionTitle({ icon: Icon, children }: { icon: LucideIcon; children: string }) {
  return (
    <div className="mb-6 flex items-center gap-3">
      <span aria-hidden="true" className="h-px w-8 bg-[var(--primary)]" />
      <Icon aria-hidden="true" size={16} className="text-[var(--primary)]" />
      <h2 className="text-3xl">{children}</h2>
    </div>
  );
}

export default function ResumePage() {
  return (
    <main className="min-h-screen pt-[60px]">
      <header className="line-grid relative overflow-hidden border-b border-[var(--border-md)] py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 h-[500px] w-[500px]"
          style={{ background: "radial-gradient(ellipse at top right, rgba(56,189,248,0.09) 0%, transparent 60%)" }}
        />

        <div className="relative mx-auto max-w-5xl px-6 lg:px-12">
          <div className="flex flex-wrap items-start justify-between gap-6">
            <h1 className="text-[clamp(52px,9vw,110px)] leading-[0.88]">Resume</h1>
            <a
              href="/CV_NguyenHoangGiaBao_UnityGameDeveloper.pdf"
              download
              className="inline-flex items-center gap-2 rounded-sm border border-[var(--border-md)] px-5 py-3 text-[11px] tracking-[0.12em] text-[var(--text-2)] transition-colors hover:border-[var(--primary)] hover:text-[var(--text)]"
            >
              <Download aria-hidden="true" size={14} /> DOWNLOAD PDF
            </a>
          </div>

          <div className="mt-8 border-t border-[var(--border-md)] pt-8">
            <h2 className="mb-1 text-2xl">Nguyen Hoang Gia Bao</h2>
            <p className="mb-4 text-xs uppercase tracking-[0.12em] text-[var(--primary)]">
              Unity Game Developer
            </p>
            <p className="max-w-2xl text-sm leading-[1.85] text-[var(--text-2)]">
              My Unity projects span 2D action platformers, top-down action RPGs, and 3D co-op
              survival horror. At Rainbow 5S Game Studio, I developed a game from prototype to
              final build. My studio work also includes programming reward and level progression
              systems in C# for casual and puzzle games and building Unity Editor tools that
              help my team create and validate levels.
            </p>

            <address className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-xs not-italic text-[var(--text-2)]">
              <span className="inline-flex items-center gap-2">
                <MapPin aria-hidden="true" size={14} /> Ho Chi Minh City, Vietnam
              </span>
              <a href="mailto:bao.nhgia05@gmail.com" className={contactLink}>
                <Mail aria-hidden="true" size={14} /> bao.nhgia05@gmail.com
              </a>
              <a href="tel:+84779772309" className={contactLink}>
                <Phone aria-hidden="true" size={14} /> 0779772309
              </a>
              <a href="https://github.com/B4O2309" className={contactLink}>
                <Github aria-hidden="true" size={14} /> B4O2309
              </a>
            </address>
            <Link href="/projects" className="mt-5 inline-flex items-center gap-2 text-xs text-[var(--text)] hover:underline">
              View game projects <ArrowRight aria-hidden="true" size={14} />
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-5xl space-y-16 px-6 py-16 lg:px-12">
        <section>
          <SectionTitle icon={Briefcase}>Work Experience</SectionTitle>
          <div className="space-y-5">
            {mockJobs.map((job) => (
              <article key={job.id} className={card}>
                <div className="mb-1 flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-xl">{job.jobTitle}</h3>
                  <p className={dateStyle}>{job.startDate} — {job.endDate ?? "Present"}</p>
                </div>
                <p className="mb-4 text-sm text-[var(--text)]">{job.company}</p>
                <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--text-2)] marker:text-[var(--primary)]">
                  {job.responsibilities.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section>
          <SectionTitle icon={GraduationCap}>Education</SectionTitle>
          <div className="grid gap-5 sm:grid-cols-2">
            {mockEducation.map((edu) => (
              <article key={edu.id} className={card}>
                <h3 className="mb-2 text-xl">{edu.school}</h3>
                <p className={dateStyle}>{edu.startDate} — {edu.endDate ?? "Present"}</p>
                <p className="mb-1 mt-4 text-sm">{edu.summary}</p>
                {edu.tags.map((tag) => <p key={tag} className="text-sm text-[var(--text-2)]">{tag}</p>)}
              </article>
            ))}
          </div>
        </section>

        <section>
          <SectionTitle icon={Award}>Honors &amp; Awards</SectionTitle>
          <ul className="space-y-5">
            {awards.map((award) => (
              <li key={award.title} className={card}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-xl leading-tight">{award.title}</h3>
                  <span className={dateStyle}>{award.date}</span>
                </div>
                <p className="mt-1 text-sm text-[var(--text-2)]">{award.issuer}</p>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <SectionTitle icon={Gamepad2}>Skills</SectionTitle>
          <dl className="divide-y divide-[var(--border-md)] border-y border-[var(--border-md)]">
            {skills.map((skill) => (
              <div key={skill.group} className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:gap-5">
                <dt className="text-sm font-semibold">{skill.group}</dt>
                <dd className="text-sm leading-relaxed text-[var(--text-2)]">{skill.details}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section>
          <SectionTitle icon={Languages}>Languages</SectionTitle>
          <dl className="grid gap-5 sm:grid-cols-2">
            <div className={card}>
              <dt className="text-sm font-semibold">Vietnamese</dt>
              <dd className="mt-1 text-sm text-[var(--text-2)]">Native</dd>
            </div>
            <div className={card}>
              <dt className="text-sm font-semibold">English</dt>
              <dd className="mt-1 text-sm text-[var(--text-2)]">VSTEP B2</dd>
            </div>
          </dl>
        </section>
      </div>

      <Footer maxWidth="max-w-5xl" />
    </main>
  );
}
