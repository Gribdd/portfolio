import { useState } from "react";
import { ThemeProvider } from "next-themes";
import { Github, Linkedin, Mail } from "lucide-react";
import "./site/site.css";
import Sidebar from "./site/Sidebar";
import Projects from "./site/Projects";
import Icon from "./site/Icon";
import EmailLink from "./site/EmailLink";
import { education, experience, highlights, profile, results, stack, stackPreview, stats, work } from "./site/content";

const external = { target: "_blank", rel: "noopener noreferrer" };

function Section({ id, number, action, headGap = "mb-8", children }) {
  return (
    <section id={id} className="py-14">
      <div className={`flex items-center justify-between ${headGap}`}>
        <h2 className="font-mono text-[14px] leading-5 text-gray-400">{number} — {id}</h2>
        {action && (
          <a href={action.href} {...external} className="font-mono text-[11px] uppercase leading-[16.5px] tracking-wider text-gray-500 hover:text-ink">
            {action.label}
          </a>
        )}
      </div>
      {children}
    </section>
  );
}

function Portrait() {
  if (profile.portrait) {
    return <img src={profile.portrait} alt={profile.name} className="profile-fade block aspect-square w-full object-cover grayscale" />;
  }
  return (
    <div aria-hidden="true" className="profile-fade grid aspect-square w-full select-none place-items-center">
      <span className="monogram font-mono text-[232px] leading-none tracking-[-0.06em]">AL</span>
    </div>
  );
}

