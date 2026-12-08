import { useState } from "react";
import { Badge } from "../components/ui/badge";
import { BentoGrid, BentoItem } from "../components/ui/bento-grid";
import { Button, ButtonLink } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Link } from "../components/ui/link";
import { SectionHeading } from "../components/ui/section-heading";

type Theme = "system" | "light" | "dark";

export function meta() {
  return [{ title: "Component preview" }];
}

export default function ComponentPreview() {
  const [theme, setTheme] = useState<Theme>("system");
  const [pressed, setPressed] = useState(false);

  return (
    <div data-theme={theme} className="bg-canvas px-4 py-section text-ink">
      <div className="space-y-12">
        <SectionHeading
          as="h1"
          size="h1"
          title="Component preview"
          action={
            <label className="flex items-center gap-3 text-small">
              Preview theme
              <select
                className="min-h-target rounded-control border-(length:--border-rule) border-line-control bg-surface px-3"
                value={theme}
                onChange={(event) => {
                  const value = event.currentTarget.value;
                  if (
                    value === "light" ||
                    value === "dark" ||
                    value === "system"
                  ) {
                    setTheme(value);
                  }
                }}
              >
                <option value="system">System</option>
                <option value="light">Light</option>
                <option value="dark">Dark</option>
              </select>
            </label>
          }
        />
        <section aria-labelledby="controls" className="space-y-4">
          <SectionHeading id="controls" title="Controls" />
          <div className="flex flex-wrap items-center gap-3">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button
              variant="ghost"
              aria-pressed={pressed}
              onClick={() => setPressed(!pressed)}
            >
              Toggle option
            </Button>
            <Button variant="icon" aria-label="Add item">
              +
            </Button>
            <Button disabled>Unavailable</Button>
            <ButtonLink href="#cards" size="large">
              View cards
            </ButtonLink>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="#cards">Inline link</Link>
            <Link href="/__components" variant="navigation" aria-current="page">
              Components
            </Link>
            <Link href="https://example.com/" variant="external" newTab>
              Example website
            </Link>
          </div>
        </section>
        <section aria-labelledby="cards" className="space-y-4">
          <SectionHeading
            id="cards"
            title="Cards and badges"
            description="Bento items stack in source order and gain spans as space allows."
          />
          <BentoGrid>
            <BentoItem tablet={6} desktop={7}>
              <Card variant="featured" className="h-full space-y-4">
                <h3 className="text-h3">Featured card</h3>
                <div className="flex flex-wrap gap-2">
                  <Badge>Technology</Badge>
                  <Badge variant="category">Category</Badge>
                  <Badge variant="lifecycle">In progress</Badge>
                </div>
              </Card>
            </BentoItem>
            <BentoItem tablet={3} desktop={5}>
              <Card
                variant="interactive"
                href="#controls"
                aria-labelledby="interactive-title"
                className="h-full"
              >
                <h3 id="interactive-title" className="text-h3 underline">
                  Interactive card
                </h3>
                <p className="mt-2 text-ink-muted">Back to controls</p>
              </Card>
            </BentoItem>
            <BentoItem tablet={3}>
              <Card className="space-y-4">
                <h3 className="text-h3">Standard card</h3>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="positive">Verified</Badge>
                  <Badge variant="warning">Needs review</Badge>
                  <Badge variant="critical">Failed</Badge>
                </div>
              </Card>
            </BentoItem>
          </BentoGrid>
        </section>
      </div>
    </div>
  );
}
