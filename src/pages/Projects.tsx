import Hero from "@/components/Hero";
import SectionHeader from "@/components/SectionHeader";
import { getCmsImageUrl } from "@/lib/siteContent";
import { useSiteContent } from "@/lib/siteContentContext";

const Projects = () => {
  const { content } = useSiteContent();

  return (
    <div className="min-h-screen">
      <Hero showScrollIndicator={false} />
      <section className="section-container">
        <SectionHeader
          title="Projects"
          subtitle="Ongoing and completed research projects"
        />
        {content.projects.length > 0 ? (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {content.projects.map((project) => {
              const image = getCmsImageUrl(project.image);
              return (
                <article
                  key={project.title}
                  className="overflow-hidden rounded-xl border bg-card shadow-sm"
                >
                  {image && (
                    <img
                      src={image}
                      alt={project.title}
                      className="h-48 w-full object-cover"
                    />
                  )}
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-3">
                      <h2 className="text-lg font-semibold">{project.title}</h2>
                      {project.status && (
                        <span className="shrink-0 rounded-full bg-accent/10 px-2.5 py-1 text-xs text-accent">
                          {project.status}
                        </span>
                      )}
                    </div>
                    {project.description && (
                      <p className="mt-2 text-sm text-muted-foreground">
                        {project.description}
                      </p>
                    )}
                    {project.longDescription && (
                      <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
                        {project.longDescription}
                      </p>
                    )}
                    {(project.duration || project.team.length > 0) && (
                      <p className="mt-4 text-xs text-muted-foreground">
                        {[project.duration, project.team.join(", ")]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                    )}
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-primary mt-4 inline-flex"
                      >
                        View project
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <p className="mt-8 text-center text-2xl font-bold text-accent">
            Projects will be added soon.
          </p>
        )}
      </section>
    </div>
  );
};

export default Projects;
