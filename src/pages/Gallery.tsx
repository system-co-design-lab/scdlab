import Hero from "@/components/Hero";
import SectionHeader from "@/components/SectionHeader";
import { getCmsImageUrl } from "@/lib/siteContent";
import { useSiteContent } from "@/lib/siteContentContext";

const Gallery = () => {
  const { content } = useSiteContent();

  return (
    <div className="min-h-screen">
      <Hero showScrollIndicator={false} />
      <section className="section-container">
        <SectionHeader title="Gallery" subtitle="Photos from our lab" />
        {content.gallery.length > 0 ? (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {content.gallery.map((item, index) => {
              const image = getCmsImageUrl(item.image);
              return (
                <figure
                  key={`${item.title}-${index}`}
                  className="overflow-hidden rounded-xl border bg-card"
                >
                  {image ? (
                    <img
                      src={image}
                      alt={item.title || item.description || "Lab gallery"}
                      className="h-64 w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-64 items-center justify-center bg-secondary text-sm text-muted-foreground">
                      Add an image in the admin page
                    </div>
                  )}
                  {(item.title || item.description || item.date) && (
                    <figcaption className="p-4">
                      {item.title && (
                        <h2 className="font-semibold">{item.title}</h2>
                      )}
                      {item.description && (
                        <p className="mt-1 text-sm text-muted-foreground">
                          {item.description}
                        </p>
                      )}
                      {item.date && (
                        <p className="mt-2 text-xs text-muted-foreground">
                          {item.date}
                        </p>
                      )}
                    </figcaption>
                  )}
                </figure>
              );
            })}
          </div>
        ) : (
          <p className="mt-8 text-center text-2xl font-bold text-accent">
            Photos will be added soon.
          </p>
        )}
      </section>
    </div>
  );
};

export default Gallery;
