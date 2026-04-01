import ProtectedRoute from "../components/ProtectedRoute";

export default function ResumeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ProtectedRoute>{children}</ProtectedRoute>;
}
