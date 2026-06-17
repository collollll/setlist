import { ArtistPageContent } from "@/components/artist";

interface ArtistPageProps {
  params: Promise<{ mbid: string }>;
  searchParams: Promise<{ name?: string }>;
}

export default async function ArtistPage({ params, searchParams }: ArtistPageProps) {
  const { mbid } = await params;
  const { name } = await searchParams;
  return (
    <ArtistPageContent
      mbid={decodeURIComponent(mbid)}
      nameHint={name ? decodeURIComponent(name) : undefined}
    />
  );
}
