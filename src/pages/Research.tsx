import Hero from "@/components/Hero";
import SectionHeader from "@/components/SectionHeader";
import { useSiteContent } from "@/lib/siteContentContext";

const Research = () => {
  const { content } = useSiteContent();

  return (
    <div className="min-h-screen">
      <Hero showScrollIndicator={false} />
      <section className="section-container">
        <SectionHeader
          title="Research"
          subtitle="Research areas and their related projects"
        />
        {content.researchAreas.length > 0 ? (
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {content.researchAreas.map((area) => (
              <article key={area.title} className="card-academic">
                <h2 className="text-xl font-semibold text-foreground">
                  {area.title}
                </h2>
                {area.shortDescription && (
                  <p className="mt-2 text-muted-foreground">
                    {area.shortDescription}
                  </p>
                )}
                {area.description && (
                  <p className="mt-4 whitespace-pre-line leading-relaxed text-muted-foreground">
                    {area.description}
                  </p>
                )}
                {area.projects.length > 0 && (
                  <div className="mt-5">
                    <h3 className="font-semibold">Related projects</h3>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-muted-foreground">
                      {area.projects.map((project) => (
                        <li key={project}>{project}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </article>
            ))}
          </div>
        ) : (
          <p className="mt-8 text-center text-2xl font-bold text-accent">
            Research areas will be added soon.
          </p>
        )}
      </section>
    </div>
  );
};

export default Research;
