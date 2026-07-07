import { ResourceForm } from "@/components/AdminUI";

export default function Page({ params }: { params: { resource: string } }) {
  return <ResourceForm route={params.resource} />;
}

