import React from "react";
import Link from "next/link";
import { FEATURED_PROJECTS, PROFILE } from "@/data/portfolio";
import { EditorialNav, type ChapterAnchor } from "@/components/EditorialNav";
import { EditorialPhoto } from "@/components/EditorialPhoto";
import { ExperienceSlideshow } from "@/components/ExperienceSlideshow";
import { ProjectBucketsHub } from "@/components/ProjectBucketsHub";
import { ProjectChapterSlideshow } from "@/components/ProjectChapterSlideshow";
import { ProjectDataScienceSection } from "@/components/ProjectDataScienceSection";
import { ProjectBreakdownSection, ProjectStarStory } from "@/components/ProjectStarStory";
import { RevealBlock } from "@/components/RevealBlock";
import { CopyEmailButton } from "@/components/CopyEmailButton";

const CHAPTERS: ChapterAnchor[] = [
  { id: "cover", num: "01", label: "Cover", isDark: false },
  { id: "intro", num: "02", label: "Intro", isDark: false },
  { id: "experience", num: "03", label: "Experience", isDark: false },
  { id: "projects", num: "04", label: "Projects", isDark: false },
  ...FEATURED_PROJECTS.map((project, idx) => ({
    id: `project-${project.slug}`,
    num: String(idx + 5).padStart(2, "0"),
    label: project.shortTitle,
    isDark: project.theme.isDark,
  })),
  { id: "contact", num: "09", label: "Contact", isDark: false },
];

