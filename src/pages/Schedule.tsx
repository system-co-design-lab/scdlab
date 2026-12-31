import Hero from "@/components/Hero";
import SectionHeader from "@/components/SectionHeader";
import { useSiteContent } from "@/lib/siteContentContext";

const categories = ["Achievements", "Events"];

const Schedule = () => {
  const { content } = useSiteContent();

  return (
    <div className="min-h-screen">
      <Hero showScrollIndicator={false} />
      <section className="section-container">
        <SectionHeader title="Activities" subtitle="Lab events and achievements" />
        {content.schedule.length > 0 ? (
          categories.map((category) => {
            const items = content.schedule.filter(
              (event) => (event.category || "Events") === category,
            );
            if (items.length === 0) return null;

            return (
              <div key={category} className="mt-10">
                <h2 className="text-2xl font-bold">{category}</h2>
                <div className="mt-4 space-y-4">
                  {items.map((event, index) => (
                    <article
                      key={`${event.title}-${event.date}-${index}`}
                      className="card-academic"
                    >
                      <h3 className="text-xl font-semibold">{event.title}</h3>
                      <p className="mt-2 text-sm text-accent">
                        {[event.date, event.time, event.location]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                      {event.description && (
                        <p className="mt-3 text-muted-foreground">
                          {event.description}
                        </p>
                      )}
                    </article>
                  ))}
                </div>
              </div>
            );
          })
        ) : (
          <p className="mt-8 text-center text-2xl font-bold text-accent">
            Events will be added soon.
          </p>
        )}
      </section>
    </div>
  );
};

export default Schedule;