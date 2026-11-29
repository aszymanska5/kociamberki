"use client";

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./sanity/schema/index.mjs";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "jse6ou94";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

if (!projectId) {
  throw new Error("Set NEXT_PUBLIC_SANITY_PROJECT_ID before starting Sanity Studio.");
}

export default defineConfig({
  name: "kociamberki",
  title: "Kociamberki – panel treści",
  projectId,
  dataset,
  basePath: "/panel",
  plugins: [structureTool()],
  schema: { types: schemaTypes },
});
