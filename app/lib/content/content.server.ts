import { publishedContent } from "virtual:yorchi-content";
import { createContentRepository } from "./retrieval";

export const content = createContentRepository(publishedContent);
