import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./src/sanity/schema";
import { sanityConfig } from "./src/lib/siteContent";

export default defineConfig({
  name: "default",
  title: "System Co-Design Lab",
  projectId: sanityConfig.projectId,
  dataset: sanityConfig.dataset,
  basePath: "/admin",
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Website")
          .items([
            S.listItem()
              .title("Website content")
              .id("siteContent")
              .child(
                S.document()
                  .schemaType("siteContent")
                  .documentId("siteContent"),
              ),
          ]),
    }),
  ],
  schema: {
    types: schemaTypes,
  },
});
