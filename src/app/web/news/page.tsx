import type { Metadata } from "next";
import ActualitesPage from "./ActualitesPage";

export const metadata: Metadata = {
  title: "Actualités",
  description: "Les dernières nouvelles et annonces de FIADEC-COOP-CA.",
};

export default function Page() {
  return <ActualitesPage />;
}
