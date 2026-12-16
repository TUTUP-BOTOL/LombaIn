
import AdminDashboardShell from "@/components/AdminDashboardShell";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AdminDashboardShell>
      {children}
    </AdminDashboardShell>
  );
}
