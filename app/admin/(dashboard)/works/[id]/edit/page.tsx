import { WorkForm } from "@/components/admin/work-form";

export const dynamic = "force-dynamic";

export default function EditWorkPage({ params }: { params: { id: string } }) {
  return <WorkForm mode="edit" workId={params.id} />;
}

