import { Scissors, Utensils, Shirt, CupSoda, Phone, Mail, MapPin, Clock } from 'lucide-react';
import { ServiceCategory, Testimonial, ContactInfo, NavItem, GalleryItem } from './types';

export const BRAND_NAME = "Petoda Enterprise";

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Contact", path: "/contact" },
  { label: "Book Now", path: "/booking" },
];

export const CONTACT_INFO: ContactInfo = {
  address: "Awoshie Last Stop, Adjacent to Odogonnor SHS",
  phone: "+49 152 1797 4766",
  email: "info@petoda.com",
  whatsapp: "4915217974766",
  hours: [
    "Mon - Sat: 7:00 AM - 10:00 PM",
    "Sun: 12:00 PM - 9:00 PM"
  ]
};

export const SERVICES: ServiceCategory[] = [
  {
    id: "grooming",
    title: "Barbering & Hairdressing",
    shortDescription: "Premium unisex grooming in a clean, relaxed environment.",
    fullDescription: [
      "Experience top-tier grooming at the Petoda Unisex Salon. We blend traditional barbering techniques with modern styling to ensure you look your absolute best.",
      "Our facility maintains the highest hygiene standards, using sterilized equipment and premium hair products for every client."
    ],
    icon: Scissors,
    // Barber trimming beard/hair
    image: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?q=80&w=800&auto=format&fit=crop",
    colorTheme: "dark",
    features: ["Unisex Haircuts", "Beard Shaping & Trim", "Hair Treatment", "Braids & Styling", "Manicure & Pedicure", "Kids' Grooming"]
  },
  {
    id: "eatery",
    title: "Pub & Eatery",
    shortDescription: "Authentic local dishes, grilled meats, and refreshing drinks.",
    fullDescription: [
      "Taste the soul of Ghana at our Pub & Eatery. From steaming hot Banku with Tilapia to our signature Jollof, every meal is prepared with fresh, locally sourced ingredients.",
      "Relax in our open-air pub with a cold drink, enjoy our weekend specials, or grab a quick takeaway meal that feels like home cooked."
    ],
    icon: Utensils,
    // Grilled food/Kebabs/Platter
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=800&auto=format&fit=crop",
    colorTheme: "warm",
    features: ["Local Dishes (Banku, Kenkey, Fufu)", "Grilled Tilapia & Chicken", "Continental Meals", "Cocktails & Mocktails", "Weekend Specials", "Eat-in & Take-away"]
  },
  {
    id: "laundry",
    title: "Laundry & Cleaning",
    shortDescription: "Professional fabric care and deep cleaning services.",
    fullDescription: [
      "Let us handle the chores. Our laundry service ensures your clothes are impeccably washed, ironed, and folded. We treat every fabric with care to extend its lifespan.",
      "Beyond laundry, our cleaning team offers residential and commercial cleaning, ensuring your space is spotless and hygienic."
    ],
    icon: Shirt,
    // Clean clothes hanging on rack
    image: "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?q=80&w=800&auto=format&fit=crop",
    colorTheme: "fresh",
    features: ["Wash, Dry & Fold", "Ironing & Stain Removal", "Express Service", "Pickup & Delivery", "Home & Office Cleaning", "Sofa & Carpet Care"]
  },
  {
    id: "smoothies",
    title: "Flavoured Kenkey Smoothies",
    shortDescription: "Innovative, nutritious, and refreshing kenkey blends.",
    fullDescription: [
      "Discover the modern twist on a Ghanaian classic. Our Flavoured Kenkey Smoothies are rich in probiotics and packed with natural energy.",
      "Available in a variety of exciting flavours, these smoothies are perfect for a quick breakfast, a post-workout refuel, or a healthy treat for your events."
    ],
    icon: CupSoda,
    // Smoothie bottles/glasses
    image: "https://images.unsplash.com/photo-1610970881699-44a5587cabec?q=80&w=800&auto=format&fit=crop",
    colorTheme: "cream",
    features: ["Original Mashke", "Ginger Zest", "Strawberry Delight", "Pineapple Breeze", "Banana Fusion", "Event Bulk Orders"]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Kwame Mensah",
    role: "Regular Customer",
    text: "The barbering service is top-notch. Best fade I've had in Accra, and the environment is so chill.",
    rating: 5
  },
  {
    id: 2,
    name: "Ama Serwaa",
    role: "Foodie",
    text: "I come here every Friday for the grilled tilapia. The seasoning is perfect, and the service is always warm.",
    rating: 5
  },
  {
    id: 3,
    name: "David Osei",
    role: "Business Owner",
    text: "Their laundry pickup service is a lifesaver for my busy schedule. Always on time and clothes come back smelling fresh.",
    rating: 4
  }
];

export const GALLERY_IMAGES: GalleryItem[] = [
  // Grooming - Barber Shop Interior/Action
  { id: 1, src: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?q=80&w=600&auto=format&fit=crop", category: "Grooming", alt: "Modern barber shop" },
  // Food - Grilled Meat/Chops
  { id: 2, src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=600&auto=format&fit=crop", category: "Food", alt: "Grilled meat platter" },
  // Smoothie - Fresh Drinks
  { id: 3, src: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?q=80&w=600&auto=format&fit=crop", category: "Smoothie", alt: "Fresh fruit smoothies" },
  // Cleaning - Clean Laundry
  { id: 4, src: "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?q=80&w=600&auto=format&fit=crop", category: "Cleaning", alt: "Clean laundry service" },
  // Grooming - Styling/Braids (Woman)
  { id: 5, src: "https://images.unsplash.com/photo-1560869713-7d0a29430803?q=80&w=600&auto=format&fit=crop", category: "Grooming", alt: "Hair styling session" },
  // Food - Rich Soup/Meal
  { id: 6, src: "https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=600&auto=format&fit=crop", category: "Food", alt: "Rich soup bowl" },
];

export const CEO_MESSAGE = `
"Welcome to Petoda Enterprise.

We founded this company with a simple yet ambitious vision: to make everyday life easier for our community. We realized that people spend too much time running between different locations for basic needs—a haircut here, a meal there, laundry somewhere else.

Petoda is our solution. We've brought quality grooming, authentic dining, professional cleaning, and healthy refreshments under one brand. Whether you’re here to look good, eat good, or feel good, our team is dedicated to serving you with warmth and professionalism.

Thank you for choosing Petoda. We look forward to serving you."
`;