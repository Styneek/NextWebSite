import { MainLayout } from "@/components/layout/MainLayout";
import { RegulationsSection } from "@/components/sections/RegulationsSection";

export const metadata = {
  title: "Regulamin – Baltic Pearl Apartamenty",
  description:
    "Regulamin pobytu w apartamentach Baltic Pearl w Ustce. Zapoznaj się z zasadami i warunkami rezerwacji.",
};

export default function RegulationsPage() {
  return (
    <MainLayout>
      <div className="pt-24">
        <RegulationsSection />
      </div>
    </MainLayout>
  );
}
