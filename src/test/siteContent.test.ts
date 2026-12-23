import { describe, expect, it } from "vitest";
import {
  defaultSiteContent,
  mergeSiteContent,
} from "@/lib/siteContent";

describe("mergeSiteContent", () => {
  it("keeps the existing website content when no CMS document is available", () => {
    expect(mergeSiteContent(null)).toEqual(defaultSiteContent);
  });

  it("uses published CMS values and keeps defaults for omitted sections", () => {
    const content = mergeSiteContent({
      hero: {
        ...defaultSiteContent.hero,
        title: "Updated lab title",
      },
    });

    expect(content.hero.title).toBe("Updated lab title");
    expect(content.home).toEqual(defaultSiteContent.home);
    expect(content.publications).toEqual(defaultSiteContent.publications);
  });
});
