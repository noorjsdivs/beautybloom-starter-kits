import { links } from "@beauty-bloom/sample-data";

/** The strip above every page. */
export function FullVersionBar({ missing }: { missing: string }) {
  return (
    <p className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 bg-panel px-4 py-2 text-center text-sm text-on-panel">
      <span>You're running the free starter kit. The full version adds {missing}.</span>
      <a
        href={links.buy}
        className="rounded-full bg-cta px-3.5 py-1 font-semibold text-on-cta hover:bg-cta-hover"
      >
        Get the source code
      </a>
    </p>
  );
}

export function KitFooter() {
  const items = [
    ["Live store", links.storefrontDemo],
    ["Live dashboard", links.adminDemo],
    ["Documentation", links.docs],
    ["YouTube", links.youtube],
    ["GitHub", links.repository],
  ] as const;
  return (
    <footer className="mt-16 border-t border-line bg-surface">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm text-ink-3">
        <p>
          Made by{" "}
          <a href={links.author} className="font-semibold text-accent hover:underline">
            ReactBD
          </a>
        </p>
        <nav aria-label="Links" className="flex flex-wrap gap-x-5 gap-y-2">
          {items.map(([label, href]) => (
            <a key={href} href={href} className="hover:text-accent hover:underline">
              {label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
