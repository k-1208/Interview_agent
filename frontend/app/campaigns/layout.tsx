import ProtectedRoute from "../components/ProtectedRoute";

export default function CampaignsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
      <ProtectedRoute>{children}</ProtectedRoute>
  );
}
