"use client";

import { PortfolioIcon, TechLogo } from "@/components/icon";
import { Reveal } from "@/components/reveal";
import { projects } from "@/lib/portfolio-data";
import type { Project } from "@/lib/portfolio-data";

type FeaturedProjectsProps = {
  onSelectProject: (project: Project) => void;
};

export function FeaturedProjects({ onSelectProject }: FeaturedProjectsProps) {
  const featuredProjects = projects
    .filter((project) => project.spotlight)
    .slice(0, 4);
  const moreProjects = projects.filter((project) => !project.spotlight);

  return (
    <section
      id="projects"
      className="border-y border-line py-24 transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <p className="mono-label text-xs font-bold uppercase tracking-wider text-accent">
            featured projects
          </p>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Case Studies Built for Real Delivery
          </h2>
          <p className="mt-3 text-muted">
            Selected work that shows architecture, product thinking, and the
            engineering detail I bring to shipped systems.
          </p>
          <p className="mt-4 inline-flex items-start gap-2 rounded-2xl border border-line bg-surface-soft/70 px-4 py-2.5 text-xs leading-5 text-muted sm:text-sm">
            <PortfolioIcon
              name="aws"
              size={16}
              className="mt-0.5 shrink-0 text-accent"
            />
            <span>
              <strong className="text-foreground">Deployment note:</strong> Live
              cloud demos are currently paused to manage hosting costs, and
              microservices projects are containerized on a single AWS EC2 host
              rather than one instance per service (while keeping service
              boundaries independently deployable). Full source code and setup
              guides are on GitHub, and a live walkthrough is available on
              request.
            </span>
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6">
          {featuredProjects.map((project, index) => (
            <Reveal key={project.name} delay={index * 0.08}>
              <ProjectShowcaseCard
                project={project}
                onSelect={() => onSelectProject(project)}
              />
            </Reveal>
          ))}
        </div>

        {moreProjects.length > 0 && (
          <div className="mt-16">
            <Reveal className="flex items-end justify-between gap-4">
              <div>
                <p className="mono-label text-xs font-bold uppercase tracking-wider text-accent">
                  more repositories
                </p>
                <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-foreground">
                  Other Notable Projects
                </h3>
              </div>
            </Reveal>

            <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {moreProjects.map((project, index) => (
                <Reveal key={project.name} delay={index * 0.05}>
                  <CompactProjectCard
                    project={project}
                    onSelect={() => onSelectProject(project)}
                  />
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function ProjectShowcaseCard({
  project,
  onSelect,
}: {
  project: Project;
  onSelect: () => void;
}) {
  const repoLink = project.links.find((l) => l.label === "Repository");
  const visibleStack = project.stack.slice(0, 8);
  const extraCount = project.stack.length - visibleStack.length;

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={onSelect}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect();
        }
      }}
      className="relative group cursor-pointer overflow-hidden rounded-4xl border border-line bg-surface shadow-[0_20px_60px_-35px_rgba(0,0,0,0.22)] transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_28px_70px_-38px_rgba(0,0,0,0.28)]"
    >
      {/* Subtle Background Hover Effect */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,0.08),transparent_50%),radial-gradient(ellipse_at_bottom_left,rgba(37,99,235,0.05),transparent_50%)] pointer-events-none" />

      {/* Decorative Top Line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative p-6 sm:p-7 lg:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-bold text-accent">
            {project.status}
          </span>
          <span className="rounded-full border border-line bg-surface-soft px-3 py-1 text-xs font-semibold text-muted">
            {project.role}
          </span>
        </div>

        <h3 className="mt-5 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
          {project.name}
        </h3>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-muted sm:text-base">
          {project.summary}
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {project.features.slice(0, 2).map((feature) => (
            <div
              key={feature}
              className="rounded-2xl border border-line bg-surface-soft/60 p-4"
            >
              <p className="text-sm leading-6 text-muted">{feature}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {visibleStack.map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-1.5 rounded-full border border-line bg-background/60 px-3 py-1.5 text-xs font-medium text-muted transition group-hover:border-accent/30 group-hover:text-foreground"
            >
              <TechLogo item={item} size={12} />
              {item}
            </span>
          ))}
          {extraCount > 0 && (
            <span className="inline-flex items-center rounded-full border border-line bg-surface-soft px-3 py-1.5 text-xs font-semibold text-muted">
              +{extraCount} more
            </span>
          )}
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-5">
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-accent transition group-hover:translate-x-0.5">
            Open case study
            <PortfolioIcon name="arrow" size={14} weight="bold" />
          </span>

          {repoLink && (
            <a
              href={repoLink.href}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-soft px-3.5 py-1.5 text-xs font-semibold text-foreground transition hover:border-accent hover:text-accent"
            >
              <PortfolioIcon name="github" size={14} weight="fill" />
              Source Code
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function CompactProjectCard({
  project,
  onSelect,
}: {
  project: Project;
  onSelect: () => void;
}) {
  const repoLink = project.links.find((l) => l.label === "Repository");

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={onSelect}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect();
        }
      }}
      className="group flex h-full cursor-pointer flex-col justify-between rounded-3xl border border-line bg-surface p-5 shadow-[0_14px_36px_-28px_rgba(0,0,0,0.2)] transition duration-300 hover:-translate-y-1 hover:border-accent/40"
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full bg-accent/10 px-2.5 py-0.5 text-[11px] font-bold text-accent">
            {project.status}
          </span>
          {repoLink && (
            <a
              href={repoLink.href}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              aria-label={`${project.name} GitHub repository`}
              className="inline-flex size-8 items-center justify-center rounded-lg border border-line bg-surface-soft text-muted transition hover:border-accent hover:text-accent"
            >
              <PortfolioIcon name="github" size={15} weight="fill" />
            </a>
          )}
        </div>

        <h4 className="mt-3 text-lg font-extrabold tracking-tight text-foreground">
          {project.name}
        </h4>
        <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted">
          {project.summary}
        </p>
      </div>

      <div className="mt-4">
        <div className="flex flex-wrap gap-1.5">
          {project.stack.slice(0, 4).map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-1 rounded-full border border-line bg-background/60 px-2.5 py-1 text-[11px] font-medium text-muted"
            >
              <TechLogo item={item} size={12} />
              {item}
            </span>
          ))}
        </div>

        <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-accent transition group-hover:translate-x-0.5">
          View details
          <PortfolioIcon name="arrow" size={12} weight="bold" />
        </span>
      </div>
    </article>
  );
}
