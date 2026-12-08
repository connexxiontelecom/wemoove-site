import { Icon } from "@/components/ui/Icon";
import type { SafetyPageContent } from "@/content/safety";
import { site } from "@/content/site";

const action =
  "inline-flex min-h-12 items-center gap-2 rounded-full px-5 font-semibold transition-colors";

export function SafetyHelp({ content }: { content: SafetyPageContent }) {
  const { help } = content;
  return (
    <section
      id="help"
      aria-labelledby="help-title"
      className="scroll-mt-24 bg-paper"
    >
      <div
        data-reveal-stagger
        className="mx-auto max-w-4xl px-6 py-20 lg:px-8 lg:py-24"
      >
        <div className="rounded-3xl border border-line bg-white p-6 sm:p-10">
          <p className="font-bold text-muted">{help.eyebrow}</p>
          <h2
            id="help-title"
            className="mt-2 text-3xl font-extrabold tracking-tight md:text-4xl"
          >
            {help.title}
          </h2>
          <p className="mt-4 text-lg text-muted">{help.body}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {site.contact.phones.map((p, n) => (
              <a
                key={p.href}
                href={p.href}
                className={`${action} ${n === 0 ? "bg-ink text-white hover:bg-night" : "border border-ink/20 text-ink hover:bg-ink/5"}`}
              >
                <Icon name="phone" />
                {p.label}
              </a>
            ))}
            <a
              href={`mailto:${site.contact.email}`}
              className={`${action} border border-ink/20 text-ink hover:bg-ink/5`}
            >
              <Icon name="mail" />
              {help.emailLabel}
            </a>
          </div>
          <p className="mt-6 text-sm text-muted">
            {site.contact.phones.map((p) => p.label).join(" · ")} ·{" "}
            {site.contact.email}
          </p>
        </div>
      </div>
    </section>
  );
}
