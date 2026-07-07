import { ResourceForm } from "@/components/AdminUI";

export default function Page({ params }: { params: { resource: string; id: string } }) {
  return <ResourceForm route={params.resource} id={params.id} />;
}

