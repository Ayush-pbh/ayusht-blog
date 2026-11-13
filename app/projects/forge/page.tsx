import type { Metadata } from "next";
import { PostHeader } from "@/components/PostHeader";
import { H2 } from "@/components/Headings";
import InlineLink from "@/components/InlineLink";
import Video from "@/components/Video";
import FilmPlayer from "@/components/FilmPlayer";
import { Ul, Li } from "@/components/List";
import { createMetadata } from "@/lib/metadata";
import { getProjectBySlug } from "@/lib/projects";
import { feedConfig } from "@/lib/feedConfig";

const project = getProjectBySlug("forge");

const SEO_TITLE = "Forge: the execution control plane for agent-driven teams";
const SEO_DESCRIPTION =
  "Forge turns one objective into accountable work contracts, runs AI agents on them safely, and keeps people in charge of the calls that matter.";

export async function generateMetadata(): Promise<Metadata> {
  const base = createMetadata(project, "/projects");
  return {
    ...base,
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    openGraph: {
      ...base.openGraph,
      title: SEO_TITLE,
      description: SEO_DESCRIPTION,
    },
    twitter: {
      ...base.twitter,
      title: SEO_TITLE,
      description: SEO_DESCRIPTION,
    },
  };
}

const INVITE_HREF = `mailto:${feedConfig.authorEmail}?subject=${encodeURIComponent("Forge invite")}`;

/**
 * The contract lifecycle as a single row of states. Work glows ember while it
 * is unproven and cools to green once verified — Forge's own motif, drawn in
 * its brand colours (see the forge tokens in globals.css).
 */
