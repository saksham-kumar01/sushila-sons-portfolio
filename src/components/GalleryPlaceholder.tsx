import { Card } from "@/components/ui/card";
import { Image, Clock } from "lucide-react";

const GalleryPlaceholder = () => {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Our Portfolio
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Showcasing our finest work and completed projects
          </p>
        </div>

        <Card className="border-2 border-dashed border-muted-foreground/30 bg-muted/30 p-12 md:p-20">
          <div className="flex flex-col items-center justify-center text-center space-y-6">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
              <Image className="w-10 h-10 text-primary" />
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-foreground">
              Project Photos and Case Studies Coming Soon!
            </h3>
            <p className="text-lg text-muted-foreground max-w-lg">
              We're preparing an extensive gallery of our completed projects to showcase our craftsmanship and attention to detail.
            </p>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Clock className="w-5 h-5" />
              <span className="text-sm font-medium">Gallery Under Construction</span>
            </div>
          </div>
        </Card>

        {/* Placeholder grid for future images */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-8 opacity-40">
          {[...Array(8)].map((_, index) => (
            <div 
              key={index} 
              className="aspect-square bg-muted rounded-lg border border-border animate-pulse"
            ></div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GalleryPlaceholder;
