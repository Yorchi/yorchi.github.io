import { portfolioIdentity } from "../../data/profile";
import { Container } from "../ui/container";
import { Link } from "../ui/link";

export function SiteFooter() {
  return (
    <footer className="theme-transition border-t-(length:--border-rule) border-line-subtle bg-canvas">
      <Container className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-4">
        <small className="text-small text-ink-muted">
          {portfolioIdentity.name}
        </small>
        <Link
          href={portfolioIdentity.github}
          variant="external"
          className="inline-flex min-h-target items-center text-small"
        >
          GitHub
        </Link>
      </Container>
    </footer>
  );
}
