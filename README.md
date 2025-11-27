Sushila & Sons - Business Portfolio Website

<!-- Replace the above path with a screenshot of your actual hero section if available, or keep a representative image -->

A modern, high-performance portfolio website built for Sushila & Sons, authorized distributors of Rajshri Plastic Wood Pvt. Ltd. This project showcases interior design products (Doors, Modular Kitchens, Wardrobes) using an interactive, responsive React interface.

🚀 Features

🎨 immersive User Interface

Dynamic Hero Header: Features a gradient aesthetic with SVG wave transitions and a "glassmorphism" top bar.

Responsive Design: Fully optimized for mobile, tablet, and desktop viewing.

🖼️ Smart Gallery System

Auto-Sliding Cards: Project cards automatically cycle through preview images to grab user attention without interaction.

Interactive Lightbox: - Click any project to open a full-screen immersive view.

Keyboard Navigation: Support for Arrow Left, Arrow Right, and Escape keys.

Touch Support: Mobile-friendly navigation controls.

Object-Contain Logic: Ensures images are never cropped in full-screen mode.

📍 Business Integration

Direct Navigation: Top bar address link automatically detects the device and opens the native Google Maps app (mobile) or website (desktop) in "Directions" mode.

Contact Action Buttons: Prominent Call-to-Action buttons for immediate customer conversion.

🛠️ Tech Stack

Framework: React (Vite)

Styling: Tailwind CSS

Icons: Lucide React

UI Components: Custom components based on shadcn/ui principles.

Animation: CSS transitions and React useEffect hooks for intervals.

📦 Installation & Setup

Clone the repository

git clone [https://github.com/your-username/sushila-sons-portfolio.git](https://github.com/your-username/sushila-sons-portfolio.git)
cd sushila-sons-portfolio


Install dependencies

npm install
# or
yarn install


Run the development server

npm run dev


Build for production

npm run build


📂 Project Structure

src/
├── components/
│   ├── BusinessHeader.jsx    # Hero section with Google Maps integration
│   ├── Gallery.jsx           # Main portfolio grid wrapper
│   ├── ui/                   # Reusable UI cards (shadcn-like)
│   └── ...
├── App.jsx                   # Main application entry
└── index.css                 # Global styles & Tailwind imports
public/
└── images/                   # Asset organization
    ├── vinnerDoors/
    ├── modularkitchen/
    └── wardrobe/


🔧 Customization Guide

Changing Business Details

To update the address and navigation destination, edit src/components/BusinessHeader.jsx:

// The text displayed on the UI
const displayAddress = "Shop No. 12, New Market, City Name";

// The query sent to Google Maps (can be lat/long or address string)
const mapDestination = "Shop No. 12, New Market, City Name"; 


Adding New Projects

To add a new category to the gallery, update the portfolioItems array in src/components/Gallery.jsx:

{
  title: "New Project Title",
  category: "Interiors",
  address: "Site Location",
  images: [
    "/images/folder/image1.jpg",
    "/images/folder/image2.jpg"
  ],
}


🤝 Contributing

Contributions, issues, and feature requests are welcome! feel free to check issues page.

📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

<p align="center">
Built with ❤️ by Saksham Kumar
</p>