import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DoorOpen, Layers, CookingPot, Archive, Wrench, Building2 } from "lucide-react";

const services = [
  {
    icon: DoorOpen,
    title: "PVC, UPVC & WPC Doors",
    description: "High-quality doors and windows for residential and commercial spaces",
  },
  {
    icon: Layers,
    title: "Wall Paneling & False Ceiling",
    description: "Modern and elegant wall solutions with premium finishing",
  },
  {
    icon: CookingPot,
    title: "Modular Kitchens",
    description: "Custom-designed kitchens tailored to your lifestyle",
  },
  {
    icon: Archive,
    title: "Wardrobes & Furniture",
    description: "Space-efficient storage solutions and custom furniture",
  },
  {
    icon: Building2,
    title: "Interior Work",
    description: "Complete interior design and execution services",
  },
  {
    icon: Wrench,
    title: "Custom Solutions",
    description: "Specialized services for unique project requirements",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Our Services
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive interior solutions for your home and business
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card 
                key={index} 
                className="border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-card"
              >
                <CardHeader>
                  <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <CardTitle className="text-xl text-card-foreground">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base text-muted-foreground">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
