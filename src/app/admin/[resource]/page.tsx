import { ResourceList } from "@/components/AdminUI";

export default function Page({ params }: { params: { resource: string } }) {
  return <ResourceList route={params.resource} />;
}

