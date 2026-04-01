import ProtectedRoute from "../components/ProtectedRoute";

export default function CreateCampaignsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ProtectedRoute>{children}</ProtectedRoute>;
}
