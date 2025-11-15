import BusinessHeader from "@/components/BusinessHeader";
import Services from "@/components/Services";
import Contact from "@/components/Contact";
import GalleryPlaceholder from "@/components/GalleryPlaceholder";

const Index = () => {
  return (
    <div className="min-h-screen">
      <BusinessHeader />
      <Services />
      <GalleryPlaceholder />
      <Contact />
      
      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-lg font-semibold mb-2">SUSHILA & SONS</p>
          <p className="text-sm text-primary-foreground/80">
            Authorized Distributor of Rajshri Plastic Wood Pvt. Ltd.
          </p>
          <p className="text-sm text-primary-foreground/60 mt-4">
            © {new Date().getFullYear()} All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
