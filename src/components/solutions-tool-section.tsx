import { SolutionsToolForm } from "./solutions-tool-form";
import { Lightbulb } from "lucide-react";
import { sectors } from "@/lib/sectors";

export function SolutionsToolSection() {
  const sectorTitles = sectors.map(s => s.title);

  return (
    <section id="solutions-tool" className="py-20 sm:py-32 bg-background border-t border-border">
      <div className="container grid lg:grid-cols-2 gap-16 items-center max-w-screen-lg">
        <div className="lg:pr-10">
          <div className="inline-flex items-center rounded-lg bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
            <Lightbulb className="h-4 w-4 mr-2" />
            AI-Powered Assistant
          </div>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">
            Find the Right Sector for Your Service
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            Not sure where your service fits? Describe what you do, and our AI will categorize it into one of our specialized sectors. This helps us understand your needs better and connect you with the right experts at GeoVivid.
          </p>
        </div>
        <div className="w-full">
          <SolutionsToolForm sectors={sectorTitles} />
        </div>
      </div>
    </section>
  );
}
