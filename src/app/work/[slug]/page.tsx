import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PROJECT_CATEGORIES, PROJECTS, getProjectBySlug } from "@/data/portfolio";
import { EditorialPhoto } from "@/components/EditorialPhoto";
import { ProjectChapterSlideshow } from "@/components/ProjectChapterSlideshow";
import { ProjectDataScienceSection } from "@/components/ProjectDataScienceSection";
import { ProjectBreakdownSection, ProjectStarStory } from "@/components/ProjectStarStory";
import { RevealBlock } from "@/components/RevealBlock";

interface WorkDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: WorkDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found | Prashant Srivastava" };
  }
  return {
    title: `${project.shortTitle} | Prashant Srivastava`,
    description: project.summary,
  };
}

export default async function WorkDetailPage({ params }: WorkDetailPageProps) {
  const { slug } = await params;
  const currentIndex = PROJECTS.findIndex((p) => p.slug === slug);
  if (currentIndex === -1) {
    notFound();
  }

  const project = PROJECTS[currentIndex];
  const prevProject = PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];
  const category = PROJECT_CATEGORIES.find((c) => c.id === project.categoryId);
  const { theme } = project;

  return (
    <div
      style={{ backgroundColor: theme.bg, color: theme.text }}
      className="min-h-[100dvh] flex flex-col justify-between"
    >
      <header
        className="px-6 py-5 sm:px-12 flex items-center justify-between gap-4 border-b"
        style={{ borderColor: theme.border }}
      >
        <div className="flex items-center gap-5">
          <Link
            href="/"
            aria-label="Prashant Srivastava — Home"
            style={{ color: theme.accent }}
            className="font-bold tracking-tighter text-2xl leading-none"
          >
            ps
          </Link>
          <Link
            href="/#projects"
            style={{ borderColor: theme.border }}
            className="min-h-9 inline-flex items-center rounded-sm border px-3 py-1 font-mono text-xs uppercase tracking-[0.14em] hover:opacity-75 transition-opacity"
          >
            ← Back to Projects
          </Link>
        </div>

        <span
          style={{ color: theme.muted }}
          className="font-mono text-xs uppercase tracking-[0.14em]"
        >
          {project.shortTitle}
        </span>
      </header>

      <main id="main-content" tabIndex={-1} className="px-6 py-14 sm:px-12 lg:px-20 flex-1">
        <div className="mx-auto w-full max-w-6xl space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <RevealBlock className="lg:col-span-8 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <p
                  style={{ borderColor: theme.text }}
                  className="inline-block border-b pb-1 font-mono text-xs uppercase tracking-[0.18em]"
                >
                  {project.kicker}
                </p>
                {category && (
                  <span
                    style={{ color: theme.muted }}
                    className="font-mono text-xs uppercase tracking-[0.12em]"
                  >
                    · {category.title}
                  </span>
                )}
              </div>

              <h1 className="text-[clamp(2rem,4.2vw,3.4rem)] font-semibold tracking-[-0.03em] leading-[1.12]">
                {project.title}
              </h1>

              <ProjectStarStory project={project} />

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span style={{ color: theme.muted }} className="font-mono text-xs mr-1">
                  Stack:
                </span>
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      borderColor: theme.border,
                      backgroundColor: theme.tagBg,
                    }}
                    className="rounded-xs border px-2.5 py-1 font-mono text-xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <span
                  style={{ color: theme.muted }}
                  className="font-mono text-xs uppercase tracking-[0.14em]"
                >
                  {project.period}
                </span>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    style={{ borderColor: theme.accent, color: theme.accent }}
                    className="min-h-10 inline-flex items-center rounded-sm border px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] hover:opacity-80 transition-opacity"
                  >
                    Live App ↗
                  </a>
                )}
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{ borderColor: theme.border }}
                  className="min-h-10 inline-flex items-center rounded-sm border px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] hover:opacity-75 transition-opacity"
                >
                  GitHub Repo ↗
                </a>
              </div>
            </RevealBlock>

            <div className="lg:col-span-4 lg:justify-self-end w-full max-w-[260px]">
              <EditorialPhoto
                photoIndex={project.photoIndex}
                captionColor={theme.muted}
                borderColor={theme.border}
                priority
              />
            </div>
          </div>

          <div className="space-y-5">
            <ProjectBreakdownSection project={project} />

            <ProjectChapterSlideshow project={project} defaultOpen={true} />

            {project.dataScience && (
              <ProjectDataScienceSection
                report={project.dataScience}
                theme={theme}
                sectionId="results"
              />
            )}
          </div>
        </div>
      </main>

      <footer
        style={{ borderColor: theme.border }}
        className="border-t px-6 py-8 sm:px-12"
      >
        <div className="mx-auto w-full max-w-6xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <Link
            href={`/work/${prevProject.slug}`}
            className="group space-y-1 hover:opacity-80 transition-opacity"
          >
            <span
              style={{ color: theme.muted }}
              className="block font-mono text-[11px] uppercase tracking-[0.14em]"
            >
              ← Previous Project
            </span>
            <span className="block text-base sm:text-lg font-semibold">
              {prevProject.shortTitle}
            </span>
          </Link>

          <Link
            href={`/work/${nextProject.slug}`}
            className="group space-y-1 sm:text-right hover:opacity-80 transition-opacity"
          >
            <span
              style={{ color: theme.muted }}
              className="block font-mono text-[11px] uppercase tracking-[0.14em]"
            >
              Next Project →
            </span>
            <span className="block text-base sm:text-lg font-semibold">
              {nextProject.shortTitle}
            </span>
          </Link>
        </div>
      </footer>
    </div>
  );
}
