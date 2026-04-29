// ============================================================
//  OXIVOS MASTER TEMPLATE — CONFIG FILE
//  শুধু এই file টা edit করুন। বাকি সব automatically বদলাবে।
// ============================================================

const CONFIG = {

  // ── BRAND ────────────────────────────────────────────────
brandName:    "Men's Bd",
  tagline:      "1st True Quality Clothing Brand",
  logo:         "assets/images/logo.webp", // লোগোর পাথ এখানে বসবে
  favicon:      "assets/images/logo.webp",

  // ── HERO ─────────────────────────────────────────────────
heroHeading:  "Experience True Comfort\nEvery Single Day.",
  heroSubtext:  "Delivering the highest premium quality solid trousers, sleepwear, and casuals all over Bangladesh.",
  heroCTA:      "Shop Trousers",
  heroCTA2:     "Explore Kids Wear",
  heroBg:       "assets/images/hero.webp", // hero background image

  // ── COLORS ───────────────────────────────────────────────
primaryColor:     "#1A202C",   // Dark Slate/Navy (ট্রাস্ট এবং প্রিমিয়াম ফিল)
  secondaryColor:   "#F7FAFC",   // Clean Off-white 
  accentColor:      "#E53E3E",   // Red (Sale বা Hot ব্যাজের জন্য)
  bgColor:          "#FFFFFF",   
  textColor:        "#2D3748",   
  mutedColor:       "#718096",

  // ── FONTS ─────────────────────────────────────────────────
  // Google Fonts থেকে যেকোনো font name দিতে পারবেন
fontHeading:  "Rubik",         // বোল্ড এবং ক্লিয়ার 
  fontBody:     "Inter",         // বেস্ট রিডেবিলিটি
  fontAccent:   "Montserrat",

  // ── ANNOUNCEMENT BAR ─────────────────────────────────────
announcementText: "🚚 Home Delivery All Bangladesh | Order via WhatsApp: 01613-507616",
  showAnnouncement: true,

  // ── NAVIGATION ───────────────────────────────────────────
navLinks: [
    { label: "Home",           href: "#home" },
    { label: "Solid Trousers", href: "#categories" },
    { label: "Checkered Pants",href: "#categories" },
    { label: "Kids Sleepwear", href: "#categories" },
    { label: "Contact Us",     href: "#contact" },
  ],

  // ── CATEGORIES ───────────────────────────────────────────
categories: [
    { label: "Solid Premium Trousers", image: "assets/images/cat-solid.webp", href: "#" },
    { label: "Checkered Sleepwear",    image: "assets/images/cat-check.webp", href: "#" },
    { label: "Kids Sleepwear Collection",image: "assets/images/cat-kids.webp",  href: "#" },
    { label: "Casual Chinos",          image: "assets/images/cat-chinos.webp",href: "#" },
  ],

  // ── FEATURED PRODUCTS ────────────────────────────────────
featuredProducts: [
    { name: "Demo Product 1", price: "৫৫০", oldPrice: "৭০০", image: "assets/images/p1.webp", badge: "Best Seller", href: "#" },
    { name: "Demo Product 2", price: "৪৫০", oldPrice: "",    image: "assets/images/p2.webp", badge: "Comfort", href: "#" },
    { name: "Demo Product 3", price: "৬০০", oldPrice: "৭৫০", image: "assets/images/p3.webp", badge: "Hot", href: "#" },
    { name: "Demo Product 4", price: "৩৫০", oldPrice: "",    image: "assets/images/p4.webp", badge: "New", href: "#" },
    { name: "Demo Product 3", price: "৬০০", oldPrice: "৭৫০", image: "assets/images/p3.webp", badge: "Hot", href: "#" },
    { name: "Demo Product 4", price: "৩৫০", oldPrice: "",    image: "assets/images/p4.webp", badge: "New", href: "#" },
  ],

  // ── NEW ARRIVALS ─────────────────────────────────────────
  newArrivals: [
    { name: "Demo New Arrival 1",     price: "১,৩৯০", image: "assets/images/n1.webp", badge: "New", href: "#" },
    { name: "Demo New Arrival 2",       price: "১,৪৯০", image: "assets/images/n2.webp", badge: "New", href: "#" },
    { name: "Demo New Arrival 3",  price: "৯৯০",   image: "assets/images/n3.webp", badge: "New", href: "#" },
    { name: "Demo New Arrival 4",         price: "১,১৯০", image: "assets/images/n4.webp", badge: "New", href: "#" },
  ],

  // ── USP STRIP ────────────────────────────────────────────
usps: [
    { icon: "⭐", title: "True Quality",    subtitle: "Highest premium fabrics" },
    { icon: "🚚", title: "Home Delivery",   subtitle: "Delivery all over BD" },
    { icon: "👖", title: "Perfect Fit",     subtitle: "Comfortable everyday wear" },
    { icon: "💬", title: "Easy WhatsApp Order",subtitle: "Order directly via message" },
  ],

  // ── PROMO BANNER ─────────────────────────────────────────
  promoBg:      "assets/images/hero.webp",
  promoHeading: "End of Season Sale",
  promoSubtext: "Up to 50% off on selected items. Limited time only.",
  promoCTA:     "Shop the Sale",
  promoHref:    "#featured",

  // ── TESTIMONIALS ─────────────────────────────────────────
  testimonials: [
    { name: "Rafi Ahmed",    city: "Dhaka",      rating: 5, text: "Quality is insane for the price. The cargo pants fit perfectly and the fabric is super comfortable. Will definitely order again!" },
    { name: "Nusrat Jahan",  city: "Chittagong", rating: 5, text: "Fast delivery and the hoodie looks exactly like the photo. Very impressed with the packaging too. 10/10 would recommend." },
    { name: "Tanvir Hossain",city: "Sylhet",     rating: 5, text: "Finally a Bangladeshi brand that actually delivers on quality. The bomber jacket is my new favorite piece." },
    { name: "Mim Akter",     city: "Rajshahi",   rating: 4, text: "Loved the collection. Sizes are accurate and the material is premium. Customer service was very responsive." },
  ],

  // ── GALLERY / INSTAGRAM ───────────────────────────────────
  galleryImages: [
    "assets/images/g1.webp",
    "assets/images/g2.webp",
    "assets/images/g3.webp",
    "assets/images/g4.webp",
    "assets/images/g5.webp",
    "assets/images/g6.webp",
  ],
  instagramHandle: "@mansbd",

  // ── NEWSLETTER ───────────────────────────────────────────
  newsletterHeading: "Get 10% Off Your First Order",
  newsletterSubtext: "Subscribe to our newsletter for exclusive deals and new arrivals.",

  // ── CONTACT & SOCIAL ─────────────────────────────────────
whatsapp:   "8801613507616",
  phone:      "01613-507616",
  email:      "mensbdfashion@gmail.com",
  address:    "Rayerbag, Meraj Nagar, Dhaka, Bangladesh",
  facebook:   "https://facebook.com/mensbd",
  instagram:  "https://instagram.com/urbanthreadbd",
  tiktok:     "https://tiktok.com/@urbanthreadbd",

  // ── FOOTER ───────────────────────────────────────────────
footerTagline: "Men's Bd is the 1st True Quality Clothing Brand. Priority on Delivering the Highest Premium Product.",
  copyright:     "© 2026 Men's Bd. Developed by Oxivos.",
  footerLinks: [
    { label: "About Us",        href: "#" },
    { label: "Size Guide",      href: "#" },
    { label: "Shipping Policy", href: "#" },
    { label: "Return Policy",   href: "#" },
    { label: "Contact Us",      href: "#" },
  ],

  // ── CURRENCY ─────────────────────────────────────────────
  currency: "৳",

};
