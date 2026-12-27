import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";

export interface TocItem {
  id: string;
  label: string;
}

function useActiveSection(items: TocItem[]) {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    const update = () => {
      // Dernière section dont le haut a passé le premier tiers de l'écran
      const limit = window.innerHeight / 3;
      const passed = items.filter(
        ({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= limit,
      );
      setActive((passed[passed.length - 1] ?? items[0])?.id);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [items]);
  return active;
}

export function TableOfContents({ items }: { items: TocItem[] }) {
  const active = useActiveSection(items);
  const details = useRef<HTMLDetailsElement>(null);

  const list = (
    <ol className="lg:border-l lg:border-border">
      {items.map(({ id, label }) => (
        <li key={id}>
          <Link
            to={{ hash: `#${id}` }}
            aria-current={active === id ? "location" : undefined}
            onClick={() => details.current?.removeAttribute("open")}
            className="block py-2.5 lg:py-2 lg:pl-4 lg:-ml-px lg:border-l-2 border-transparent text-muted-foreground hover:text-primary transition-colors aria-[current=location]:text-primary aria-[current=location]:font-medium aria-[current=location]:border-primary"
          >
            {label}
          </Link>
        </li>
      ))}
    </ol>
  );

  return (
    <nav aria-label="Sommaire">
      <details
        ref={details}
        className="group lg:hidden rounded-xl border border-border bg-white px-5"
      >
        <summary className="flex cursor-pointer list-none items-center justify-between py-4 font-medium [&::-webkit-details-marker]:hidden">
          Sur cette page
          <ChevronDown
            className="w-5 h-5 text-primary transition-transform group-open:rotate-180"
            aria-hidden="true"
          />
        </summary>
        <div className="pb-3">{list}</div>
      </details>
      <div className="hidden lg:block">
        <p className="mb-3 font-medium">Sur cette page</p>
        {list}
      </div>
    </nav>
  );
}
