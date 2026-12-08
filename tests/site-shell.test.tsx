// @vitest-environment jsdom
import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { MemoryRouter, Route, Routes, useLocation } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SiteShell } from "../app/components/layout/site-shell";
import { themeBootstrap } from "../app/components/layout/theme";

function Page() {
  return (
    <h1>
      {useLocation().pathname === "/" ? "Home content" : "Preview content"}
    </h1>
  );
}

function renderShell() {
  return render(
    <MemoryRouter>
      <SiteShell>
        <Routes>
          <Route path="/" element={<Page />} />
          <Route path="/__components" element={<Page />} />
        </Routes>
      </SiteShell>
    </MemoryRouter>,
  );
}

afterEach(() => {
  cleanup();
  localStorage.clear();
  delete document.documentElement.dataset.shellJs;
  delete document.documentElement.dataset.theme;
  vi.restoreAllMocks();
});

describe("shared shell", () => {
  it("renders one set of landmarks, a skip target, and a current route", () => {
    renderShell();
    const skip = screen.getByRole("link", { name: "Skip to content" });
    const main = screen.getByRole("main");
    const nav = screen.getByRole("navigation", { name: "Primary" });
    expect(skip.getAttribute("href")).toBe(`#${main.id}`);
    expect(main.tabIndex).toBe(-1);
    expect(screen.getAllByRole("banner")).toHaveLength(1);
    expect(screen.getAllByRole("contentinfo")).toHaveLength(1);
    expect(within(nav).getByRole("link", { current: "page" }).textContent).toBe(
      "Home",
    );
  });

  it("closes on Escape, restores focus, and moves focus to content after navigation", () => {
    renderShell();
    const menu = screen.getByRole("button", { name: "Menu" });
    const nav = screen.getByRole("navigation", { name: "Primary" });
    const destination = within(nav).getByRole("link", { name: "Components" });
    expect(menu.getAttribute("aria-controls")).toBe(nav.id);
    expect(menu.getAttribute("aria-expanded")).toBe("false");

    fireEvent.click(menu);
    expect(menu.getAttribute("aria-expanded")).toBe("true");
    destination.focus();
    fireEvent.keyDown(destination, { key: "Escape" });
    expect(menu.getAttribute("aria-expanded")).toBe("false");
    expect(document.activeElement).toBe(menu);

    fireEvent.click(menu);
    fireEvent.click(destination);
    expect(menu.getAttribute("aria-expanded")).toBe("false");
    expect(destination.getAttribute("aria-current")).toBe("page");
    expect(document.activeElement).toBe(
      screen.getByRole("heading", { name: "Preview content" }),
    );
  });
});

describe("theme preference", () => {
  const initialize = new Function("document", "localStorage", themeBootstrap);

  it("applies a saved theme before rendering the app and persists user changes", () => {
    localStorage.setItem("yorchi-theme", "dark");
    initialize(document, localStorage);
    expect(document.documentElement.dataset.theme).toBe("dark");

    renderShell();
    const select = screen.getByRole<HTMLSelectElement>("combobox", {
      name: "Theme",
    });
    expect(select.value).toBe("dark");
    fireEvent.change(select, { target: { value: "light" } });
    expect(localStorage.getItem("yorchi-theme")).toBe("light");
    expect(document.documentElement.dataset.theme).toBe("light");

    fireEvent.change(select, { target: { value: "system" } });
    expect(localStorage.getItem("yorchi-theme")).toBe("system");
    expect(document.documentElement.dataset.theme).toBe("system");
  });

  it("uses system mode when the preference is invalid or storage is blocked", () => {
    localStorage.setItem("yorchi-theme", "invalid");
    initialize(document, localStorage);
    expect(document.documentElement.dataset.theme).toBe("system");

    initialize(document, {
      getItem() {
        throw new Error("Storage unavailable");
      },
    });
    expect(document.documentElement.dataset.theme).toBe("system");
    expect(document.documentElement.hasAttribute("data-shell-js")).toBe(true);
  });
});
