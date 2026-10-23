"use client";

import { useRouter } from "next/navigation";
import { useReducer, useRef } from "react";

import { AdminDonationsSection } from "@/features/admin/admin-donations-section";
import { AdminSocialSection } from "@/features/admin/admin-social-section";
import { AdminTransparencySection } from "@/features/admin/admin-transparency-section";
import { emptyEntry } from "@/features/admin/admin-utils";
import {
  adminButtonClass,
  adminButtonSecondaryClass,
} from "@/lib/admin/input-classes";
import type {
  SiteConfig,
  TransparencySummaryStats,
} from "@/lib/site-config/types";
import { withAutoLastUpdateIfMoneyChanged } from "@/lib/transparency/auto-last-update";
import type { TransparencyEntry } from "@/lib/transparency/types";

type AdminDashboardProps = {
  initialConfig: SiteConfig;
  adminEmail: string;
  updatedAt: string | null;
  source: "firestore" | "defaults";
};

type DashboardState = {
  config: SiteConfig;
  saving: boolean;
  message: string | null;
  error: string | null;
};

type DashboardAction =
  | { type: "replace_config"; config: SiteConfig }
  | { type: "update_config"; updater: (config: SiteConfig) => SiteConfig }
  | { type: "save_start" }
  | { type: "save_success"; message: string }
  | { type: "save_error"; error: string };

function dashboardReducer(
  state: DashboardState,
  action: DashboardAction,
): DashboardState {
  switch (action.type) {
    case "replace_config":
      return { ...state, config: action.config };
    case "update_config":
      return { ...state, config: action.updater(state.config) };
    case "save_start":
      return { ...state, saving: true, message: null, error: null };
    case "save_success":
      return { ...state, saving: false, message: action.message, error: null };
    case "save_error":
      return { ...state, saving: false, error: action.error };
  }
}

export function AdminDashboard({
  initialConfig,
  adminEmail,
  updatedAt,
  source,
}: AdminDashboardProps) {
  const router = useRouter();
  const moneyBaselineRef = useRef(initialConfig.transparency);
  const [{ config, saving, message, error }, dispatch] = useReducer(
    dashboardReducer,
    {
      config: initialConfig,
      saving: false,
      message: null,
      error: null,
    },
  );

  async function handleSave() {
    dispatch({ type: "save_start" });

    const configToSave: SiteConfig = {
      ...config,
      transparency: withAutoLastUpdateIfMoneyChanged(
        moneyBaselineRef.current,
        config.transparency,
      ),
    };

    if (
      configToSave.transparency.lastUpdate !== config.transparency.lastUpdate
    ) {
      dispatch({ type: "replace_config", config: configToSave });
    }

    try {
      const response = await fetch("/api/admin/site-config", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(configToSave),
      });
      const data = (await response.json()) as {
        error?: string;
        config?: SiteConfig & { updatedAt?: string };
      };

      if (!response.ok) {
        throw new Error(data.error ?? "No se pudo guardar");
      }

      moneyBaselineRef.current = configToSave.transparency;
      dispatch({
        type: "save_success",
        message: "Cambios guardados en Firestore.",
      });
      router.refresh();
    } catch (err) {
      dispatch({
        type: "save_error",
        error: err instanceof Error ? err.message : "Error al guardar",
      });
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/session", { method: "DELETE" });
    router.replace("/admin/login");
    router.refresh();
  }

  function updateConfig(updater: (current: SiteConfig) => SiteConfig) {
    dispatch({ type: "update_config", updater });
  }

  function updateDonation<K extends keyof SiteConfig["donations"]>(
    key: K,
    value: SiteConfig["donations"][K],
  ) {
    updateConfig((current) => ({
      ...current,
      donations: { ...current.donations, [key]: value },
    }));
  }

  function updateSocial<K extends keyof SiteConfig["social"]>(
    key: K,
    value: SiteConfig["social"][K],
  ) {
    updateConfig((current) => ({
      ...current,
      social: { ...current.social, [key]: value },
    }));
  }

  function updateTransparency<K extends keyof SiteConfig["transparency"]>(
    key: K,
    value: SiteConfig["transparency"][K],
  ) {
    updateConfig((current) => ({
      ...current,
      transparency: { ...current.transparency, [key]: value },
    }));
  }

  function updateSummary<K extends keyof TransparencySummaryStats>(
    key: K,
    value: TransparencySummaryStats[K],
  ) {
    updateConfig((current) => ({
      ...current,
      transparency: {
        ...current.transparency,
        summary: { ...current.transparency.summary, [key]: value },
      },
    }));
  }

  function updateEntry(index: number, patch: Partial<TransparencyEntry>) {
    updateConfig((current) => ({
      ...current,
      transparency: {
        ...current.transparency,
        entries: current.transparency.entries.map((entry, entryIndex) =>
          entryIndex === index ? { ...entry, ...patch } : entry,
        ),
      },
    }));
  }

  function addEntry() {
    updateConfig((current) => ({
      ...current,
      transparency: {
        ...current.transparency,
        entries: [emptyEntry(), ...current.transparency.entries],
      },
    }));
  }

  function removeEntry(index: number) {
    updateConfig((current) => ({
      ...current,
      transparency: {
        ...current.transparency,
        entries: current.transparency.entries.filter(
          (_, entryIndex) => entryIndex !== index,
        ),
      },
    }));
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-aa-text text-2xl font-bold">Panel admin</h1>
          <p className="text-aa-text-muted mt-1 text-sm break-all">
            Sesión: {adminEmail} · Fuente actual:{" "}
            {source === "firestore" ? "Firestore" : "valores por defecto"}
          </p>
          {updatedAt ? (
            <p className="text-aa-text-muted text-sm">
              Última actualización: {updatedAt}
            </p>
          ) : null}
        </div>
        <button
          type="button"
          onClick={() => void handleLogout()}
          className={adminButtonSecondaryClass}
        >
          Cerrar sesión
        </button>
      </div>

      <AdminDonationsSection
        donations={config.donations}
        onUpdate={updateDonation}
      />
      <AdminSocialSection social={config.social} onUpdate={updateSocial} />
      <AdminTransparencySection
        transparency={config.transparency}
        onUpdate={updateTransparency}
        onUpdateSummary={updateSummary}
        onUpdateEntry={updateEntry}
        onAddEntry={addEntry}
        onRemoveEntry={removeEntry}
      />

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <button
          type="button"
          disabled={saving}
          onClick={() => void handleSave()}
          className={adminButtonClass}
        >
          {saving ? "Guardando…" : "Guardar cambios"}
        </button>
        {message ? (
          <p className="text-aa-positive text-sm" role="status">
            {message}
          </p>
        ) : null}
        {error ? (
          <p className="text-aa-accent text-sm" role="alert">
            {error}
          </p>
        ) : null}
      </div>
    </div>
  );
}
