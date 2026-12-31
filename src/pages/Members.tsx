import { toast } from "sonner";
import Hero from "@/components/Hero";
import SectionHeader from "@/components/SectionHeader";
import { getCmsImageUrl } from "@/lib/siteContent";
import { useSiteContent } from "@/lib/siteContentContext";

const Members = () => {
  const { content } = useSiteContent();

  return (
    <div className="min-h-screen">
      <Hero showScrollIndicator={false} />
      <section className="section-container">
        <SectionHeader title="Lab Members" subtitle="Meet our research team" />
        {content.members.length > 0 ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {content.members.map((member) => {
              const photo = getCmsImageUrl(member.photo);
              return (
                <article
                  key={`${member.name}-${member.role}`}
                  className="card-academic text-center"
                >
                  {photo && (
                    <img
                      src={`${photo}&w=600`}
                      alt={member.name}
                      className="mx-auto mb-4 aspect-[3/4] w-48 rounded-lg object-cover object-top"
                    />                  )}
                  <h2 className="text-xl font-semibold">{member.name}</h2>
                  {member.role && (
                    <p className="mt-1 text-sm text-accent">{member.role}</p>
                  )}
                  {member.bio && (
                    <p className="mt-3 text-muted-foreground">{member.bio}</p>
                  )}
                  {member.researchInterests?.length > 0 && (
                    <p className="mt-3 text-sm text-muted-foreground">
                      {member.researchInterests.join(" · ")}
                    </p>
                  )}
                  <div className="mt-4 flex justify-center gap-4 text-sm">
                    {member.email && (
                      <button
                        className="break-all text-accent hover:underline"
                        title="Click to copy"
                        onClick={async () => {
                          await navigator.clipboard.writeText(member.email);
                          toast("Email copied");
                        }}
                      >
                        {member.email}
                      </button>
                    )}
                    {member.website && (
                      <a
                        className="text-accent underline"
                        href={member.website}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Website
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <p className="mt-8 text-center text-2xl font-bold text-accent">
            Members will be added soon.
          </p>
        )}
      </section>
    </div>
  );
};

export default Members;
