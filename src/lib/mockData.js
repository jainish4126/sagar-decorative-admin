export const stats = {
  totalProducts: 127,
  totalCategories: 5,
  totalTestimonials: 24,
  totalContacts: 147,
  totalCatalogs: 8,
  totalGalleryImages: 86,
  unreadMessages: 12,
};

export const recentActivity = [
  { id: 1, user: "Sagar", action: "Added new product", item: "Premium Plywood 710", time: "2 hours ago", type: "product" },
  { id: 2, user: "Admin", action: "Updated testimonial", item: "Sarah Mitchell review", time: "4 hours ago", type: "testimonial" },
  { id: 3, user: "Sagar", action: "Uploaded catalog", item: "Veneer Collection 2024", time: "6 hours ago", type: "catalog" },
  { id: 4, user: "Admin", action: "Replied to message", item: "John Doe inquiry", time: "1 day ago", type: "contact" },
  { id: 5, user: "Sagar", action: "Added gallery images", item: "Interior Design folder", time: "1 day ago", type: "gallery" },
  { id: 6, user: "Admin", action: "Updated company settings", item: "Phone number changed", time: "2 days ago", type: "settings" },
];

export const categories = [
  { id: 1, name: "Premium Plywood", description: "High-grade marine and commercial plywood", image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=200", productCount: 45, status: "active" },
  { id: 2, name: "Natural Veneer", description: "Exotic wood veneers from around the world", image: "https://images.unsplash.com/photo-1617360547704-3da8b5363369?w=200", productCount: 32, status: "active" },
  { id: 3, name: "Decorative Laminate", description: "Stylish surface finishes for interiors", image: "https://images.unsplash.com/photo-1615529162924-f8605388461d?w=200", productCount: 28, status: "active" },
  { id: 4, name: "MDF & HDHMR Boards", description: "Medium density fiberboards for furniture", image: "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=200", productCount: 18, status: "active" },
  { id: 5, name: "Commercial Blockboard", description: "Sturdy blockboards for commercial use", image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=200", productCount: 4, status: "active" },
];

export const products = [
  { id: 1, name: "Premium Plywood 710", brand: "CenturyBWP", category: "Premium Plywood", status: "published", image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=300", price: "₹2,850", badge: "Popular", specs: { thickness: "19mm", grade: "Marine Grade (BWP)", core: "Gurjan" }, features: ["Moisture Resistant", "High Strength", "Marine Grade"] },
  { id: 2, name: "Walnut Veneer Sheet", brand: "SelectWood", category: "Natural Veneer", status: "published", image: "https://images.unsplash.com/photo-1617360547704-3da8b5363369?w=300", price: "₹450/sqft", badge: "Best Seller", specs: { thickness: "0.6mm", finish: "Natural", origin: "North America" }, features: ["Premium Grain", "Easy Application", "Durable Finish"] },
  { id: 3, name: "Matte Finish Laminate", brand: "Merino", category: "Decorative Laminate", status: "published", image: "https://images.unsplash.com/photo-1615529162924-f8605388461d?w=300", price: "₹1,200", badge: "New", specs: { thickness: "1mm", finish: "Matte", size: "8x4 ft" }, features: ["Scratch Resistant", "Anti-Bacterial", "UV Protected"] },
  { id: 4, name: "HDHMR Board 18mm", brand: "Action Tesa", category: "MDF & HDHMR Boards", status: "published", image: "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=300", price: "₹3,200", badge: "Premium", specs: { thickness: "18mm", density: "High", moisture: "Resistant" }, features: ["Termite Proof", "Borer Proof", "Waterproof"] },
  { id: 5, name: "Teak Veneer Natural", brand: "Oakwood", category: "Natural Veneer", status: "draft", image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=300", price: "₹380/sqft", badge: null, specs: { thickness: "0.5mm", finish: "Natural", origin: "Myanmar" }, features: ["Classic Look", "Durable", "Natural Grain"] },
  { id: 6, name: "Gurjan Plywood BWR", brand: "Greenply", category: "Premium Plywood", status: "published", image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=300", price: "₹2,100", badge: null, specs: { thickness: "12mm", grade: "BWR", core: "Gurjan" }, features: ["Boiling Water Resistant", "Furniture Grade", "IS Certified"] },
  { id: 7, name: "High Gloss Laminate", brand: "Royale Touche", category: "Decorative Laminate", status: "published", image: "https://images.unsplash.com/photo-1615529162924-f8605388461d?w=300", price: "₹1,800", badge: "Popular", specs: { thickness: "1mm", finish: "High Gloss", size: "8x4 ft" }, features: ["Mirror Finish", "Easy Clean", "Premium Look"] },
  { id: 8, name: "Commercial Blockboard", brand: "CenturyCom", category: "Commercial Blockboard", status: "published", image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=300", price: "₹1,650", badge: null, specs: { thickness: "19mm", grade: "Commercial", core: "Pine" }, features: ["Lightweight", "Easy Workability", "Cost Effective"] },
];

export const testimonials = [
  { id: 1, name: "Sarah Mitchell", title: "Lead Interior Designer, Mitchell & Associates", rating: 5, text: "The walnut veneer we purchased from Sagar Decorative exceeded all our expectations. The grain pattern and finish quality were impeccable. Our clients were absolutely thrilled with the final result.", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100", featured: true, status: "published" },
  { id: 2, name: "David Chen", title: "Senior Architect, UrbanCraft Studios", rating: 4, text: "Outstanding plywood quality and consistent thickness. We've been sourcing from Sagar for over 3 years now and the reliability is unmatched in the industry.", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100", featured: true, status: "published" },
  { id: 3, name: "Michael Rodriguez", title: "Contractor, BuildRight Construction", rating: 5, text: "As a contractor, I need reliable suppliers. Sagar Decorative delivers premium marine plywood that stands the test of time. Their customer service is top notch.", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100", featured: true, status: "published" },
  { id: 4, name: "Priya Sharma", title: "Home Owner, Ahmedabad", rating: 5, text: "Renovated our entire home with materials from Sagar Decorative. The laminate finishes are gorgeous and the plywood quality is excellent. Highly recommended!", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100", featured: false, status: "published" },
  { id: 5, name: "Rajesh Patel", title: "Furniture Manufacturer, WoodArt Pvt Ltd", rating: 4, text: "Been purchasing bulk quantities for our manufacturing unit. Consistent quality and timely delivery every single time. Great partnership!", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100", featured: false, status: "draft" },
];

export const contacts = [
  { id: 1, name: "John Doe", email: "john@example.com", phone: "+91-98765-43210", message: "Interested in bulk ordering walnut veneer sheets. Could you provide pricing for 500+ sheets? We also need to know about your delivery timeline and return policy.", date: "2024-05-15T14:45:00", read: false, notes: "" },
  { id: 2, name: "Sarah Mitchell", email: "sarah@designstudio.com", phone: "+91-98765-43211", message: "Can you provide samples of your premium plywood range? We're planning a large residential project and need to test the material quality before placing a bulk order.", date: "2024-05-14T11:20:00", read: true, notes: "Sent samples via courier" },
  { id: 3, name: "Mike Johnson", email: "mike@buildright.com", phone: "+91-98765-43212", message: "Interested in partnership for ongoing supply. We are a construction company based in Mumbai and are looking for a reliable plywood and veneer supplier.", date: "2024-05-13T16:30:00", read: false, notes: "" },
  { id: 4, name: "Anita Verma", email: "anita@homedecor.in", phone: "+91-98765-43213", message: "Looking for decorative laminates for a commercial office project. Need matte and gloss finishes. Please share your latest catalog with pricing.", date: "2024-05-12T09:15:00", read: true, notes: "Shared catalog PDF" },
  { id: 5, name: "Vikram Singh", email: "vikram@furnishings.co", phone: "+91-98765-43214", message: "Enquiry about MDF boards availability in 25mm thickness. Need 200 sheets for a hotel project in Rajasthan. Please confirm stock and delivery charges.", date: "2024-05-11T13:00:00", read: false, notes: "" },
  { id: 6, name: "Lisa Wang", email: "lisa@interiorcraft.com", phone: "+91-98765-43215", message: "Do you offer custom veneer cuts? We need specific dimensions for a luxury villa project. Also interested in your teak and oak veneer options.", date: "2024-05-10T10:30:00", read: true, notes: "" },
];

export const catalogs = [
  { id: 1, name: "Premium Plywood Catalog", category: "Premium Plywood", description: "Complete guide to our premium plywood range", size: "2.3 MB", uploadDate: "2024-05-10", thumbnail: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=200", status: "active" },
  { id: 2, name: "Natural Veneer Collection", category: "Natural Veneer", description: "Explore our exotic veneer collection", size: "3.1 MB", uploadDate: "2024-05-08", thumbnail: "https://images.unsplash.com/photo-1617360547704-3da8b5363369?w=200", status: "active" },
  { id: 3, name: "Complete Product Catalog 2024", category: "All Products", description: "Full product lineup for 2024", size: "4.5 MB", uploadDate: "2024-04-30", thumbnail: "https://images.unsplash.com/photo-1615529162924-f8605388461d?w=200", status: "active" },
  { id: 4, name: "Laminate Finishes Guide", category: "Decorative Laminate", description: "All available laminate textures and finishes", size: "1.8 MB", uploadDate: "2024-04-20", thumbnail: "https://images.unsplash.com/photo-1615529162924-f8605388461d?w=200", status: "inactive" },
];

export const galleryImages = [
  { id: 1, url: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=400", alt: "Modern living room interior", caption: "Premium veneer wall paneling", folder: "Interior Design" },
  { id: 2, url: "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?w=400", alt: "Kitchen cabinet finish", caption: "Laminate kitchen cabinets", folder: "Residential" },
  { id: 3, url: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400", alt: "Office interior", caption: "Commercial office partitions", folder: "Commercial" },
  { id: 4, url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400", alt: "Luxury bedroom", caption: "Walnut veneer headboard", folder: "Interior Design" },
  { id: 5, url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400", alt: "Modern bathroom", caption: "Waterproof plywood application", folder: "Residential" },
  { id: 6, url: "https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=400", alt: "Conference room", caption: "MDF wall panels in office", folder: "Commercial" },
  { id: 7, url: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400", alt: "Plywood closeup", caption: "Premium marine plywood texture", folder: "Product Closeups" },
  { id: 8, url: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=400", alt: "Wood grain detail", caption: "Natural oak veneer detail", folder: "Product Closeups" },
];

export const galleryFolders = ["All Images", "Interior Design", "Commercial", "Residential", "Product Closeups"];

export const heroContent = {
  headline: "Premium Veneers And Plywood For Every Project",
  subheadline: "We supply high-grade veneers, plywood, laminates and MDF boards to architects, designers and builders across Gujarat.",
  buttonText: "Explore Products",
  buttonLink: "/products",
  heroImage: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800",
};

export const welcomeSection = {
  title: "Welcome to Sagar Decorative",
  subtitle: "Your trusted partner for premium wood products",
  paragraph: "We have been providing top quality veneers, plywood, laminates, and MDF boards to our customers for over 20 years. Our commitment to quality and customer satisfaction is what sets us apart.",
  images: [
    "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=300",
    "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?w=300"
  ]
};

export const productSection = {
  title: "Our Featured Products",
  description: "Browse through our handpicked selection of premium wood materials perfect for your next big project.",
  selectedProducts: ["Premium Plywood 710", "Walnut Veneer Sheet", "Matte Finish Laminate"]
};

export const testimonialSection = {
  title: "What Our Clients Say",
  description: "Read testimonials from our satisfied customers.",
  stats: [
    { value: "4.8", label: "Average Rating" },
    { value: "250+", label: "Happy Customers" },
    { value: "98%", label: "Satisfaction Rate" },
    { value: "15+", label: "Years of Excellence" }
  ]
};

export const whyChooseSection = {
  title: "Why Choose Sagar Decorative",
  description: "We provide premium quality veneer, plywood, and furniture materials for every need. Trusted by customers for durability, elegance, and superior craftsmanship.",
  items: [
    { image: "", keyword: "Premium Veneer", imageName: "" },
    { image: "", keyword: "Durable Plywood", imageName: "" },
    { image: "", keyword: "Wide Range of Materials", imageName: "" },
    { image: "", keyword: "On-time Delivery", imageName: "" },
    { image: "", keyword: "Expert Craftsmanship", imageName: "" },
    { image: "", keyword: "Affordable Pricing", imageName: "" }
  ]
};

export const materialCards = [
  { id: 1, name: "Premium Plywood", image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=300", alt: "Premium plywood sheets" },
  { id: 2, name: "Natural Wood Veneer", image: "https://images.unsplash.com/photo-1617360547704-3da8b5363369?w=300", alt: "Natural wood veneer" },
  { id: 3, name: "Decorative Laminate", image: "https://images.unsplash.com/photo-1615529162924-f8605388461d?w=300", alt: "Decorative laminate finish" },
  { id: 4, name: "MDF Boards", image: "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=300", alt: "MDF board surface" },
  { id: 5, name: "Marine Plywood", image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=300", alt: "Marine grade plywood" },
  { id: 6, name: "Teak Veneer", image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=300", alt: "Teak wood veneer" },
  { id: 7, name: "Blockboard", image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=300", alt: "Commercial blockboard" },
  { id: 8, name: "HDHMR Board", image: "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=300", alt: "HDHMR board" },
];

export const rotatingMaterials = [
  "Walnut Veneer", "Teak Plywood", "Oak Veneer", "Pine Blockboard",
  "Maple Laminate", "Birch Plywood", "Cherry Veneer", "Mahogany MDF"
];

export const applicationAreas = [
  { id: 1, title: "Interior Design", description: "Transform living spaces with premium veneers and laminates for walls, ceilings and furniture.", icon: "home" },
  { id: 2, title: "Exterior Applications", description: "Weather-resistant marine plywood and treated boards for outdoor structures.", icon: "building" },
  { id: 3, title: "Commercial Projects", description: "Office partitions, retail fixtures, and large-scale commercial interiors.", icon: "briefcase" },
  { id: 4, title: "Furniture Manufacturing", description: "High-quality raw materials for furniture workshops and manufacturers.", icon: "sofa" },
];

export const companySettings = {
  name: "Sagar Decorative",
  websiteTitle: "Sagar Decorative - Premium Veneer & Plywood",
  tagline: "Premium Veneer & Plywood Supplier",
  address: "Shop No.6, Setu Scarlet, Nr. Shyamal Cross Road",
  city: "Ahmedabad",
  state: "Gujarat",
  postalCode: "382424",
  phone1: "+91-98765-43210",
  phone2: "+91-98765-43211",
  email: "info@sagardecorative.com",
  gstNumber: "24AABCS1234F1ZB",
  logo: "",
  favicon: "",
  social: {
    facebook: { url: "https://facebook.com/sagardecorative", show: true },
    instagram: { url: "https://instagram.com/sagardecorative", show: true },
    whatsapp: { number: "+91-98765-43210", show: true },
    youtube: { url: "https://youtube.com/sagardecorative", show: true },
    linkedin: { url: "", show: false },
  },
  branding: {
    primaryColor: "#8B6F47",
    secondaryColor: "#2C3E50",
  },
};
