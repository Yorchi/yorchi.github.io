import { Badge } from "../../components/ui/badge";
import { BentoGrid, BentoItem } from "../../components/ui/bento-grid";
import type { CapabilityGroup } from "./group-technologies";

export function EngineeringCapabilities({
  groups,
}: {
  groups: readonly CapabilityGroup[];
}) {
  return (
    <BentoGrid>
      {groups.map(({ group, items }) => (
        <BentoItem
          key={group}
          tablet={3}
          desktop={4}
          className="border-t border-line-subtle pt-4"
        >
          <h3 className="text-h3">{group}</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {items.map(({ id, name }) => (
              <li key={id}>
                <Badge>{name}</Badge>
              </li>
            ))}
          </ul>
        </BentoItem>
      ))}
    </BentoGrid>
  );
}
