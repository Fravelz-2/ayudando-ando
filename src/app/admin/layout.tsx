export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="bg-aa-bg min-h-[60vh]">{children}</div>;
}
