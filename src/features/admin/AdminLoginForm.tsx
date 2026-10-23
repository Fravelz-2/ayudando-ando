"use client";

import { signInWithEmailAndPassword } from "firebase/auth";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { adminButtonClass, adminInputClass } from "@/lib/admin/input-classes";
import { cn } from "@/lib/cn";
import { mapFirebaseClientAuthError } from "@/lib/firebase/client-auth-errors";
import { getFirebaseAuth } from "@/lib/firebase/client";

async function establishSession(idToken: string): Promise<string | null> {
  const response = await fetch("/api/admin/session", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ idToken }),
  });

  if (!response.ok) {
    const data = (await response.json().catch(() => null)) as {
      error?: string;
    } | null;
    return data?.error ?? "No se pudo iniciar sesión";
  }

  return null;
}

export function AdminLoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const credential = await signInWithEmailAndPassword(
        getFirebaseAuth(),
        email.trim(),
        password,
      );
      const idToken = await credential.user.getIdToken();
      const sessionError = await establishSession(idToken);

      if (sessionError) {
        await getFirebaseAuth().signOut();
        setError(sessionError);
        return;
      }

      router.replace("/admin");
      router.refresh();
    } catch (err) {
      setError(mapFirebaseClientAuthError(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label
          htmlFor="admin-email"
          className="text-aa-text-muted mb-1 block text-sm"
        >
          Correo
        </label>
        <input
          id="admin-email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className={adminInputClass}
        />
      </div>

      <div>
        <label
          htmlFor="admin-password"
          className="text-aa-text-muted mb-1 block text-sm"
        >
          Contraseña
        </label>
        <input
          id="admin-password"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className={adminInputClass}
        />
      </div>

      {error ? (
        <p className="text-aa-accent text-sm" role="alert">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={loading}
        className={cn(adminButtonClass, "w-full")}
      >
        {loading ? "Entrando…" : "Iniciar sesión"}
      </button>
    </form>
  );
}
