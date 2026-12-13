
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";

export default function Home() {
  return (
    <div className="min-h-screen bg-background py-12 text-foreground">
      <Container>
        <header className="flex items-center justify-between">
          <p className="font-code text-sm font-medium">PORTFOLIO / 2026</p>
          <ThemeToggle />
        </header>

        <main>
          <section className="py-20">
            <p className="mb-4 font-code text-sm text-muted">
              SOFTWARE ENGINEER / FULL-STACK DEVELOPER
            </p>

            <h1 className="max-w-4xl font-heading text-5xl font-bold leading-tight sm:text-7xl">
              BUILDING SOFTWARE.
              <br />
              SOLVING PROBLEMS.
            </h1>

            <p className="mt-6 max-w-xl leading-relaxed text-muted">
              I build web applications and backend systems, from data models
              and APIs to the interfaces people use every day.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#projects" className={buttonVariants({ variant: "accent", size: "lg" })}>
                View Projects
              </a>

              <a href="#contact" className={buttonVariants({ variant: "outline", size: "lg" })}>
                Contact Me
              </a>
            </div>
          </section>

          <section id="projects" className="border-t border-border pt-12">
            <SectionHeading
              eyebrow="01 / Projects"
              title="Things I have built."
              description="Real projects with public code you can open and read."
            />

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <article className="border border-border bg-surface p-6 shadow-brutal-sm">
                <p className="font-code text-xs text-muted">PRJ-01 / THIS SITE</p>
                <h3 className="mt-3 font-heading text-xl font-bold">This portfolio</h3>
                <p className="mt-3 leading-relaxed text-muted">
                  Next.js 16 and Tailwind CSS v4, with a light and dark theme
                  system, visible keyboard focus states, and the design
                  direction documented in DESIGN.md.
                </p>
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
                  View source on GitHub
                </a>
              </article>

              {/* TODO(owner): replace this placeholder with the next real project: name, what it does, stack, and a link to its code or demo. */}
              <article className="border border-dashed border-border bg-surface p-6">
                <p className="font-code text-xs text-muted">PRJ-02 / COMING SOON</p>
                <h3 className="mt-3 font-heading text-xl font-bold">Next project</h3>
                <p className="mt-3 leading-relaxed text-muted">
                  Placeholder: the next project goes here, with what it does,
                  the stack behind it, and a link to its code or a live demo.
                </p>
              </article>
            </div>
          </section>

          <section className="border-t border-border pt-12 mt-12">
            <SectionHeading
              eyebrow="02 / Expertise"
              title="Tools I work with."
              description="A selection of technologies and tools I use to build digital products."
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

          <section id="contact" className="border-t border-border pt-12 mt-12">
            <SectionHeading
              eyebrow="03 / Contact"
              title="Work with me."
              description="Email is the fastest way to reach me about roles and projects."
            />

            <div className="mt-8 flex flex-wrap items-end gap-6 border border-border bg-surface p-6 shadow-brutal-sm">
              <div>
                <p className="font-code text-xs text-muted">EMAIL</p>
                {/* TODO(owner): add a public contact email here and turn this line into a mailto link. */}
                <p className="mt-2 font-heading text-lg font-semibold">
                  Public email coming soon
                </p>
              </div>
              <a
                href="https://github.com/rallyz"
                rel="noreferrer"
                className={buttonVariants({ variant: "outline", size: "lg" })}
              >
                GitHub profile
              </a>
            </div>
          </section>
        </main>

        <footer className="mt-16 flex flex-wrap justify-between gap-3 border-t border-border pt-6 font-code text-xs text-muted">
          <p>© 2026 rallyz</p>
          <p>Built with Next.js 16 and Tailwind CSS v4</p>
        </footer>
      </Container>
    </div>
  );
}
