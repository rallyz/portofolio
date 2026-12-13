
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";

export default function Home() {
  return (
    <main className="min-h-screen bg-background py-12 text-foreground">
      <Container>
        <header className="flex items-center justify-between">
          <Badge variant="accent">PORTFOLIO / 2026</Badge>
          <ThemeToggle />
        </header>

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
            Focused on web applications, backend systems,
            and meaningful digital experiences.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button variant="accent" size="lg">
              View Projects
            </Button>

            <Button variant="outline" size="lg">
              Contact Me
            </Button>
          </div>
        </section>

        <section className="border-t border-border pt-12">
          <SectionHeading
            eyebrow="01 / Expertise"
            title="Tools I work with."
            description="A selection of technologies and tools I use to build digital products."
          />

          <div className="mt-8 flex flex-wrap gap-3">
            <Badge>Next.js</Badge>
            <Badge>React</Badge>
            <Badge>TypeScript</Badge>
            <Badge variant="secondary">Node.js</Badge>
            <Badge variant="secondary">Laravel</Badge>
            <Badge variant="accent">MySQL</Badge>
          </div>
        </section>
      </Container>
    </main>
  );
}
