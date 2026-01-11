import { AddonForm } from "@/components/admin/addon-form";

export const dynamic = "force-dynamic";

export default function EditAddonPage({ params }: { params: { id: string } }) {
  return <AddonForm mode="edit" id={params.id} />;
}

