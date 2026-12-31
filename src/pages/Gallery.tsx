import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Hero from "@/components/Hero";
import SectionHeader from "@/components/SectionHeader";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { getCmsImageUrl, type SiteContent } from "@/lib/siteContent";
import { useSiteContent } from "@/lib/siteContentContext";

const GalleryCard = ({ item }: { item: SiteContent["gallery"][number] }) => {
  const [current, setCurrent] = useState(0);

  const photos = [...(item.images ?? []), item.image]
    .map((photo) => getCmsImageUrl(photo))
    .filter((url) => url !== "");
  const label = item.title || item.description || "Lab gallery";

  const move = (step: number) =>
    setCurrent((current + step + photos.length) % photos.length);

  return (
    <figure className="overflow-hidden rounded-xl border bg-card">
      {photos.length > 0 ? (
        <Dialog onOpenChange={() => setCurrent(0)}>
          <DialogTrigger className="relative block w-full">
            <img
              src={`${photos[0]}&w=800`}
              alt={label}
              className="h-64 w-full object-cover transition-opacity hover:opacity-90"
            />
            {photos.length > 1 && (
              <span className="absolute bottom-2 right-2 rounded bg-black/70 px-2 py-1 text-xs text-white">
                {photos.length} photos
              </span>
            )}
          </DialogTrigger>
          <DialogContent className="max-w-4xl" aria-describedby={undefined}>
            <DialogTitle className="pr-8">{label}</DialogTitle>
            <img
              src={`${photos[current]}&w=1600`}
              alt={`${label} ${current + 1}`}
              className="h-[70vh] w-full object-contain"
            />
            {photos.length > 1 && (
              <div className="flex items-center justify-center gap-6">
                <button onClick={() => move(-1)} aria-label="Previous photo">
                  <ChevronLeft />
                </button>
                <span className="text-sm">
                  {current + 1} / {photos.length}
                </span>
                <button onClick={() => move(1)} aria-label="Next photo">
                  <ChevronRight />
                </button>
              </div>
            )}
          </DialogContent>
        </Dialog>
      ) : (
        <div className="flex h-64 items-center justify-center bg-secondary text-sm text-muted-foreground">
          Add an image in the admin page
        </div>
      )}
      {(item.title || item.description || item.date) && (
        <figcaption className="p-4">
          {item.title && <h2 className="font-semibold">{item.title}</h2>}
          {item.description && (
            <p className="mt-1 text-sm text-muted-foreground">
              {item.description}
            </p>
          )}
          {item.date && (
            <p className="mt-2 text-xs text-muted-foreground">{item.date}</p>
          )}
        </figcaption>
      )}
    </figure>
  );
};

const Gallery = () => {
  const { content } = useSiteContent();

  return (
    <div className="min-h-screen">
      <Hero showScrollIndicator={false} />
      <section className="section-container">
        <SectionHeader title="Gallery" subtitle="Photos from our lab" />
        {content.gallery.length > 0 ? (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {content.gallery.map((item, index) => (
              <GalleryCard key={`${item.title}-${index}`} item={item} />
            ))}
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