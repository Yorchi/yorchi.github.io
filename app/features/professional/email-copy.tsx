import { useState } from "react";
import { useHydrated } from "../../components/layout/use-hydrated";
import { Button } from "../../components/ui/button";

export function EmailCopy({ email }: { email: string }) {
  const hydrated = useHydrated();
  const [status, setStatus] = useState("");

  async function copyEmail() {
    setStatus("");
    try {
      if (!navigator.clipboard?.writeText)
        throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(email);
      setStatus("Email address copied.");
    } catch {
      setStatus(
        "Could not copy the address. You can select the address or use the email link.",
      );
    }
  }

  return (
    <div hidden={!hydrated} className="contents">
      <Button variant="secondary" onClick={copyEmail}>
        Copy email address
      </Button>
      <p role="status" className="basis-full text-small text-ink-muted">
        {status}
      </p>
    </div>
  );
}