function Hero() {
  const socials = [["github", profile.github], ["linkedin", profile.linkedin], ["resume", profile.resume]];
  return (
    <section className="relative pb-16 pt-20 sm:pt-28">
      <div className="grid gap-9 sm:grid-cols-[18rem_1fr] sm:items-stretch sm:gap-10">
        <div className="reveal w-full sm:max-w-[18rem]"><Portrait /></div>
        <div className="reveal sm:flex sm:h-full sm:flex-col" style={{ animationDelay: "80ms" }}>
          <h1 className="font-mono text-3xl leading-none sm:text-[2.15rem]">{profile.name}</h1>
          {profile.intro.map((text, i) => (
            <p key={text} className={`intro-copy text-[15px] text-gray-600 sm:text-[13.5px] ${i ? "mt-5 sm:mt-2" : "mt-6 sm:mt-3.5"}`}>{text}</p>
          ))}
          <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[12px] leading-[18px] text-gray-500 sm:mt-auto sm:pt-3">
            {socials.map(([label, href]) => (
              <a key={label} href={href} {...external} className="hover:text-ink">{label} ↗</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Highlights() {
  return (
    <>
      <section aria-label="Highlights" className="border-t py-5">
        <div className="grid grid-cols-3 divide-x">
          {highlights.map((h) => (
            <div key={h.title} className="flex flex-col gap-2 px-3 first:pl-0 sm:flex-row sm:items-center sm:gap-3 sm:px-5">
              <Icon name={h.icon} size={20} className="shrink-0" />
              <div className="font-mono">
                <div className="text-[12px] font-semibold leading-[15px]">{h.title}</div>
                <div className="mt-1 text-[9px] uppercase leading-[1.25] tracking-wider text-gray-500 sm:text-[10px]">{h.note}</div>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section aria-label="In numbers" className="grid grid-cols-3 divide-x border-t">
        {stats.map((s) => (
          <div key={s.label} className="px-3 py-6 first:pl-0 sm:px-5">
            <div className="font-mono text-[18px] leading-none">{s.value}<span className="text-gray-300">{s.suffix}</span></div>
            <div className="mt-2 font-mono text-[11px] uppercase leading-[16.5px] tracking-wider text-gray-500">{s.label}</div>
          </div>
        ))}
      </section>
    </>
  );
}

function Timeline({ entries }) {
  return entries.map((e) => (
    <article key={e.role} className="grid grid-cols-1 items-baseline gap-x-3 border-t py-2.5 last-of-type:border-b sm:grid-cols-[128px_1fr_200px]">
      <span className="font-mono text-[11px] leading-[16.5px] text-gray-400">{e.dates}</span>
      <h3 className="text-[14px] font-medium leading-[21px]">{e.role}</h3>
      <span className="text-[13px] leading-[19.5px] text-gray-500 sm:text-right">{e.company}</span>
      {e.points && (
        <ul className="mb-2 mt-2 list-disc space-y-1 pl-4 text-[13px] leading-[1.625] text-gray-600 marker:text-gray-300 sm:col-span-2 sm:col-start-2">
          {e.points.map((p) => <li key={p}>{p}</li>)}
        </ul>
      )}
    </article>
  ));
}

function ResumeFeature() {
  return (
    <section aria-label="Resume" className="pt-10">
      <a href={profile.resume} {...external} className="group flex items-center gap-4 py-3 sm:gap-6">
        <span aria-hidden="true" className="grid h-[108px] w-[108px] shrink-0 place-items-center rounded-lg bg-gray-50 sm:h-28 sm:w-28">
          <span className="flex h-[84px] w-[62px] flex-col gap-[5px] border bg-paper p-2 shadow-[0_8px_22px_-14px_rgba(10,10,10,0.25)] transition-transform group-hover:-translate-y-0.5">
            <span className="mb-0.5 font-mono text-[7px] leading-none">Allen Lozada</span>
            {[100, 88, 94, 70, 100, 82, 60].map((w, i) => (
              <span key={i} className="h-[2px] bg-gray-200" style={{ width: `${w}%` }} />
            ))}
          </span>
        </span>
        <span className="block">
          <span className="flex items-center gap-2 font-mono text-[10px] uppercase leading-[15px] tracking-wider">
            <span className="rounded-full bg-ink px-2 py-0.5 text-paper">2026</span>
            <span className="text-gray-400">PDF</span>
          </span>
          <span className="mt-2 block text-[16px] font-semibold leading-[22px]">Resume</span>
          <span className="mt-1 block text-[14px] leading-relaxed text-gray-500">Roles, results and skills on one page, ready to download or print.</span>
          <span className="mt-2 block font-mono text-[11px] leading-[16.5px] text-gray-500 group-hover:text-ink">Open the PDF →</span>
        </span>
      </a>
    </section>
  );
}

function Stack() {
  const [all, setAll] = useState(false);
  return (
    <div id="stack" className="mt-7 scroll-mt-6">
      <h3 className="mb-4 font-mono text-[11px] uppercase leading-[16.5px] tracking-wider text-gray-400">Stack</h3>
      <div className="flex flex-wrap gap-2 font-mono text-[12px] leading-[18px]">
        {(all ? stack : stack.slice(0, stackPreview)).map((s) => (
          <span key={s} className="rounded-md border bg-paper px-2.5 py-1 text-gray-600">{s}</span>
        ))}
        <button type="button" aria-expanded={all} onClick={() => setAll(!all)} className="rounded-md border border-dashed border-gray-300 px-2.5 py-1 text-gray-500 hover:text-ink">
          {all ? "− less" : "+ more"}
        </button>
      </div>
    </div>
  );
}

const contacts = [
  { icon: Github, title: "GitHub", note: "@Gribdd", href: profile.github, ...external },
  { icon: Linkedin, title: "LinkedIn", note: "allen-lozada", href: profile.linkedin, ...external },
];

function ContactTile({ icon: Glyph, title, note }) {
  return (
    <>
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border bg-paper"><Glyph size={16} strokeWidth={1.4} aria-hidden="true" /></span>
      <span>
        <span className="block text-[13px] font-medium leading-snug group-hover:opacity-60">{title}</span>
        <span className="block font-mono text-[9.5px] uppercase leading-[14.25px] tracking-wider text-gray-400">{note}</span>
      </span>
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <div id="top" aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="halftone halftone-wide mask-tr absolute right-0 top-0 h-[70vh] w-[65vw] opacity-[0.16]" />
        <div className="halftone mask-bl absolute bottom-0 left-0 h-[60vh] w-[55vw] opacity-[0.13]" />
      </div>
      <Sidebar />
      <main className="site-main relative z-10 overflow-x-clip">
        <div className="mx-auto max-w-2xl px-6">
          <Hero />
          <Highlights />
          <div aria-hidden="true" className="halftone halftone-wide mask-fade-x my-2 h-6 w-full opacity-[0.18]" />
          <ResumeFeature />

          <Section id="experience" number="01" headGap="mb-6" action={{ label: "Full history →", href: profile.resume }}>
            <Timeline entries={experience} />
            <Stack />
          </Section>

          <Section id="results" number="02">
            <div className="grid gap-3 sm:grid-cols-3">
              {results.map((c) => (
                <div key={c.title} className="relative flex min-h-[168px] flex-col items-center rounded-xl bg-gradient-to-b from-gray-50 to-paper px-4 py-5 text-center shadow-[0_8px_22px_-14px_rgba(10,10,10,0.25)]">
                  <span className="pointer-events-none absolute inset-[5px] rounded-lg border border-gray-200/70" />
                  <span className="grid h-9 w-9 place-items-center rounded-md border bg-paper"><Icon name={c.icon} size={18} /></span>
                  <h3 className="mt-3 text-[13px] font-semibold leading-snug">{c.title}</h3>
                  <p className="mt-1 font-mono text-[9.5px] uppercase leading-[14.25px] tracking-wider text-gray-400">{c.org}</p>
                  <p className="mt-3 font-mono text-[9px] uppercase leading-[13.5px] tracking-[0.16em] text-gray-400">{c.note}</p>
                </div>
              ))}
            </div>
          </Section>

          <Section id="work" number="03">
            {work.map((w) => (
              <article key={w.title} className="flex items-start justify-between gap-6 border-t py-5 last:border-b">
                <div>
                  <h3 className="text-[15px] font-medium leading-[22.5px]">{w.title}</h3>
                  <p className="mt-1 text-[14px] leading-5 text-gray-500">{w.body}</p>
                </div>
                <span className="mt-0.5 shrink-0 font-mono text-[12px] leading-[18px] text-gray-400">{w.date}</span>
              </article>
            ))}
          </Section>

          <Section id="projects" number="04" action={{ label: "All projects →", href: `${profile.github}?tab=repositories` }}>
            <Projects />
          </Section>

          <Section id="education" number="05" headGap="mb-6">
            <Timeline entries={education} />
          </Section>

          <Section id="contact" number="06" headGap="mb-7">
            <div className="flex flex-wrap gap-x-8 gap-y-5">
              <EmailLink className="group flex items-center gap-3">
                {(copied) => <ContactTile icon={Mail} title="Email" note={copied ? "Address copied" : profile.email} />}
              </EmailLink>
              {contacts.map(({ icon, title, note, ...link }) => (
                <a key={title} {...link} className="group flex items-center gap-3">
                  <ContactTile icon={icon} title={title} note={note} />
                </a>
              ))}
            </div>
          </Section>

          <div aria-hidden="true" className="halftone halftone-wide mask-fade-x mb-16 mt-2 h-10 w-full opacity-[0.15]" />
        </div>
      </main>
    </ThemeProvider>
  );
}
