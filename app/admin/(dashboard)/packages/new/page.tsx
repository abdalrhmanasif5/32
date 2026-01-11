import { PackageForm } from "@/components/admin/package-form";

export const dynamic = "force-dynamic";

export default function NewPackagePage() {
  return <PackageForm mode="create" />;
}

