import Hero from "@/components/Hero";
import SectionHeader from "@/components/SectionHeader";
import { useSiteContent } from "@/lib/siteContentContext";

const Schedule = () => {
  const { content } = useSiteContent();

  return (
    <div className="min-h-screen">
      <Hero showScrollIndicator={false} />
      <section className="section-container">
        <SectionHeader title="Schedule" subtitle="Upcoming lab events" />
        {content.schedule.length > 0 ? (
          <div className="mt-10 space-y-4">
            {content.schedule.map((event, index) => (
              <article
                key={`${event.title}-${event.date}-${index}`}
                className="card-academic"
              >
                <h2 className="text-xl font-semibold">{event.title}</h2>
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
