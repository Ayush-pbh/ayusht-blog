import type { IndexEntry } from "@/components/IndexList";
import type { Project } from "@/types";

export function getAllProjects(): Project[] {
  return [
    {
      slug: "forge",
      title: "Forge",
      description:
        "One sentence in. Shipped software out. Forge turns an objective into accountable work contracts, runs AI agents on them in sandboxes, and keeps humans in charge of every call that matters.",
      date: "2026",
      status: "invite only",
      coverImage: "/images/forge/og.jpg",
      stack: "AI agents · sandboxes · TypeScript · Fastify · Docker",
      featured: true,
    },
    {
      slug: "silt",
      title: "Silt",
      description:
        "Catches agent failures in production, then turns each one into a test that blocks the next deploy.",
      date: "2026",
      waitlist: true,
      stack: "Agent evals · production reliability",
      featured: true,
    },
    {
      slug: "meeseeks",
      title: "Mr. Meeseeks",
      description:
        "Mention it in any Slack thread and a dedicated Claude agent spins up for that thread alone — its own container, its own memory — then deletes itself when the job is done.",
      date: "2026",
      waitlist: true,
      stack: "Claude agents · containers · Slack",
      featured: true,
    },
    {
      slug: "postpub",
      title: "PostPub",
      description:
        "A dashboard that makes research retractions legible — retraction rates by country and institution, tracked over time and classified by reason.",
      date: "2025",
      href: "https://postpub.net",
      // 1200x630 crop of the country table, sized for OG cards.
      coverImage: "/images/postpub-og.png",
      stack: "Data dashboard · research retractions",
      featured: true,
    },
    {
      slug: "pillowthought",
      title: "Pillowthought",
      description:
        "Finish the small jobs without the ceremony. Privacy-first tools for files, images, PDFs, and everyday work, with most processing kept on your device.",
      date: "2026",
      href: "https://pillowthought.xyz",
      stack: "Privacy-first browser tools",
    },
    {
      slug: "dhun",
      title: "Dhun",
      description:
        "A 1.4 MB native macOS app that turns whatever your music is playing into a floating piece of your desktop — album art, a spinning record, or a full-screen visualizer driven by the actual sound.",
      date: "2026",
      href: "https://github.com/Ayush-pbh/dhun",
      stack: "Native macOS",
    },
  ];
}

/**
 * Where the projects index and the sitemap should send someone. Waitlist
 * projects have no project page of their own — the landing page is the page.
 */
export function projectHref(project: Project): string {
  return project.waitlist
    ? `/waitlist/${project.slug}`
    : `/projects/${project.slug}`;
}

/** One row of `IndexList`, shared by the home page and the projects index. */
export function projectEntry(project: Project): IndexEntry {
  return {
    key: project.slug,
    href: projectHref(project),
    title: project.title,
    description: project.description,
    meta: project.stack,
    date: project.date,
    badges: project.waitlist
      ? ["waitlist"]
      : project.status
        ? [project.status]
        : [],
  };
}

export function getProjectBySlug(slug: string): Project {
  const project = getAllProjects().find((project) => project.slug === slug);
  if (!project) {
    throw new Error(`Project with slug ${slug} not found`);
  }
  return project;
}
