import { NextStudio } from "next-sanity/studio";
import config from "../../../sanity.config.mjs";

export const dynamic = "force-static";
export { metadata, viewport } from "next-sanity/studio";

export function generateStaticParams() {
  return [{ tool: [] }];
}

export default function SanityPanelPage() {
  return <NextStudio config={config} />;
}
