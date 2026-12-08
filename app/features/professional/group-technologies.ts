import { capabilityOrder } from "../../data/technologies";
import type { Technology } from "../../lib/content/contracts";

export type CapabilityGroup = {
  group: string;
  items: Pick<Technology, "id" | "name">[];
};

export function groupTechnologies(
  technologies: readonly Technology[],
): CapabilityGroup[] {
  const groups = new Map<string, CapabilityGroup["items"]>(
    capabilityOrder.map((group) => [group, []]),
  );

  for (const { id, name, group } of technologies) {
    const items = groups.get(group) ?? [];
    items.push({ id, name });
    groups.set(group, items);
  }

  return Array.from(groups, ([group, items]) => ({ group, items })).filter(
    ({ items }) => items.length > 0,
  );
}
