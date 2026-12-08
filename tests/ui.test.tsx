// @vitest-environment jsdom
import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Badge } from "../app/components/ui/badge";
import { BentoGrid, BentoItem } from "../app/components/ui/bento-grid";
import { Button, ButtonLink } from "../app/components/ui/button";
import { Card } from "../app/components/ui/card";
import { Container } from "../app/components/ui/container";
import { Link } from "../app/components/ui/link";
import { SectionHeading } from "../app/components/ui/section-heading";

afterEach(cleanup);

describe.each(["light", "dark"])("%s theme markup", (theme) => {
  it("uses native buttons with an accessible icon name and disabled behavior", () => {
    const onClick = vi.fn();
    render(
      <div data-theme={theme}>
        <Button onClick={onClick}>Primary</Button>
        <Button variant="secondary" disabled onClick={onClick}>
          Unavailable
        </Button>
        <Button variant="icon" aria-label="Add item">
          +
        </Button>
        <Button variant="ghost" aria-pressed>
          Toggle
        </Button>
      </div>,
    );

    const primary = screen.getByRole("button", { name: "Primary" });
    expect(primary.getAttribute("type")).toBe("button");
    fireEvent.click(primary);
    const unavailable = screen.getByRole<HTMLButtonElement>("button", {
      name: "Unavailable",
    });
    expect(unavailable.disabled).toBe(true);
    fireEvent.click(unavailable);
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("button", { name: "Add item" }).textContent).toBe(
      "+",
    );
    expect(
      screen.getByRole("button", { name: "Toggle", pressed: true }),
    ).toBeTruthy();
  });

  it("keeps links native and describes the new tab when requested", () => {
    render(
      <div data-theme={theme}>
        <ButtonLink href="/work/">View work</ButtonLink>
        <Link href="#details">Details</Link>
        <Link href="/" variant="navigation" aria-current="page">
          Home
        </Link>
        <Link href="https://example.com" variant="external" newTab>
          Example
        </Link>
      </div>,
    );

    expect(
      screen.getByRole("link", { name: "View work" }).getAttribute("href"),
    ).toBe("/work/");
    expect(
      screen.getByRole("link", { name: "Details" }).getAttribute("href"),
    ).toBe("#details");
    expect(screen.getByRole("link", { current: "page" }).textContent).toBe(
      "Home",
    );
    const external = screen.getByRole("link", {
      name: "Example",
      description: "Opens in a new tab",
    });
    expect(external.getAttribute("target")).toBe("_blank");
    expect(external.getAttribute("rel")).toBe("noopener noreferrer");
  });
});

describe("layout primitives", () => {
  it("preserves heading and bento source order and uses one link for the interactive card", () => {
    render(
      <Container measure="reading">
        <SectionHeading
          title="Work"
          as="h3"
          size="h2"
          description="Description"
          action={<Link href="#more">Browse</Link>}
        />
        <BentoGrid role="group" aria-label="Work cards">
          <BentoItem tablet={3} desktop={7}>
            <Card variant="interactive" href="/first/" aria-labelledby="first">
              <h4 id="first">First</h4>
              <p>Supporting text</p>
            </Card>
          </BentoItem>
          <BentoItem tablet={3} desktop={5}>
            <Card variant="featured">Second</Card>
          </BentoItem>
        </BentoGrid>
      </Container>,
    );

    expect(
      screen.getByRole("heading", { name: "Work", level: 3 }).nextElementSibling
        ?.textContent,
    ).toBe("Description");
    const group = screen.getByRole("group", { name: "Work cards" });
    const links = within(group).getAllByRole("link");
    expect(links).toHaveLength(1);
    expect(links[0]).toBe(within(group).getByRole("link", { name: "First" }));
    expect(group.firstElementChild?.textContent).toContain("First");
    expect(group.lastElementChild?.textContent).toBe("Second");
    expect(
      (group.firstElementChild as HTMLElement).style.getPropertyValue(
        "--desktop-span",
      ),
    ).toBe("7");
  });

  it("renders status badges as visible, noninteractive text", () => {
    render(<Badge variant="critical">Failed</Badge>);
    const badge = screen.getByText("Failed");
    expect(badge.tagName).toBe("SPAN");
    expect(badge.hasAttribute("tabindex")).toBe(false);
    expect(screen.queryByRole("button")).toBeNull();
  });
});