function ContractFlow() {
  const states = [
    { label: "draft", tone: "idle" },
    { label: "ready", tone: "idle" },
    { label: "running", tone: "hot" },
    { label: "in review", tone: "hot" },
    { label: "completed", tone: "done" },
    { label: "unblocks dependents", tone: "done" },
  ] as const;
  const W = 680;
  const step = (W - 40) / (states.length - 1);
  const y = 46;

  return (
    <figure className="my-10">
      <svg
        viewBox={`0 0 ${W} 132`}
        role="img"
        aria-label="A work contract moves from draft to ready to running to in review to completed, which unblocks its dependents. Running and in review are in progress; completed is verified."
        className="block w-full min-w-[540px]"
      >
        <defs>
          <marker
            id="flow-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto"
          >
            <path d="M 0 1 L 9 5 L 0 9 z" className="fill-neutral-400" />
          </marker>
        </defs>

        {states.slice(0, -1).map((state, i) => (
          <line
            key={state.label}
            x1={20 + i * step + 12}
            x2={20 + (i + 1) * step - 14}
            y1={y}
            y2={y}
            className="stroke-neutral-300"
            strokeWidth="1.5"
            markerEnd="url(#flow-arrow)"
          />
        ))}

        {/* A failed run goes back to running: the one loop in the lifecycle. */}
        <path
          d={`M ${20 + 3 * step} ${y + 14} C ${20 + 3 * step} ${y + 44}, ${20 + 2 * step} ${y + 44}, ${20 + 2 * step} ${y + 16}`}
          fill="none"
          className="stroke-forge-ember"
          strokeWidth="1.25"
          strokeDasharray="3 4"
          markerEnd="url(#flow-arrow)"
        />
        <text
          x={20 + 2.5 * step}
          y={y + 50}
          textAnchor="middle"
          className="fill-neutral-500 font-mono text-[10px] tracking-wider uppercase"
        >
          relaunch
        </text>

        {states.map((state, i) => {
          const cx = 20 + i * step;
          return (
            <g key={state.label}>
              {state.tone === "hot" && (
                <circle
                  cx={cx}
                  cy={y}
                  r={14}
                  className="fill-forge-ember opacity-15"
                />
              )}
              <circle
                cx={cx}
                cy={y}
                r={8}
                className={
                  state.tone === "hot"
                    ? "fill-forge-ember"
                    : state.tone === "done"
                      ? "fill-forge-verified"
                      : "fill-neutral-50 stroke-neutral-400"
                }
                strokeWidth="1.5"
              />
              {state.tone === "done" && (
                <path
                  d={`M ${cx - 3.5} ${y} l 2.5 2.5 l 4.5 -5`}
                  fill="none"
                  className="stroke-neutral-50"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}
              {i === states.length - 1 ? (
                // The last label sits against the right edge, so it is set
                // right-aligned on two lines rather than centred.
                <text
                  textAnchor="end"
                  className="fill-neutral-900 font-mono text-[11px]"
                >
                  <tspan x={cx + 8} y={y - 35}>
                    unblocks
                  </tspan>
                  <tspan x={cx + 8} dy="13">
                    dependents
                  </tspan>
                </text>
              ) : (
                <text
                  x={cx}
                  y={y - 22}
                  textAnchor={i === 0 ? "start" : "middle"}
                  dx={i === 0 ? -8 : 0}
                  className="fill-neutral-900 font-mono text-[11px]"
                >
                  {state.label}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      <figcaption className="mt-3 max-w-[58ch] font-sans text-xs leading-relaxed text-neutral-500">
        Ember while the work is unproven, green once it is verified. An agent
        can pause a run to ask a question or request approval, and a failed run
        can be relaunched.
      </figcaption>
    </figure>
  );
}

export default function Forge() {
  return (
    <>
      <PostHeader post={project} />

      <div className="space-y-4">
        <p>
          <strong>Forge</strong> is the execution control plane for agent-driven
          teams. One sentence in, shipped software out. It turns an objective
          into accountable work contracts, runs AI agents on them in sandboxes,
          and keeps people in charge of every call that matters.
        </p>

        <FilmPlayer
          sources={[
            {
              src: "/images/forge/film-720p.mp4",
              media: "(max-width: 768px)",
            },
            { src: "/images/forge/film-1080p.mp4" },
          ]}
          poster="/images/forge/poster.webp"
          label="Play the Forge launch film, 2 minutes 8 seconds, with sound"
          duration="2:08"
          caption="Ship at agent speed."
        />

        <p>
          Forge is in a private beta and only open by invitation.{" "}
          <InlineLink href={INVITE_HREF}>Ask for an invite</InlineLink> if you
          run a team that would put it to work.
        </p>

        <H2>The problem</H2>

        <p>
          Shipping software is slow, and most of that time isn&apos;t spent
          building. It&apos;s spent waiting: on standups, on reviews, on design,
          on legal, on whoever owns the next decision. Agents can do much of the
          work in minutes, but on their own they&apos;re a liability in
          production. Who decided this? What did they touch? Who checked it?
        </p>

        <Video
          src="/images/forge/loop.mp4"
          type="video/mp4"
          poster="/images/forge/poster.webp"
          ratio={16 / 9}
          aria-label="Split screen: on the left a human-driven team is still estimating and waiting on design; on the right agents run tests, canary a release and ship."
          caption="Human-driven on the left, agent-driven on the right. A still from the launch film, which is a dramatization."
        />

        <H2>What Forge is</H2>

        <p>
          Forge is an execution control plane for cross-functional initiatives.
          You give it one objective, such as{" "}
          <em>&ldquo;ship offline sync to 120,000 users in 14 days.&rdquo;</em>{" "}
          It compiles that into a live graph of <strong>work contracts</strong>{" "}
          and runs them with AI agents and people together:
        </p>

        <Ul>
          <Li>
            <strong>Work contracts, not tasks.</strong> Each contract states the
            outcome, the evidence that proves it&apos;s done, its dependencies,
            who or what executes it, what that executor is allowed to do, and
            who approves.
          </Li>
          <Li>
            <strong>A live dependency graph.</strong> Contracts unblock each
            other the moment their prerequisites are proven. Everyone sees the
            same state as a board, a plan, a timeline, or a personal
            &ldquo;needs your attention&rdquo; queue.
          </Li>
          <Li>
            <strong>Agents that run safely.</strong> Each agent run gets a fresh
            sandboxed workspace, scoped tools, a spend cap and no production
            credentials. Shell commands and anything consequential pause until a
            person approves them.
          </Li>
          <Li>
            <strong>Decisions that propagate.</strong> Record a decision once,
            for example &ldquo;Pro is $12/month&rdquo;, and every contract it
            affects is flagged to recheck. Agents get recorded decisions and
            approved upstream work as authoritative context.
          </Li>
          <Li>
            <strong>Done means proven.</strong> Completion needs evidence and an
            approval recorded <em>after</em> the latest submission. Whoever
            submitted the work can&apos;t approve it.
          </Li>
          <Li>
            <strong>Everything on the record.</strong> Who decided, what
            changed, and which evidence proved it, for every artifact.
          </Li>
        </Ul>

        <H2>How a contract moves</H2>

        <div className="overflow-x-auto">
          <ContractFlow />
        </div>

        <H2>Under the hood</H2>

        <Ul>
          <Li>
            <strong>Agent runtime:</strong> the Claude Agent SDK harness running
            Claude Opus 5.5, with OS sandboxing, path confinement, per-run spend
            caps, and human approval for shell actions. Run logs stream live to
            the UI.
          </Li>
          <Li>
            <strong>API:</strong> Fastify (TypeScript). Session auth (scrypt,
            hashed opaque tokens), role-based access per organization and
            objective, a contract state machine, dependency propagation, and
            server-sent events for live updates.
          </Li>
          <Li>
            <strong>Data:</strong> Postgres, with embedded PGlite for zero-setup
            local development.
          </Li>
          <Li>
            <strong>Client:</strong> a React and Vite web app, plus an Electron
            desktop shell.
          </Li>
          <Li>
            <strong>Shipping:</strong> a single Docker image serves the API and
            web app. Integration tests cover the API and execution engine,
            including tenant isolation.
          </Li>
        </Ul>

        <H2>What&apos;s next</H2>

        <p>
          A separate execution worker so deploys never interrupt agents, a first
          design-partner launch, GitHub integration for pull requests and
          checks, then SSO.
        </p>

        {/* eslint-disable-next-line @next/next/no-img-element -- a fixed
            brand still, already encoded for the web */}
        <img
          src="/images/forge/mark.webp"
          alt="The Forge mark with the line “Ship at agent speed.”"
          width={1920}
          height={1080}
          loading="lazy"
          className="ink-settle my-10 w-full border border-neutral-200"
        />
      </div>

      <hr />

      <div className="flex flex-wrap gap-4 text-xs">
        <InlineLink href={INVITE_HREF}>Request an invite</InlineLink>
        <InlineLink href={feedConfig.xUrl}>Follow along on X</InlineLink>
      </div>
    </>
  );
}
