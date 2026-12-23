import Hero from "@/components/Hero";
import SectionHeader from "@/components/SectionHeader";
import { useSiteContent } from "@/lib/siteContentContext";

const Publications = () => {
  const { content } = useSiteContent();
  const categories = [
    "Journals",
    "Conference Papers",
    "Poster and Workshop Presentations",
    "Patents",
  ];

  return (
    <div className="min-h-screen">
      <Hero showScrollIndicator={false} />
      <section className="section-container">
        <SectionHeader
          title="Publications"
          subtitle="Our research contributions to top-tier venues"
        />

        {categories.map((category) => {
          const publications = content.publications.filter(
            (publication) => publication.category === category,
          );
          if (publications.length === 0) return null;

          return (
            <section key={category}>
              <h2 className="mt-10 mb-4 text-xl font-bold underline">
                {category}
              </h2>
              <ol className="ml-4 list-decimal space-y-6">
                {publications.map((publication, index) => (
                  <li
                    key={`${publication.title}-${index}`}
                    className="pl-2"
                  >
                    <p className="font-semibold">{publication.authors}</p>
                    {publication.link ? (
                      <a
                        className="text-purple-600 underline"
                        href={publication.link}
                        target="_blank"
                        rel="noreferrer"
                      >
                        “{publication.title}”
                      </a>
                    ) : (
                      <span>“{publication.title}”</span>
                    )}
                    {publication.venue && (
                      <p className="mt-1 font-bold">{publication.venue}</p>
                    )}
                    {publication.details && (
                      <p className="mt-1">{publication.details}</p>
                    )}
                  </li>
                ))}
              </ol>
            </section>
          );
        })}

        {content.publications.length === 0 && (
          <p className="mt-8 text-muted-foreground">
            Publications will be added soon.
          </p>
        )}
      </section>
    </div>
  );
};

export default Publications;
