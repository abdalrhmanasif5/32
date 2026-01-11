import { PackageForm } from "@/components/admin/package-form";

export const dynamic = "force-dynamic";

export default function EditPackagePage({ params }: { params: { id: string } }) {
  return <PackageForm mode="edit" id={params.id} />;
}

