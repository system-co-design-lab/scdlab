import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
const Admin = lazy(() => import("./pages/Admin"));
import Index from "./pages/Index";
import People from "./pages/PrincipalInvestigator";
import Publications from "./pages/Publications";
import Research from "./pages/Research";
import Projects from "./pages/Projects";
import Courses from "./pages/Courses";
import Gallery from "./pages/Gallery";
import Schedule from "./pages/Schedule";
import NotFound from "./pages/NotFound";
import Members from "./pages/Members";
import {
  SiteContentProvider,
} from "@/components/SiteContentProvider";
import { useSiteContent } from "@/lib/siteContentContext";

const queryClient = new QueryClient();

const AppRoutes = () => {
  const { pathname } = useLocation();
  const isAdmin = pathname.startsWith("/admin");
  const { error } = useSiteContent();

  return (
    <>
      {!isAdmin && <Navbar />}
      <Routes>
        <Route
          path="/admin/*"
          element={
            <Suspense
              fallback={
                <div className="flex min-h-screen items-center justify-center">
                  Loading admin...
                </div>
              }
            >
              <Admin />
            </Suspense>
          }
        />
        <Route path="/" element={<Index />} />
        <Route path="/people" element={<People />} />
        <Route path="/publications" element={<Publications />} />
        <Route path="/research" element={<Research />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/members" element={<Members />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/schedule" element={<Schedule />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      {!isAdmin && error && (
        <div
          role="alert"
          className="fixed bottom-3 left-3 right-3 z-[200] mx-auto max-w-3xl rounded-md border border-destructive/30 bg-background p-3 text-sm text-foreground shadow-lg"
        >
          {error}
        </div>
      )}
    </>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <SiteContentProvider>
        <AppRoutes />
      </SiteContentProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
