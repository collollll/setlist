import { SetlistPageContent } from "@/components/setlist";

interface SetlistPageProps {
  params: Promise<{ id: string }>;
}

export default async function SetlistPage({ params }: SetlistPageProps) {
  const { id } = await params;
  return <SetlistPageContent setlistId={decodeURIComponent(id)} />;
}
