import { useEffect, useRef, type ReactNode } from "react";
import { useLocation, useNavigationType } from "react-router";
import { Container } from "../ui/container";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

export function SiteShell({
  children,
  hasWriting = false,
}: {
  children: ReactNode;
  hasWriting?: boolean;
}) {
  const main = useRef<HTMLElement>(null);
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();
  const previousPath = useRef(pathname);

  useEffect(() => {
    const pathChanged = previousPath.current !== pathname;
    previousPath.current = pathname;

    if (pathChanged && !hash && navigationType !== "POP") {
      const heading = main.current?.querySelector("h1");
      if (heading && !heading.hasAttribute("tabindex")) {
        heading.tabIndex = -1;
      }
      (heading ?? main.current)?.focus({ preventScroll: true });
    }
  }, [pathname, hash, navigationType]);

  return (
    <div data-site-shell className="flex min-h-dvh flex-col">
      <a
        href="#main-content"
        className="site-skip-link absolute z-10 rounded-control bg-surface px-4 py-3 text-small font-medium text-ink focus:start-gutter focus:top-2 focus:underline"
      >
        Skip to content
      </a>
      <SiteHeader hasWriting={hasWriting} />
      <main id="main-content" ref={main} tabIndex={-1} className="grow">
        <Container>{children}</Container>
      </main>
      <SiteFooter />
    </div>
  );
}
