import { CopyEmailButton } from "../components/CopyEmailButton";
import { ArrowUpRightIcon, GitHubIcon } from "../components/Icons";
import { ThemeToggle } from "../components/ThemeToggle";
import { PORTFOLIO_DATA } from "../data/portfolio";

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <header className="sticky top-0 z-10 border-b border-[var(--border)] bg-[var(--background)]">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
          <a
            href="#"
            className="font-mono text-sm font-medium tracking-tight text-[var(--foreground)]"
          >
            yuvraj.dev
          </a>

          <nav className="flex items-center gap-6">
            <a
              href="#about"
              className="hidden text-sm text-[var(--muted)] transition-colors hover:text-[var(--foreground)] sm:inline"
            >
              About
            </a>
            <a
              href="#projects"
              className="text-sm text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
            >
              Projects
            </a>
            <a
              href="#stack"
              className="hidden text-sm text-[var(--muted)] transition-colors hover:text-[var(--foreground)] sm:inline"
            >
              Stack
            </a>
            <a
              href="#contact"
              className="text-sm text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
            >
              Contact
            </a>
            <ThemeToggle />
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6">
        <section className="border-b border-[var(--border)] py-20 sm:py-28">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
            {PORTFOLIO_DATA.role}
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-6xl">
            {PORTFOLIO_DATA.name}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--muted)] sm:text-xl">
            {PORTFOLIO_DATA.headline}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 border border-[var(--foreground)] bg-[var(--foreground)] px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-[var(--background)] transition-opacity hover:opacity-85"
            >
              View Projects
            </a>
            <a
              href={PORTFOLIO_DATA.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[var(--border)] px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-[var(--foreground)] transition-colors hover:border-[var(--foreground)]"
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub
              <ArrowUpRightIcon className="h-3.5 w-3.5" />
            </a>
          </div>
        </section>

        <section
          id="about"
          className="grid gap-6 border-b border-[var(--border)] py-16 sm:grid-cols-12"
        >
          <div className="sm:col-span-4">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
              About
            </h2>
          </div>
          <div className="space-y-4 text-base leading-relaxed text-[var(--muted)] sm:col-span-8">
            {PORTFOLIO_DATA.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>

        <section id="projects" className="border-b border-[var(--border)] py-16">
          <div className="flex items-baseline justify-between">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
              Selected Work
            </h2>
            <span className="font-mono text-xs text-[var(--muted)]">
              {String(PORTFOLIO_DATA.projects.length).padStart(2, "0")}{" "}
              {PORTFOLIO_DATA.projects.length === 1 ? "Project" : "Projects"}
            </span>
          </div>

          <div className="mt-8 grid gap-6">
            {PORTFOLIO_DATA.projects.map((project) => (
              <article
                key={project.title}
                className="border border-[var(--border)] bg-[var(--surface)] p-6 transition-colors hover:border-[var(--foreground)] sm:p-8"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex items-center gap-3">
                      <h3 className="text-xl font-medium tracking-tight">
                        {project.title}
                      </h3>
                      {project.featured && (
                        <span className="border border-[var(--border)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-[var(--muted)]">
                          Featured
                        </span>
                      )}
                    </div>
                    <p className="mt-1 font-mono text-xs text-[var(--muted)]">
                      {project.tagline}
                    </p>
                  </div>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-fit items-center gap-1.5 border border-[var(--border)] px-3 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors hover:border-[var(--foreground)] hover:bg-[var(--foreground)] hover:text-[var(--background)]"
                  >
                    Repository
                    <ArrowUpRightIcon className="h-3.5 w-3.5" />
                  </a>
                </div>

                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">
                  {project.description}
                </p>

                {project.highlights.length > 0 && (
                  <ul className="mt-4 space-y-1.5 text-sm text-[var(--muted)]">
                    {project.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2">
                        <span className="font-mono text-[var(--foreground)]">—</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <ul className="mt-6 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <li
                      key={item}
                      className="border border-[var(--border)] px-2.5 py-1 font-mono text-xs text-[var(--muted)]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section
          id="stack"
          className="grid gap-6 border-b border-[var(--border)] py-16 sm:grid-cols-12"
        >
          <div className="sm:col-span-4">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
              Technical Stack
            </h2>
          </div>

          <div className="grid gap-8 sm:col-span-8 sm:grid-cols-3">
            {PORTFOLIO_DATA.skills.map((group) => (
              <div key={group.category}>
                <h3 className="border-b border-[var(--border)] pb-2 font-mono text-xs uppercase tracking-wider text-[var(--foreground)]">
                  {group.category}
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-[var(--muted)]">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="py-16 sm:py-20">
          <div className="grid gap-6 sm:grid-cols-12">
            <div className="sm:col-span-4">
              <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
                Contact
              </h2>
            </div>

            <div className="sm:col-span-8">
              <p className="text-lg font-medium tracking-tight">
                {PORTFOLIO_DATA.availability}
              </p>
              <p className="mt-2 text-sm text-[var(--muted)]">
                Reach out directly via email or inspect my repositories on GitHub.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PORTFOLIO_DATA.email}`}
                  className="inline-flex items-center gap-2 border border-[var(--foreground)] bg-[var(--foreground)] px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-[var(--background)] transition-opacity hover:opacity-85"
                >
                  {PORTFOLIO_DATA.email}
                </a>
                <CopyEmailButton email={PORTFOLIO_DATA.email} />
                <a
                  href={PORTFOLIO_DATA.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[var(--border)] px-4 py-2.5 font-mono text-xs uppercase tracking-wider transition-colors hover:border-[var(--foreground)]"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  uvjaat74
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--border)]">
        <div className="mx-auto flex max-w-4xl flex-col items-start justify-between gap-2 px-6 py-6 font-mono text-xs text-[var(--muted)] sm:flex-row sm:items-center">
          <span>
            © 2026 {PORTFOLIO_DATA.name}
          </span>
          <span>Backend Developer · Minimal Black &amp; White</span>
        </div>
      </footer>
    </div>
  );
}
