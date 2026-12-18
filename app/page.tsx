"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

import { EntryGate } from "@/components/layout/entry-gate";
import { ProjectDiagram } from "@/components/layout/project-diagram";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { SoundToggle } from "@/components/layout/sound-toggle";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { useAudio } from "@/components/providers/audio-provider";
import { useLanguage } from "@/components/providers/language-provider";

const emptySubscribe = () => () => {};

export default function Home() {
  const { t, switching } = useLanguage();
  const audio = useAudio();
  const [entered, setEntered] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [bootReady, setBootReady] = useState(false);
  const [progress, setProgress] = useState(0);
  const enteredRef = useRef(false);
  const hydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  const handleEnter = useCallback(
    (withSound: boolean) => {
      if (enteredRef.current) return;
      enteredRef.current = true;
      audio.enter(withSound);
      setLeaving(true);
      window.setTimeout(() => setEntered(true), 750);
    },
    [audio],
  );

  useEffect(() => {
    let raf = 0;
    const measure = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, doc.scrollTop / max)) : 0);
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (entered) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Enter" || enteredRef.current || !bootReady) return;
      const target = event.target as HTMLElement | null;
      if (
        target?.closest("button, a, input, textarea, select, [role='button']")
      ) {
        return;
      }
      handleEnter(true);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [entered, handleEnter, bootReady]);

  useEffect(() => {
    if (entered) return;
    const prevHtml = document.documentElement.style.overflow;
    const prevBody = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    const prevent = (event: Event) => event.preventDefault();
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        ["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(
          event.key,
        )
      ) {
        event.preventDefault();
      }
    };
    window.addEventListener("wheel", prevent, { passive: false });
    window.addEventListener("touchmove", prevent, { passive: false });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.documentElement.style.overflow = prevHtml;
      document.body.style.overflow = prevBody;
      window.removeEventListener("wheel", prevent);
      window.removeEventListener("touchmove", prevent);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [entered]);

  return (
    <div className="film-grain relative min-h-screen bg-background py-12 text-foreground">
      <div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-accent"
        style={{ transform: `scaleX(${progress})` }}
      />
      <div inert={!entered && hydrated} aria-hidden={!entered && hydrated}>
        <Container>
          <header className="sticky top-3 z-40 flex justify-center">
            <div className="navbar-glass flex items-center gap-1 rounded-full p-1.5 sm:gap-2">
              <LanguageSwitcher />
              <SoundToggle />
              <ThemeToggle />
            </div>
          </header>

          <main
            className={`transition-[opacity,transform] duration-200 ease-out ${
              switching ? "translate-y-1 opacity-0" : "translate-y-0 opacity-100"
            }`}
          >
            <section className="py-20">
              <p className="mb-4 font-code text-sm text-muted">{t.heroKicker}</p>

              <h1 className="pixel-title max-w-4xl font-heading text-5xl font-bold leading-tight sm:text-7xl">
                {t.heroTitle1}
                <br />
                {t.heroTitle2}
              </h1>

              <p className="mt-6 max-w-xl leading-relaxed text-muted">
                {t.heroSub}
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a href="#projects" className={buttonVariants({ variant: "accent", size: "lg" })}>
                  {t.ctaProjects}
                </a>

                <a href="#contact" className={buttonVariants({ variant: "outline", size: "lg" })}>
                  {t.ctaContact}
                </a>
              </div>
            </section>

            <section id="projects" className="border-t border-border pt-12">
              <SectionHeading
                eyebrow={t.projectsEyebrow}
                title={t.projectsTitle}
                description={t.projectsDesc}
              />

              <div className="mt-8">
                <ProjectDiagram />
              </div>

              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <article className="border border-border bg-surface p-6 shadow-brutal-sm">
                  <p className="font-code text-xs text-muted">{t.prj1Code}</p>
                  <h3 className="mt-3 font-heading text-xl font-bold">{t.prj1Title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{t.prj1Desc}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Badge>Next.js</Badge>
                    <Badge>React</Badge>
                    <Badge>TypeScript</Badge>
                    <Badge>Tailwind CSS</Badge>
                  </div>
                  <a
                    href="https://github.com/rallyz/portofolio"
                    rel="noreferrer"
                    className="mt-5 inline-block font-code text-sm font-medium underline decoration-accent decoration-2 underline-offset-4 hover:bg-surface-muted"
                  >
                    {t.prj1Link}
                  </a>
                </article>

                {/* TODO(owner): replace this placeholder with the next real project: name, what it does, stack, and a link to its code or demo. */}
                <article className="border border-dashed border-border bg-surface p-6">
                  <p className="font-code text-xs text-muted">{t.prj2Code}</p>
                  <h3 className="mt-3 font-heading text-xl font-bold">{t.prj2Title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{t.prj2Desc}</p>
                </article>
              </div>
            </section>

            <section className="mt-12 border-t border-border pt-12">
              <SectionHeading
                eyebrow={t.expertiseEyebrow}
                title={t.expertiseTitle}
                description={t.expertiseDesc}
              />

              <div className="mt-8 flex flex-wrap gap-3">
                <Badge>Next.js</Badge>
                <Badge>React</Badge>
                <Badge>TypeScript</Badge>
                <Badge>Node.js</Badge>
                <Badge>Laravel</Badge>
                <Badge>MySQL</Badge>
              </div>
            </section>

            <section id="contact" className="mt-12 border-t border-border pt-12">
              <SectionHeading
                eyebrow={t.contactEyebrow}
                title={t.contactTitle}
                description={t.contactDesc}
              />

              <div className="mt-8 flex flex-wrap items-end gap-6 border border-border bg-surface p-6 shadow-brutal-sm">
                <div>
                  <p className="font-code text-xs text-muted">{t.emailLabel}</p>
                  {/* TODO(owner): add a public contact email here and turn this line into a mailto link. */}
                  <p className="mt-2 font-heading text-lg font-semibold">
                    {t.emailPlaceholder}
                  </p>
                </div>
                <a
                  href="https://github.com/rallyz"
                  rel="noreferrer"
                  className={buttonVariants({ variant: "outline", size: "lg" })}
                >
                  {t.githubProfile}
                </a>
              </div>
            </section>
          </main>

          <footer className="mt-16 flex flex-wrap justify-between gap-3 border-t border-border pt-6 font-code text-xs text-muted">
            <p>© 2026 rallyz</p>
            <p>{t.footerBuiltWith}</p>
          </footer>
        </Container>
      </div>

      {!entered && (
        <EntryGate
          leaving={leaving}
          onReady={() => setBootReady(true)}
          onEnter={handleEnter}
        />
      )}
    </div>
  );
}
