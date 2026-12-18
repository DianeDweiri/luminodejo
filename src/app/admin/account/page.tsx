import { requireAdmin } from "@/lib/auth";
import { PageTitle } from "@/components/admin/ui";
import PasswordForm from "@/components/admin/PasswordForm";

export default async function AccountPage() {
  const email = await requireAdmin();
  return (
    <>
      <PageTitle>Account</PageTitle>
      <p className="mb-4 text-sm font-semibold">Signed in as {String(email)}</p>
      <PasswordForm />
    </>
  );
}
