import { portfolioIdentity } from "../../data/profile";
import { useId, useRef, useState, type MouseEvent } from "react";
import { Link as RouterLink, matchPath, useLocation } from "react-router";
import {
  homeRoute,
  previewRoute,
  siteRoutes,
  writingRoute,
} from "../../site-routes";
import { Button } from "../ui/button";
import { Container } from "../ui/container";
import { ThemeSelect } from "./theme";
import { useHydrated } from "./use-hydrated";

const defaultDestinations = import.meta.env.DEV
  ? [...siteRoutes, previewRoute]
  : siteRoutes;

export function SiteHeader({ hasWriting }: { hasWriting: boolean }) {
  const destinations = hasWriting
    ? [...defaultDestinations, writingRoute]
    : defaultDestinations;
  const location = useLocation();
  const hydrated = useHydrated();
  const navigationId = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const [menu, setMenu] = useState({ locationKey: location.key, open: false });
  // Reset before committing a different route, including Back and Forward.
  if (menu.locationKey !== location.key) {
    setMenu({ locationKey: location.key, open: false });
  }
  const open = menu.locationKey === location.key && menu.open;

  function closeMenu(returnFocus = false) {
    setMenu({ locationKey: location.key, open: false });
    if (returnFocus) trigger.current?.focus();
  }

  function onRouteClick(
    event: MouseEvent<HTMLAnchorElement>,
    current: boolean,
  ) {
    if (
      !open ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.altKey ||
      event.shiftKey
    ) {
      return;
    }
    closeMenu(
      current &&
        event.currentTarget.ownerDocument.activeElement === event.currentTarget,
    );
  }

  return (
    <header
      className="theme-transition border-b-(length:--border-rule) border-line-subtle bg-canvas"
      onBlur={(event) => {
        if (open && !event.currentTarget.contains(event.relatedTarget))
          closeMenu();
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.preventDefault();
          const target = event.target;
          closeMenu(
            target === trigger.current ||
              (target instanceof Element && target.closest("nav") !== null),
          );
        }
      }}
    >
      <Container className="flex min-h-16 flex-wrap items-center gap-x-1 py-2 tablet:gap-x-2 desktop:min-h-18 desktop:gap-x-5">
        <RouterLink
          to={homeRoute.href}
          className="control-transition mr-auto inline-flex min-h-target min-w-0 items-center rounded-badge py-2 text-body font-semibold tracking-tight wrap-anywhere hover:text-accent-hover"
        >
          {portfolioIdentity.name}
        </RouterLink>
        <ThemeSelect />
        <Button
          ref={trigger}
          variant="secondary"
          className="shell-menu-toggle shrink-0 desktop:hidden"
          disabled={!hydrated}
          aria-expanded={open}
          aria-controls={navigationId}
          onClick={() =>
            open
              ? closeMenu()
              : setMenu({ locationKey: location.key, open: true })
          }
        >
          Menu
        </Button>
        <nav
          id={navigationId}
          aria-label="Primary"
          data-open={open}
          className="site-navigation basis-full desktop:basis-auto"
        >
          <ul className="flex flex-col border-t-(length:--border-rule) border-line-subtle pt-2 desktop:flex-row desktop:gap-2 desktop:border-none desktop:pt-0">
            {destinations.map(({ href, label }) => {
              const current = Boolean(
                matchPath({ path: href, end: true }, location.pathname),
              );
              const active =
                current ||
                (href !== "/" &&
                  Boolean(
                    matchPath({ path: href, end: false }, location.pathname),
                  ));
              return (
                <li key={href}>
                  <RouterLink
                    to={href}
                    aria-current={current ? "page" : undefined}
                    data-active={active || undefined}
                    onClick={(event) => onRouteClick(event, current)}
                    className="control-transition flex min-h-target items-center rounded-control px-3 py-2 text-small font-medium text-ink-muted underline-offset-4 hover:bg-surface-hover hover:text-ink active:bg-surface-active data-active:text-ink data-active:underline"
                  >
                    {label}
                  </RouterLink>
                </li>
              );
            })}
          </ul>
        </nav>
      </Container>
    </header>
  );
}
