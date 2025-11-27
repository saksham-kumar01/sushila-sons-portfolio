import React from "react";
import { Phone, MapPin } from "lucide-react";

const BusinessHeader = () => {
  const displayAddress =
    "SHOP NO.22 & 23, TYAGI MARKET H NO.362, JAGRITI VIHAR SECTOR-23, SANJAY NAGAR, GHAZIABAD-201002";

  const mapDestination =
    "JAGRITI VIHAR SECTOR-23, SANJAY NAGAR, GHAZIABAD-201002";

  const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    mapDestination
  )}`;

  return (
    <header className="relative bg-gradient-to-br from-primary via-primary to-primary/90 text-primary-foreground overflow-hidden flex flex-col">
      <div className="relative z-20 w-full bg-black/20 backdrop-blur-sm border-b border-white/10">
        <div className="container mx-auto px-4 py-2">
          <div className="flex justify-center md:justify-end">
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 text-sm md:text-base font-medium text-white/90 hover:text-white transition-colors duration-200"
              title="Click to start navigation"
            >
              <div className="p-1.5 bg-white/10 rounded-full group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                <MapPin className="w-4 h-4" />
              </div>
              <span className="border-b border-transparent group-hover:border-white/50 pb-0.5">
                {displayAddress}
              </span>
            </a>
          </div>
        </div>
      </div>

      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,.1)_25%,rgba(255,255,255,.1)_50%,transparent_50%,transparent_75%,rgba(255,255,255,.1)_75%,rgba(255,255,255,.1))] bg-[length:60px_60px]"></div>
      </div>

      <div className="container mx-auto px-4 py-20 md:py-28 relative z-10 flex-grow flex items-center">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight">
            SUSHILA & SONS
          </h1>
          <p className="text-lg md:text-xl lg:text-2xl text-primary-foreground/90 font-medium">
            Authorized Distributor of Rajshri Plastic Wood Pvt. Ltd.
          </p>
          <div className="pt-8 flex flex-wrap gap-4 justify-center">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-4 rounded-lg font-semibold text-lg transition-all shadow-lg hover:shadow-xl hover:scale-105"
            >
              <Phone className="w-5 h-5" />
              Contact Us
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-primary-foreground px-8 py-4 rounded-lg font-semibold text-lg transition-all border-2 border-white/30"
            >
              View Services
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
        <svg
          className="w-full h-12 md:h-16 fill-background"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
            opacity=".25"
          ></path>
          <path
            d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z"
            opacity=".5"
          ></path>
          <path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z"></path>
        </svg>
      </div>
    </header>
  );
};

export default BusinessHeader;
