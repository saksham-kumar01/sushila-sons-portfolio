import React, { useState, useEffect, useCallback } from "react";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { Tag, ChevronLeft, ChevronRight, X, MapPin } from "lucide-react";
import { on } from "events";


const ImageModal = ({ images, initialIndex, onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      // if (e.key === "ArrowRight") goToNext();
      // if (e.key === "ArrowLeft") goToPrev();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const goToPrev = (e) => {
    if (e) e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const goToNext = (e) => {
    if (e) e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  if (!images || images.length === 0) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm animate-in fade-in duration-300"
      onClick={onClose}
    >
      
      <button
        aria-label="Close"
        onClick={onClose}
        className="absolute top-4 right-4 p-2 text-white/70 hover:text-white bg-black/20 hover:bg-white/20 rounded-full transition-all z-50"
      >
        <X className="w-8 h-8" />
      </button>

      
      {images.length > 1 && (
        <button
          aria-label="Close"
          onClick={goToPrev}
          className="absolute left-2 md:left-8 top-1/2 -translate-y-1/2 p-3 text-white/70 hover:text-white bg-black/20 hover:bg-white/20 rounded-full transition-all z-50"
        >
          <ChevronLeft className="w-8 h-8" />
        </button>
      )}

      <div
        className="relative w-full h-full flex items-center justify-center p-4" 
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={images[currentIndex]}
          alt={`Full view ${currentIndex + 1}`}
          className="max-w-full max-h-[90vh] object-contain shadow-2xl rounded-sm"
        />

        
        <div className="absolute bottom-[-20px] left-1/2 -translate-x-1/2 text-white/50 text-sm">
          {currentIndex + 1} / {images.length}
        </div>
      </div>

    
      {images.length > 1 && (
        <button
          aria-label="Close"
          onClick={goToNext}
          className="absolute right-2 md:right-8 top-1/2 -translate-y-1/2 p-3 text-white/70 hover:text-white bg-black/20 hover:bg-white/20 rounded-full transition-all z-50"
        >
          <ChevronRight className="w-8 h-8" />
        </button>
      )}
    </div>
  );
};


const AutoSlideGalleryCard = ({ item, onOpenModal }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const imagesCount = item.images.length;
  const showControls = imagesCount > 1;

  const goToPrev = () => {
    setCurrentImageIndex(
      (prevIndex) => (prevIndex - 1 + imagesCount) % imagesCount
    );
  };

  const goToNext = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex + 1) % imagesCount);
  };

  useEffect(() => {
    if (!showControls) return;
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % imagesCount);
    }, 3000); 
    return () => clearInterval(interval);
  }, [imagesCount, showControls]);

  return (
    <Card className="group relative overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
     
      <div
        className="relative aspect-[4/3] w-full overflow-hidden cursor-pointer"
        onClick={() => onOpenModal(item.images, currentImageIndex)}
      >
        <img
          src={item.images[currentImageIndex]}
          alt={`${item.title} ${currentImageIndex + 1}`}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />


        
        {showControls && (
          <>
            <button
              aria-label="Close"
              onClick={(e) => {
                e.stopPropagation();
                goToPrev();
              }}
              className="absolute left-2 top-1/2 transform -translate-y-1/2 p-2 rounded-full bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 hover:bg-black/70"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              aria-label="Close"
              onClick={(e) => {
                e.stopPropagation();
                goToNext();
              }}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 rounded-full bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 hover:bg-black/70"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}
      </div>

      <CardContent className="p-4 space-y-2">
        <div className="flex items-center gap-2 text-primary text-sm font-semibold">
          <Tag className="w-4 h-4" />
          {item.category}
        </div>
        <CardTitle className="text-lg text-foreground truncate">
          {item.title}
        </CardTitle>
        {showControls && (
          <p className="text-xs text-muted-foreground mt-1">
            Photo {currentImageIndex + 1} of {imagesCount}
          </p>
        )}
      </CardContent>
    </Card>
  );
};


const portfolioItems = [
  {
    title: "All Vinner Doors Designs",
    category: "Vinner Doors",
    images: [
      "images/vinnerDoors/vinner0.jpg",
      "images/vinnerDoors/vinner1.jpg",
      "images/vinnerDoors/vinner2.jpg",
      "images/vinnerDoors/vinner3.jpg",
      "images/vinnerDoors/vinner4.jpg",
    ],
  },
  {
    title: "All Modular Kitchen Designs",
    category: "Modular Kitchen",
    images: [
      "/images/modularkitchen/modularkitchen1.jpg",
      "/images/modularkitchen/modularkitchen2.jpg",
      "/images/modularkitchen/modularkitchen3.jpg",
      "/images/modularkitchen/modularkitchen4.jpg",
      "/images/modularkitchen/modularkitchen5.jpg",
    ],
  },
  {
    title: "All Wardrobe Designs",
    category: "Wardrobe Design",
    images: [
      "/images/wardrobe/wardrobe1.jpg",
      "/images/wardrobe/wardrobe2.jpg",
      "/images/wardrobe/wardrobe3.jpg",
      "/images/wardrobe/wardrobe4.jpg",
      "/images/wardrobe/wardrobe5.jpg",
    ],
  },
  {
    title: "All LED Panels Designs",
    category: "LED Panels Design",
    images: [
      "/images/ledpanels/ledpanels1.jpg",
      "/images/ledpanels/ledpanels2.jpg",
      "/images/ledpanels/ledpanels3.jpg",
      "/images/ledpanels/ledpanels4.jpg",
      "/images/ledpanels/ledpanels5.jpg",
    ],
  },
  {
    title: "All Stylish Doors",
    category: "Stylish Doors",
    images: [
      "/images/stylishdoors/stylishdoors1.jpg",
      "/images/stylishdoors/stylishdoors2.jpg",
      "/images/stylishdoors/stylishdoors3.jpg",
      "/images/stylishdoors/stylishdoors4.jpg",
      "/images/stylishdoors/stylishdoors5.jpg",
    ],
  },
  {
    title: "All Mandirs Design",
    category: "Mandirs Design",
    images: [
      "/images/mandir/mandir1.jpg",
      "/images/mandir/mandir2.jpg",
      "/images/mandir/mandir3.jpg",
      "/images/mandir/mandir4.jpg",
      "/images/mandir/mandir5.jpg",
    ],
  },
  {
    title: "All Wall Paneling & False Ceiling Designs",
    category: "Wall Paneling & False Ceiling",
    images: [
      "/images/falseceiling/falseceiling2.jpg",
      "/images/falseceiling/falseceiling1.jpg",
      "/images/falseceiling/falseceiling3.jpg",
      "/images/falseceiling/falseceiling4.jpg",
      "/images/falseceiling/falseceiling5.jpg",
    ],
  },
  {
    title: "All PVC Doors",
    category: "PVC Doors",
    images: [
      "/images/pvcdoors/pvcdoors1.jpg",
      "/images/pvcdoors/pvcdoors2.jpg",
      "/images/pvcdoors/pvcdoors3.jpg",
      "/images/pvcdoors/pvcdoors4.jpg",
      "/images/pvcdoors/pvcdoors5.jpg",
    ],
  },
  {
    title: "All uPVC Doors and Windows",
    category: "uPVC Doors and Windows",
    images: [
      "/images/upvcdoorsandwindows/upvcdoorsandwindows1.jpg",
      "/images/upvcdoorsandwindows/upvcdoorsandwindows2.jpg",
      "/images/upvcdoorsandwindows/upvcdoorsandwindows3.jpg",
      "/images/upvcdoorsandwindows/upvcdoorsandwindows4.jpg",
      "/images/upvcdoorsandwindows/upvcdoorsandwindows5.jpg",
    ],
  },
];

const Gallery = () => {

  const [lightboxData, setLightboxData] = useState({
    isOpen: false,
    images: [],
    startIndex: 0,
  });

  const openLightbox = (images, index) => {
    setLightboxData({
      isOpen: true,
      images: images,
      startIndex: index,
    });
  };

  const closeLightbox = () => {
    setLightboxData((prev) => ({ ...prev, isOpen: false }));
  };

  return (
    <section className="py-20 md:py-28 bg-background relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Our Portfolio
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Showcasing our finest work and completed projects
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioItems.map((item, index) => (
            <AutoSlideGalleryCard
              key={index}
              item={item}
              onOpenModal={openLightbox}
            />
          ))}
        </div>
      </div>

  
      {lightboxData.isOpen && (
        <ImageModal
          images={lightboxData.images}
          initialIndex={lightboxData.startIndex}
          onClose={closeLightbox}
        />
      )}
    </section>
  );
};

export default Gallery;
