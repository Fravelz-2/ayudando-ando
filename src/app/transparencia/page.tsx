import type { Metadata } from "next";

import { TransparencyPage } from "@/features/transparency/TransparencyPage";

export const metadata: Metadata = {
  title: "Transparencia",
  description:
    "Recaudo, gastos en calle, movimientos publicados y la misión de Ayudando-Ando.",
};

export default function Page() {
  return <TransparencyPage />;
}
