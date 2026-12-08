import { portfolioIdentity } from "../../data/profile";
import { professional } from "../../data/professional";
import type { Profile } from "../../lib/content/contracts";
import type { createContentRepository } from "../../lib/content/retrieval";
import { groupTechnologies } from "./group-technologies";

export function getPublicIdentity(profile: Profile | null) {
  return {
    name: profile?.name ?? portfolioIdentity.name,
    title: profile?.title ?? portfolioIdentity.title,
    github: profile?.github ?? portfolioIdentity.github,
    introduction: profile?.introduction ?? professional.introduction,
    location: profile?.location,
    email: profile?.email,
    linkedin: profile?.linkedin,
    resumePdf: profile?.resumePdf,
  };
}

export function getProfessionalData(
  repository: ReturnType<typeof createContentRepository>,
) {
  return {
    identity: getPublicIdentity(repository.getProfile()),
    experience: repository.listExperience(),
    capabilities: groupTechnologies(repository.listTechnologies()),
  };
}

export type PublicIdentity = ReturnType<typeof getPublicIdentity>;

export function getContactChannels({
  github,
  linkedin,
  email,
}: PublicIdentity) {
  return [
    ...(email
      ? [
          {
            label: "Email",
            href: `mailto:${email}`,
            display: email,
            kind: "email" as const,
          },
        ]
      : []),
    ...(linkedin
      ? [
          {
            label: "LinkedIn",
            href: linkedin,
            display: linkedin.replace(/^https:\/\//, ""),
            kind: "external" as const,
          },
        ]
      : []),
    {
      label: "GitHub",
      href: github,
      display: github.replace(/^https:\/\//, ""),
      kind: "external" as const,
    },
  ];
}
