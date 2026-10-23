import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { AdminDashboard } from "@/features/admin/AdminDashboard";
import { isAdminAuthConfigured } from "@/lib/firebase/config";
import { getVerifiedAdminFromCookies } from "@/lib/firebase/server-auth";
import { getSiteConfig } from "@/lib/site-config/get-site-config";
import { readSiteConfigFromFirestore } from "@/lib/site-config/repository";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  if (!isAdminAuthConfigured()) {
    redirect("/admin/login");
  }

  const admin = await getVerifiedAdminFromCookies();
  if (!admin) {
    redirect("/admin/login");
  }

  const [config, record] = await Promise.all([
    getSiteConfig(),
    readSiteConfigFromFirestore(),
  ]);

  return (
    <AdminDashboard
      initialConfig={config}
      adminEmail={admin.email}
      updatedAt={record?.updatedAt ?? null}
      source={record ? "firestore" : "defaults"}
    />
  );
}
