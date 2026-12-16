import Image from "next/image";
import InlineLink from "@/components/InlineLink";
import IndexList from "@/components/IndexList";
import { feedConfig } from "@/lib/feedConfig";
import { getAllPosts } from "@/lib/posts";
import { getAllProjects, projectEntry } from "@/lib/projects";
import portrait from "@/public/images/ayush.webp";

const contact = [
  { label: "Email", href: `mailto:${feedConfig.authorEmail}` },
  { label: "GitHub", href: "https://github.com/Ayush-pbh" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ayushpbh/" },
];

const elsewhere = [
  { label: "X", href: feedConfig.xUrl },
  { label: "RSS", href: feedConfig.feedPaths.rss },
];

const proofPoints = [
  "AI Researcher & Applied AI Lead at a stealth startup",
  "Platform SDE 1 at Medial",
  "Founded RaayRocket & Grey Project Studio",
];

type Role = {
  role: string;
  org: string;
  /** Where and when, as one mono line. Only what is confirmed. */
  meta?: string;
  description?: string;
};

// The first `leadRoleCount` entries are set large; the rest are compact rows.
const leadRoleCount = 2;

const experience: Role[] = [
  {
    role: "AI Researcher & Applied AI Lead",
    org: "Stealth startup",
    meta: "Bengaluru · Current",
  },
  {
    role: "Platform SDE 1",
    org: "Medial",
    meta: "Bengaluru",
    description: "Previously SDE Intern at Medial.",
  },
  {
    role: "Software Engineer",
    org: "PostPub",
    meta: "Part-time",
  },
  {
    role: "Software Engineer",
    org: "Indian Institute of Science (IISc)",
    meta: "Bengaluru",
  },
  {
    role: "Founder & Tech Lead",
    org: "Grey Project Studio",
    meta: "Dehradun · 2022–2024",
  },
  {
    role: "Educator",
    org: "Chhanv Foundation",
    meta: "Lucknow · May–Jul 2022",
    description:
      "Designed and delivered a computer-skills curriculum for 40 acid-attack survivors (ages 12–60), enabling digital literacy and financial independence. Built accessibility-first materials for students with impaired vision and light sensitivity, and gave 1:1 hands-on training; students gained competency in MS Word, Excel, and introductory Power BI.",
  },
];

const skills = [
  {
    group: "Languages",
    items: "Python · TypeScript · Rust",
  },
  {
    group: "ML & LLM",
    items:
      "AI agents · LLM infrastructure · agent evals · QLoRA fine-tuning of LLMs & TTS",
  },
  {
    group: "Platform & Infra",
    items:
      "Backend & platform engineering · Next.js · Fastify · PostgreSQL · Docker · BullMQ",
  },
  {
    group: "Product",
    items: "Product · marketing · growth — learned by founding two studios",
  },
];

export default function Home() {
  const posts = getAllPosts();
  // Pinned posts get their own section, so "recent" means recent and the
  // pinned ones aren't shown twice.
  const pinned = posts.filter((post) => post.pinned);
  const recent = posts.filter((post) => !post.pinned).slice(0, 3);
  const featured = getAllProjects().filter((project) => project.featured);

  const toEntry = (post: (typeof posts)[number]) => ({
    key: post.slug,
    href: `/thoughts/${post.slug}`,
    title: post.title,
    date: post.date,
    badges: post.draft ? ["draft"] : [],
  });

  return (
    <>
      {/*
        In the margin beside the masthead on a wide screen — the same column
        the sidenotes use, so the photo reads as part of the spread rather than
        as a header. Below xl there is no margin to sit in, so it falls back
        into the flow above the name.
      */}
      <figure className="rise xs:w-36 mb-10 w-32 xl:absolute xl:top-2 xl:left-full xl:mb-0 xl:ml-14 xl:w-56">
        <Image
          src={portrait}
          alt="Ayush Tripathi, seated in an office."
          placeholder="blur"
          /*
            Served exactly as encoded. next/image would otherwise re-compress
            an already-optimised WebP, and a second lossy pass over skin tones
            is visible at this size. The file is 143KB, so there is nothing
            left for the optimiser to win.
          */
          unoptimized
          className="ink-settle w-full border border-neutral-200"
          priority
        />
      </figure>

      <div className="rise">
        <p className="text-label mb-4 font-mono text-neutral-500 uppercase">
          Applied AI &amp; LLM Platform Engineer · Bengaluru
        </p>
        <h1 className="text-title md:text-display font-serif text-neutral-900">
          Ayush Tripathi
        </h1>

        <div className="mt-8 space-y-5">
          <p className="text-lede text-neutral-900">
            I’m a <strong>self-taught engineer</strong> working on AI systems —
            agents, LLM infrastructure, and the <em>unglamorous plumbing</em>{" "}
            that makes them fast and cheap enough to actually ship. Currently
            leading <strong>applied AI</strong> at a startup.
          </p>

          <p>
            On the platform side: <strong>Platform SDE 1 at Medial</strong>.
            Before that I founded <strong>RaayRocket</strong> and{" "}
            <strong>Grey Project Studio</strong>, where I learned product,
            marketing, and growth — <em>mostly by getting them wrong first</em>.
          </p>

          <p>
            I read, make art, and travel. I write here about startups, systems,
            and <em>whatever I’m currently obsessed with</em>.
          </p>
        </div>

        <ul className="mt-8 space-y-2 border-t border-neutral-200 pt-6">
          {proofPoints.map((point) => (
            <li key={point} className="flex items-baseline gap-3">
              <span aria-hidden="true" className="text-accent">
                —
              </span>
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <ul className="text-label mt-8 flex flex-wrap gap-3 font-mono uppercase">
          {contact.map((link) => (
            <li key={link.label}>
              <InlineLink
                href={link.href}
                className="hover:border-accent hover:text-accent inline-block border border-neutral-300 px-4 py-2 text-neutral-700 no-underline transition-colors"
              >
                {link.label}
              </InlineLink>
            </li>
          ))}
          {elsewhere.map((link) => (
            <li key={link.label}>
              <InlineLink
                href={link.href}
                className="hover:text-accent inline-block px-2 py-2 text-neutral-500 no-underline"
              >
                {link.label}
              </InlineLink>
            </li>
          ))}
        </ul>
      </div>

      <section
        className="rise mt-20"
        style={{ "--rise-index": 2 } as React.CSSProperties}
      >
        <h2 className="text-label mb-4 font-mono text-neutral-500 uppercase">
          Featured work
        </h2>
        <IndexList entries={featured.map(projectEntry)} />
        <p className="mt-4 text-sm text-neutral-500">
          Smaller tools live under{" "}
          <InlineLink href="https://pillowthought.xyz">
            Pillowthought
          </InlineLink>{" "}
          — privacy-first tools for files, images, PDFs, and everyday work,
          mostly in your browser.
        </p>
      </section>

      <section
        className="rise mt-14"
        style={{ "--rise-index": 3 } as React.CSSProperties}
      >
        <h2 className="text-label mb-4 font-mono text-neutral-500 uppercase">
          Experience
        </h2>
        <ol className="space-y-6 border-t border-neutral-200 pt-6">
          {experience.slice(0, leadRoleCount).map((item) => (
            <li key={`${item.role}-${item.org}`}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 className="font-serif text-lg leading-snug text-neutral-900">
                  {item.role}
                  <span className="text-neutral-500"> · {item.org}</span>
                </h3>
                {item.meta && (
                  <span className="text-label shrink-0 font-mono text-neutral-500 uppercase">
                    {item.meta}
                  </span>
                )}
              </div>
              {item.description && (
                <p className="mt-2 max-w-[54ch] text-[0.875rem] leading-relaxed text-neutral-500">
                  {item.description}
                </p>
              )}
            </li>
          ))}
        </ol>
        <ol className="mt-6 border-t border-neutral-200">
          {experience.slice(leadRoleCount).map((item) => (
            <li
              key={`${item.role}-${item.org}`}
              className="border-b border-neutral-200 py-4"
            >
              <div className="grid gap-1 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-6">
                <p>
                  <span className="text-neutral-900">{item.role}</span>
                  <span className="text-neutral-500"> · {item.org}</span>
                </p>
                {item.meta && (
                  <span className="text-label font-mono text-neutral-500 uppercase">
                    {item.meta}
                  </span>
                )}
              </div>
              {item.description && (
                <p className="mt-2 max-w-[54ch] text-[0.875rem] leading-relaxed text-neutral-500">
                  {item.description}
                </p>
              )}
            </li>
          ))}
        </ol>
      </section>

      <section
        className="rise mt-14"
        style={{ "--rise-index": 4 } as React.CSSProperties}
      >
        <h2 className="text-label mb-4 font-mono text-neutral-500 uppercase">
          Skills
        </h2>
        <dl className="space-y-4 border-t border-neutral-200 pt-6">
          {skills.map((skill) => (
            <div
              key={skill.group}
              className="grid gap-1 sm:grid-cols-[10rem_1fr] sm:items-baseline sm:gap-6"
            >
              <dt className="text-label font-mono text-neutral-500 uppercase">
                {skill.group}
              </dt>
              <dd>{skill.items}</dd>
            </div>
          ))}
        </dl>
      </section>

      {pinned.length > 0 && (
        <section
          className="rise mt-14"
          style={{ "--rise-index": 5 } as React.CSSProperties}
        >
          <h2 className="text-label mb-4 font-mono text-neutral-500 uppercase">
            Selected technical writing
          </h2>
          <IndexList entries={pinned.map(toEntry)} />
        </section>
      )}

      <section
        className={pinned.length > 0 ? "rise mt-14" : "rise mt-20"}
        style={{ "--rise-index": 6 } as React.CSSProperties}
      >
        <h2 className="text-label mb-4 font-mono text-neutral-500 uppercase">
          Recent writing
        </h2>
        <IndexList entries={recent.map(toEntry)} />
      </section>
    </>
  );
}