export default function HomePage() {
  return (
    <>
      <EditorialNav chapters={CHAPTERS} />

      <main id="main-content" tabIndex={-1}>
        {/* PAGE 01 — COVER SPLASH */}
        <section
          id="cover"
          aria-label="Cover"
          className="relative min-h-[100dvh] bg-[#C5C8A8] text-[#3B3019] px-6 py-8 sm:px-12 flex flex-col justify-between"
        >
          <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.16em]">
            <span>{PROFILE.name}</span>
          </div>

          <div className="my-auto flex flex-col items-center justify-center py-12 select-none text-center">
            <span className="text-[clamp(3.6rem,13.5vw,11rem)] font-extrabold tracking-[-0.06em] leading-[0.88] text-[#FF1E00]">
              prashant
            </span>
            <span className="mt-3 sm:mt-4 font-mono text-[clamp(1.1rem,2.6vw,2rem)] font-semibold lowercase tracking-[0.22em] text-[#FF1E00]">
              data and ai
            </span>
          </div>

          <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.16em]">
            <span>{PROFILE.location}</span>
            <a
              href="#intro"
              className="inline-flex items-center gap-2 hover:text-[#FF1E00] transition-colors"
            >
              <span>Slide down</span>
              <span aria-hidden="true">↓</span>
            </a>
          </div>
        </section>

        {/* PAGE 02 — EDITORIAL INTRO */}
        <section
          id="intro"
          aria-label="Introduction"
          className="min-h-[100dvh] bg-[#C5C8A8] text-[#3B3019] px-6 py-24 sm:px-12 lg:px-20 flex items-center border-t border-[#3B3019]/10"
        >
          <div className="mx-auto w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-start gap-8">
              <RevealBlock variant="photo" className="flex items-center gap-5">
                <div className="h-28 w-28 sm:h-32 sm:w-32 shrink-0 rounded-full border border-[#3B3019]/25 bg-[#3B3019] text-[#F4F1EA] flex items-center justify-center">
                  <span className="font-mono text-2xl tracking-[0.18em]">PS</span>
                </div>
                <div className="font-mono text-xs uppercase tracking-[0.15em] text-[#3B3019]/75 space-y-1">
                  <p>Mumbai · Lucknow</p>
                  <p>M.Sc. Statistics &amp; DS</p>
                </div>
              </RevealBlock>

              <EditorialPhoto
                photoIndex={0}
                className="w-full max-w-[290px]"
                captionColor="#3B3019"
                borderColor="rgba(59, 48, 25, 0.22)"
                priority
              />
            </div>

            <div className="lg:col-span-7 space-y-7">
              <RevealBlock>
                <p className="inline-block border-b border-[#3B3019] pb-1 font-mono text-xs uppercase tracking-[0.18em]">
                  {PROFILE.name}
                </p>

                <h1 className="mt-6 text-[clamp(2rem,4.4vw,3.5rem)] font-semibold tracking-[-0.03em] leading-[1.12] text-[#2F2511]">
                  Prashant
                </h1>

                <p className="mt-5 font-mono text-sm sm:text-base tracking-tight text-[#2F2511]">
                  {PROFILE.educationLine}
                </p>
                <p className="mt-1.5 font-mono text-xs sm:text-sm uppercase tracking-[0.14em] text-[#3B3019]/80">
                  {PROFILE.location}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href="#experience"
                    className="min-h-10 inline-flex items-center rounded-sm bg-[#2F2511] px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] text-[#F4F1EA] hover:bg-[#FF1E00] transition-colors"
                  >
                    Experience ↓
                  </a>
                  <a
                    href="#projects"
                    className="min-h-10 inline-flex items-center rounded-sm border border-[#3B3019]/35 px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] text-[#2F2511] hover:border-[#2F2511] transition-colors"
                  >
                    Projects
                  </a>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="min-h-10 inline-flex items-center px-2 font-mono text-xs uppercase tracking-[0.14em] underline underline-offset-4 hover:text-[#FF1E00]"
                  >
                    GitHub ↗
                  </a>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="min-h-10 inline-flex items-center px-2 font-mono text-xs uppercase tracking-[0.14em] underline underline-offset-4 hover:text-[#FF1E00]"
                  >
                    LinkedIn ↗
                  </a>
                </div>
              </RevealBlock>
            </div>
          </div>
        </section>

        {/* PAGE 03 — INTERNSHIPS & EDUCATION */}
        <section
          id="experience"
          aria-label="Internships and Education"
          className="min-h-[100dvh] bg-[#F4F1EA] text-[#141413] px-6 py-24 sm:px-12 lg:px-20 flex flex-col justify-center"
        >
          <div className="mx-auto w-full max-w-6xl space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
              <RevealBlock className="lg:col-span-8 space-y-5">
                <p className="inline-block border-b border-[#141413] pb-1 font-mono text-xs uppercase tracking-[0.18em]">
                  Experience
                </p>
                <h2 className="text-[clamp(1.75rem,3.4vw,2.8rem)] font-semibold tracking-[-0.03em] leading-[1.15]">
                  Internships &amp; Education
                </h2>
              </RevealBlock>

              <div className="lg:col-span-4 lg:justify-self-end w-full max-w-[230px]">
                <EditorialPhoto
                  photoIndex={1}
                  captionColor="#141413"
                  borderColor="rgba(20, 20, 19, 0.16)"
                />
              </div>
            </div>

            <ExperienceSlideshow />
          </div>
        </section>

        {/* PAGE 04 — PROJECTS INDEX */}
        <section
          id="projects"
          aria-label="Projects"
          className="min-h-[100dvh] bg-[#EAE3D2] text-[#141413] px-6 py-24 sm:px-12 lg:px-20 flex flex-col justify-center"
        >
          <div className="mx-auto w-full max-w-6xl space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
              <RevealBlock className="lg:col-span-8 space-y-4">
                <h2 className="text-[clamp(2.25rem,4.5vw,3.5rem)] font-semibold tracking-[-0.03em] leading-[1.1]">
                  Projects
                </h2>
              </RevealBlock>

              <div className="lg:col-span-4 lg:justify-self-end w-full max-w-[230px]">
                <EditorialPhoto
                  photoIndex={2}
                  captionColor="#141413"
                  borderColor="rgba(20, 20, 19, 0.18)"
                />
              </div>
            </div>

            <ProjectBucketsHub />
          </div>
        </section>

        {/* PAGES 05–08 — FEATURED PROJECT CHAPTERS */}
        {FEATURED_PROJECTS.map((project, idx) => {
          const { theme } = project;
          const photoOnLeft = idx % 2 === 1;

          return (
            <section
              key={project.slug}
              id={`project-${project.slug}`}
              aria-label={project.title}
              style={{ backgroundColor: theme.bg, color: theme.text }}
              className="min-h-[100dvh] px-6 py-24 sm:px-12 lg:px-20 flex flex-col justify-center"
            >
              <div className="mx-auto w-full max-w-6xl space-y-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                  <div
                    className={`lg:col-span-4 ${
                      photoOnLeft ? "lg:order-1" : "lg:order-2 lg:justify-self-end"
                    } w-full max-w-[270px]`}
                  >
                    <EditorialPhoto
                      photoIndex={project.photoIndex}
                      captionColor={theme.muted}
                      borderColor={theme.border}
                    />
                  </div>

                  <RevealBlock
                    className={`lg:col-span-8 space-y-6 ${
                      photoOnLeft ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <p
                        style={{ borderColor: theme.text }}
                        className="inline-block border-b pb-1 font-mono text-xs uppercase tracking-[0.18em]"
                      >
                        {project.kicker}
                      </p>
                      <span
                        style={{ color: theme.muted }}
                        className="font-mono text-xs uppercase tracking-[0.14em]"
                      >
                        {project.period}
                      </span>
                    </div>

                    <h2 className="text-[clamp(1.75rem,3.3vw,2.75rem)] font-semibold tracking-[-0.03em] leading-[1.16]">
                      {project.title}
                    </h2>

                    <ProjectStarStory project={project} />

                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <span
                        style={{ color: theme.muted }}
                        className="font-mono text-xs mr-1"
                      >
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
                      <Link
                        href={`/work/${project.slug}`}
                        style={{
                          borderColor: theme.accent,
                          color: theme.accent,
                        }}
                        className="min-h-10 inline-flex items-center rounded-sm border px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] hover:opacity-80 transition-opacity"
                      >
                        View Project →
                      </Link>
                      {project.dataScience && (
                        <Link
                          href={`/work/${project.slug}#results`}
                          style={{ borderColor: theme.border }}
                          className="min-h-10 inline-flex items-center rounded-sm border px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] hover:opacity-75 transition-opacity"
                        >
                          Model Results &amp; Stats
                        </Link>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="min-h-10 inline-flex items-center font-mono text-xs uppercase tracking-[0.14em] underline underline-offset-4 hover:opacity-75"
                        >
                          Live App ↗
                        </a>
                      )}
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="min-h-10 inline-flex items-center font-mono text-xs uppercase tracking-[0.14em] underline underline-offset-4 hover:opacity-75"
                      >
                        GitHub ↗
                      </a>
                    </div>
                  </RevealBlock>
                </div>

                <div className="space-y-4">
                  <ProjectBreakdownSection project={project} />

                  <ProjectChapterSlideshow project={project} />

                  {project.dataScience && (
                    <ProjectDataScienceSection
                      report={project.dataScience}
                      theme={theme}
                      sectionId={`${project.slug}-results`}
                    />
                  )}
                </div>
              </div>
            </section>
          );
        })}

        {/* PAGE 09 — CONTACT */}
        <footer
          id="contact"
          aria-label="Contact"
          className="bg-[#C5C8A8] text-[#2F2511] px-6 py-16 sm:py-20 sm:px-12 lg:px-20 flex flex-col justify-between gap-12 border-t border-[#3B3019]/15"
        >
          <div className="mx-auto w-full max-w-6xl">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
              <div className="md:col-span-7 space-y-3">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#3B3019]/75">
                  Say Hello
                </p>
                <CopyEmailButton email={PROFILE.email} />
              </div>

              <div className="md:col-span-5 flex flex-wrap md:justify-end gap-4 font-mono text-xs uppercase tracking-[0.14em]">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="min-h-10 inline-flex items-center rounded-sm border border-[#3B3019]/35 px-4 py-2 hover:bg-[#2F2511] hover:text-[#F4F1EA] transition-colors"
                >
                  GitHub ↗
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="min-h-10 inline-flex items-center rounded-sm border border-[#3B3019]/35 px-4 py-2 hover:bg-[#2F2511] hover:text-[#F4F1EA] transition-colors"
                >
                  LinkedIn ↗
                </a>
                <a
                  href="#cover"
                  className="min-h-10 inline-flex items-center rounded-sm border border-[#3B3019]/35 px-4 py-2 hover:bg-[#2F2511] hover:text-[#F4F1EA] transition-colors"
                >
                  Top ↑
                </a>
              </div>
            </div>
          </div>

          <div className="mx-auto w-full max-w-6xl flex flex-wrap items-center justify-between gap-3 border-t border-[#3B3019]/15 pt-8 font-mono text-[11px] uppercase tracking-[0.14em] text-[#3B3019]/75">
            <span>{PROFILE.name}</span>
            <span>{PROFILE.location}</span>
          </div>
        </footer>
      </main>
    </>
  );
}
