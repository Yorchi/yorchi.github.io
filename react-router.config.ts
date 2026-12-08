import type { Config } from "@react-router/dev/config";
import { discoverContent } from "./app/lib/content/discovery.ts";

export default {
  basename: "/",
  ssr: false,
  prerender: () => discoverContent().paths,
} satisfies Config;
