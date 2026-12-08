import { Link } from "./ui/link";
import type { ContentHeading } from "../lib/content/contracts";

export function LongFormBody({ html }: { html: string }) {
  // The build validates and renders repository-owned MDX.
  return (
    <div className="content-body" dangerouslySetInnerHTML={{ __html: html }} />
  );
}

export function TableOfContents({
  headings,
  label,
}: {
  headings: ContentHeading[];
  label: string;
}) {
  const groups: { main: ContentHeading; children: ContentHeading[] }[] = [];
  for (const heading of headings) {
    const parent = groups.at(-1);
    if (heading.level === 3 && parent?.main.level === 2) {
      parent.children.push(heading);
    } else {
      groups.push({ main: heading, children: [] });
    }
  }

  return (
    <nav aria-label={label} className="border-t border-line-subtle pt-4">
      <p className="text-small font-semibold">On this page</p>
      <ul className="mt-3 space-y-2">
        {groups.map(({ main, children }) => (
          <li key={main.id}>
            <Link
              href={`#${encodeURIComponent(main.id)}`}
              className="text-small"
            >
              {main.label}
            </Link>
            {children.length > 0 && (
              <ul className="mt-2 space-y-2 border-s border-line-subtle ps-3">
                {children.map(({ id, label }) => (
                  <li key={id}>
                    <Link
                      href={`#${encodeURIComponent(id)}`}
                      className="text-small"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
