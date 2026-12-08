import {
  data,
  useLoaderData,
  type LoaderFunctionArgs,
  type MetaFunction,
} from "react-router";
import { CaseStudy } from "../features/projects/case-study";
import { projectStack } from "../features/projects/project-data";
import { content } from "../lib/content/content.server";
import { contentMeta } from "../lib/content/metadata";

export function loader({ params }: LoaderFunctionArgs) {
  const entry = params.slug && content.getProject(params.slug);
  if (!entry) throw data("Project not found", { status: 404 });
  return { entry, stack: projectStack(entry.metadata, content.getTechnology) };
}

export const meta: MetaFunction<typeof loader> = ({ loaderData }) =>
  loaderData ? contentMeta(loaderData.entry) : [];

export default function Project() {
  const { entry, stack } = useLoaderData<typeof loader>();
  return <CaseStudy entry={entry} stack={stack} />;
}
