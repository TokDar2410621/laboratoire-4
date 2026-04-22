import BlogList from "@/components/BlogList";
import { listerPublications } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function Page() {
  const publications = await listerPublications();
  return <BlogList publicationsInitiales={publications} />;
}
