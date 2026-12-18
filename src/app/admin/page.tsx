import { requireAdmin } from "@/lib/auth";
import { listApplications, listCrew, listEvents, listMessages } from "@/lib/queries";
import { PageTitle, StatCard } from "@/components/admin/ui";

export default async function Dashboard() {
  await requireAdmin();
  const [crew, events, apps, msgs] = await Promise.all([
    listCrew().catch(() => []),
    listEvents().catch(() => []),
    listApplications().catch(() => []),
    listMessages().catch(() => []),
  ]);
  const newApps = apps.filter((a) => a.status === "new").length;
  const unread = msgs.filter((m) => !m.read).length;
  return (
    <>
      <PageTitle>Dashboard</PageTitle>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Unread messages" value={unread} href="/admin/messages" tint="bg-sun" />
        <StatCard label="New applications" value={newApps} href="/admin/applications" tint="bg-panel" />
        <StatCard label="Events" value={events.length} href="/admin/events" tint="bg-white" />
        <StatCard label="Crew members" value={crew.length} href="/admin/crew" tint="bg-white" />
      </div>
    </>
  );
}
