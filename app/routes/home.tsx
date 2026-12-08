import { useLoaderData, type MetaFunction } from "react-router";
import { getPublicIdentity } from "../features/professional/professional-data";
import { HomePage } from "../features/home/home-page";
import { getHomepageData } from "../features/home/homepage-data";
import { content } from "../lib/content/content.server";
import { homeMeta } from "../lib/content/metadata";

export function loader() {
  return getHomepageData(content);
}

export const meta: MetaFunction<typeof loader> = ({ loaderData }) =>
  homeMeta(loaderData?.identity ?? getPublicIdentity(null));

export default function Home() {
  return <HomePage content={useLoaderData<typeof loader>()} />;
}
