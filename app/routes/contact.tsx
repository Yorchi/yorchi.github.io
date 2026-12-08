import { useLoaderData } from "react-router";
import { Link } from "../components/ui/link";
import { professional } from "../data/professional";
import { EmailCopy } from "../features/professional/email-copy";
import {
  getContactChannels,
  getPublicIdentity,
} from "../features/professional/professional-data";
import { content } from "../lib/content/content.server";
import { pageMeta } from "../lib/content/metadata";
import { contactRoute } from "../site-routes";

export function loader() {
  return getContactChannels(getPublicIdentity(content.getProfile()));
}

export function meta() {
  return pageMeta(
    "Contact",
    "Professional contact channels for Jorge Andrade.",
    contactRoute.href,
  );
}

export default function Contact() {
  const channels = useLoaderData<typeof loader>();

  return (
    <section className="max-w-reading space-y-8 py-section">
      <header className="space-y-3">
        <h1 className="text-h1">Contact</h1>
        <p className="text-lead text-ink-muted">{professional.contact}</p>
      </header>
      <dl className="divide-y divide-line-subtle border-y border-line-subtle">
        {channels.map(({ label, href, display, kind }) => (
          <div
            key={label}
            className="grid gap-2 py-5 tablet:grid-cols-[9rem_minmax(0,1fr)] tablet:gap-6"
          >
            <dt className="font-medium tablet:pt-2">{label}</dt>
            <dd className="flex min-w-0 flex-wrap items-center gap-x-5 gap-y-2">
              <Link
                href={href}
                variant={kind === "email" ? "inline" : "external"}
                className="py-2"
              >
                {display}
              </Link>
              {kind === "email" && <EmailCopy email={display} />}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
