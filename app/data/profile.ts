import type { Profile } from "../lib/content/contracts";

export const portfolioIdentity = {
  name: "Jorge Andrade",
  title: "Senior Full-Stack Engineer",
  github: "https://github.com/Yorchi",
} satisfies Pick<Profile, "name" | "title" | "github">;

// Set the record once the required public fields have been approved.
export const profile: Profile | null = null;
