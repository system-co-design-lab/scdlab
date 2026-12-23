import {
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { SiteContentContext } from "@/lib/siteContentContext";
import {
  defaultSiteContent,
  fetchSiteContent,
  isSanityConfigured,
  mergeSiteContent,
} from "@/lib/siteContent";

export function SiteContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState(defaultSiteContent);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isSanityConfigured) return;

    let active = true;
    fetchSiteContent()
      .then((remote) => {
        if (!active) return;
        if (!remote) {
          setError(
            "Sanity is connected, but the Website content document has not been created yet. Open /admin and create it to publish edits.",
          );
          return;
        }
        setContent(mergeSiteContent(remote));
        setError(null);
      })
      .catch((cause: unknown) => {
        if (!active) return;
        const message =
          cause instanceof Error
            ? cause.message
            : "Unknown Sanity request error.";
        console.error("Could not load published Sanity content:", cause);
        setError(`Could not load website content from Sanity: ${message}`);
      });

    return () => {
      active = false;
    };
  }, []);

  const value = useMemo(() => ({ content, error }), [content, error]);
  return (
    <SiteContentContext.Provider value={value}>
      {children}
    </SiteContentContext.Provider>
  );
}
