import { lazy, Suspense } from "react";
import { isSanityConfigured } from "@/lib/siteContent";

const SanityStudio = lazy(() => import("@/components/SanityStudio"));

const Admin = () => {
  if (!isSanityConfigured) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background px-6 py-12">
        <section className="w-full max-w-xl rounded-xl border bg-card p-8 shadow-sm">
          <h1 className="text-2xl font-bold text-foreground">
            Sanity setup required
          </h1>
          <p className="mt-3 text-muted-foreground">
            Create a Sanity project, then add its project ID and dataset to a
            local <code>.env.local</code> file using the names in{" "}
            <code>.env.example</code>. Do not put an API token in frontend
            environment variables.
          </p>
          <a
            className="btn-primary mt-6 inline-flex"
            href="https://www.sanity.io/manage"
            target="_blank"
            rel="noreferrer"
          >
            Open Sanity project manager
          </a>
        </section>
      </main>
    );
  }

  return (
    <Suspense
      fallback={
        <main className="flex h-screen items-center justify-center">
          Loading Sanity Studio...
        </main>
      }
    >
      <SanityStudio />
    </Suspense>
  );
};

export default Admin;
