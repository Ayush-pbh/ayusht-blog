import type { Metadata } from "next";
import { getAllProjects, projectEntry } from "@/lib/projects";
import IndexList from "@/components/IndexList";

const promise =
  "Agent infrastructure and applied AI first — Forge, Silt, Mr. Meeseeks and PostPub — then smaller tools and experiments.";

export const metadata: Metadata = {
  title: "Projects — Applied AI & Agent Infrastructure",
  description: promise,
};

export default function Projects() {
  const projects = getAllProjects();
  const featured = projects.filter((project) => project.featured);
  const experiments = projects.filter((project) => !project.featured);

  return (
    <div>
      <header className="rise mb-10">
        <h1 className="text-title font-serif text-neutral-900">Projects</h1>
        <p className="text-lede mt-4 max-w-[46ch] font-serif text-neutral-500">
          {promise}
        </p>
      </header>

      {featured.length > 0 && (
        <section
          className="rise"
          style={{ "--rise-index": 2 } as React.CSSProperties}
        >
          <h2 className="text-label mb-4 font-mono text-neutral-500 uppercase">
            Featured work
          </h2>
          <IndexList entries={featured.map(projectEntry)} />
        </section>
      )}

      {experiments.length > 0 && (
        <section
          className="rise mt-14"
          style={{ "--rise-index": 3 } as React.CSSProperties}
        >
          <h2 className="text-label mb-4 font-mono text-neutral-500 uppercase">
            Tools &amp; experiments
          </h2>
          <IndexList entries={experiments.map(projectEntry)} />
        </section>
      )}
    </div>
  );
}
