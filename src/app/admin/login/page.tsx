import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { AdminLoginForm } from "@/features/admin/AdminLoginForm";
import { isAdminAuthConfigured } from "@/lib/firebase/config";
import { getVerifiedAdminFromCookies } from "@/lib/firebase/server-auth";

export const metadata: Metadata = {
  title: "Iniciar sesión",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  if (!isAdminAuthConfigured()) {
    return (
      <div className="mx-auto max-w-md px-4 py-16 text-center">
        <h1 className="text-aa-text text-2xl font-bold">
          Admin no configurado
        </h1>
        <p className="text-aa-text-muted mt-3 text-sm leading-relaxed">
          Configura Firebase y{" "}
          <code className="text-aa-text">FIREBASE_ADMIN_UID</code> en tu entorno
          para habilitar el panel.
        </p>
      </div>
    );
  }

  const admin = await getVerifiedAdminFromCookies();
  if (admin) {
    redirect("/admin");
  }

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <h1 className="text-aa-text text-2xl font-bold">Admin Ayudando-Ando</h1>
      <p className="text-aa-text-muted mt-2 text-sm leading-relaxed">
        Inicia sesión con tu usuario de Firebase autorizado.
      </p>
      <div className="border-aa-border bg-aa-surface mt-6 rounded-xl border p-6">
        <AdminLoginForm />
      </div>
    </div>
  );
}
