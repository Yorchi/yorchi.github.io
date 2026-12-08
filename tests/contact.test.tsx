// @vitest-environment jsdom
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { EmailCopy } from "../app/features/professional/email-copy";
import {
  getContactChannels,
  getPublicIdentity,
} from "../app/features/professional/professional-data";

const email = "fixture@example.com";

afterEach(() => {
  cleanup();
  Reflect.deleteProperty(navigator, "clipboard");
});

function setClipboard(writeText: (text: string) => Promise<void>) {
  Object.defineProperty(navigator, "clipboard", {
    configurable: true,
    value: { writeText },
  });
}

describe("professional contact", () => {
  it("omits channels with no approved values", () => {
    const channels = getContactChannels(getPublicIdentity(null));
    expect(channels.map(({ label }) => label)).toEqual(["GitHub"]);
  });

  it("copies configured email and announces success without moving focus", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    setClipboard(writeText);
    render(<EmailCopy email={email} />);

    const button = screen.getByRole("button", { name: "Copy email address" });
    button.focus();
    fireEvent.click(button);
    await waitFor(() =>
      expect(screen.getByRole("status").textContent).toBe(
        "Email address copied.",
      ),
    );
    expect(writeText).toHaveBeenCalledWith(email);
    expect(document.activeElement).toBe(button);
  });

  it("provides a selectable-address fallback when clipboard access is unavailable or denied", async () => {
    for (const writeText of [
      undefined,
      vi.fn().mockRejectedValue(new Error("Denied")),
    ]) {
      if (writeText) setClipboard(writeText);
      const view = render(<EmailCopy email={email} />);
      fireEvent.click(
        screen.getByRole("button", { name: "Copy email address" }),
      );
      await waitFor(() =>
        expect(screen.getByRole("status").textContent).toMatch(
          /select the address or use the email link/,
        ),
      );
      view.unmount();
    }
  });
});
