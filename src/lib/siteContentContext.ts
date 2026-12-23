import { createContext, useContext } from "react";
import { defaultSiteContent, type SiteContent } from "@/lib/siteContent";

interface SiteContentContextValue {
  content: SiteContent;
  error: string | null;
}

export const SiteContentContext = createContext<SiteContentContextValue>({
  content: defaultSiteContent,
  error: null,
});

export function useSiteContent(): SiteContentContextValue {
  return useContext(SiteContentContext);
}
