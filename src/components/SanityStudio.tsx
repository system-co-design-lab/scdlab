import { Studio } from "sanity";
import sanityStudioConfig from "../../sanity.config";

const SanityStudio = () => (
  <main className="h-screen w-full overflow-hidden bg-white">
    <Studio config={sanityStudioConfig} />
  </main>
);

export default SanityStudio;
