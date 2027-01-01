import { Info } from "lucide-react";
import { brand } from "@/data/brand";

export function DemoBanner() {
  return (
    <div className="bg-espresso text-cream/90">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-4 py-2 text-center text-xs sm:px-6">
        <Info className="size-3.5 shrink-0 text-terracotta" aria-hidden="true" />
        <p>{brand.demoNotice}</p>
      </div>
    </div>
  );
}
