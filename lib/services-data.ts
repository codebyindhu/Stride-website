export interface Service {
  id: string;
  name: string;
  description: string;
  extendedDescription?: string;
  marketPrice?: string;
  ourPrice?: string;
  priceNote?: string;
  deliveryTime: string;
  image: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  description: string;
  image: string;
  services: Service[];
}

export const categories: Category[] = [
  {
    id: "content-creation",
    name: "Content Creation & Editing",
    icon: "video",
    description: "Professional video and content editing services for all platforms",
    image: "/images/category-content.jpg",
    services: [
      {
        id: "instagram-reels-editing",
        name: "Instagram Reels Editing",
        description: "Eye-catching, scroll-stopping reels that boost your engagement. We create trendy transitions, add music, captions, and effects that make your content stand out.",
        marketPrice: "999",
        ourPrice: "499",
        deliveryTime: "3-5 days",
        image: "/images/instagram-reels.jpg"
      },
      {
        id: "youtube-shorts-editing",
        name: "YouTube Shorts Editing",
        description: "Viral-worthy shorts optimized for YouTube's algorithm. Quick cuts, engaging hooks, and professional polish to maximize your views.",
        marketPrice: "999",
        ourPrice: "499",
        deliveryTime: "3-5 days",
        image: "/images/youtube-shorts.jpg"
      },
      {
        id: "youtube-video-editing",
        name: "YouTube Video Editing",
        description: "Full-length YouTube video editing with color grading, sound design, transitions, and graphics. Perfect for vlogs, tutorials, and more.",
        marketPrice: "2999",
        ourPrice: "1499",
        deliveryTime: "3-5 days",
        image: "/images/youtube-video.jpg"
      },
      {
        id: "caption-writing",
        name: "Caption Writing",
        description: "Engaging, SEO-optimized captions that drive engagement. We craft compelling copy with relevant hashtags and calls-to-action.",
        marketPrice: "499",
        ourPrice: "199",
        deliveryTime: "3-5 days",
        image: "/images/caption-writing.jpg"
      },
      {
        id: "thumbnail-editing",
        name: "Thumbnail Editing",
        description: "Click-worthy thumbnails that increase your CTR. Eye-catching designs with bold text and professional composition.",
        marketPrice: "499",
        ourPrice: "249",
        deliveryTime: "3-5 days",
        image: "/images/thumbnail.jpg"
      },
      {
        id: "podcast-editing",
        name: "Podcast Editing",
        description: "Crystal-clear podcast audio with noise removal, level balancing, and seamless cuts. Intro/outro music integration included.",
        marketPrice: "1999",
        ourPrice: "999",
        deliveryTime: "3-5 days",
        image: "/images/podcast.jpg"
      },
      {
        id: "ai-voice-over",
        name: "AI Voice Over",
        description: "Natural-sounding AI voiceovers in multiple languages and accents. Perfect for videos, presentations, and explainers.",
        marketPrice: "799",
        ourPrice: "399",
        deliveryTime: "3-5 days",
        image: "/images/ai-voiceover.jpg"
      }
    ]
  },
  {
    id: "website-tech",
    name: "Website & Tech Services",
    icon: "code",
    description: "Professional website development and technical solutions",
    image: "/images/category-website.jpg",
    services: [
      {
        id: "website-creation",
        name: "Website Creation",
        description: "Custom website development tailored to your brand. Modern, responsive designs that work perfectly on all devices.",
        extendedDescription: "Looking for cheap website development in India? Stride offers affordable website creation services at the lowest prices guaranteed. Our professional web developers create stunning, mobile-responsive websites that help your business stand out online. Whether you need a business website, portfolio, or landing page, we deliver budget-friendly digital solutions without compromising on quality. Get low cost website design in India with fast delivery and unlimited revisions.",
        marketPrice: "4999",
        ourPrice: "1899",
        deliveryTime: "3-5 days",
        image: "/images/website-creation.jpg"
      },
      {
        id: "static-website",
        name: "Static Website",
        description: "Clean, fast-loading static websites perfect for portfolios, landing pages, and small businesses. SEO-optimized and mobile-friendly.",
        marketPrice: "2999",
        ourPrice: "1499",
        deliveryTime: "2-3 days",
        image: "/images/static-website.jpg"
      },
      {
        id: "ecommerce-website",
        name: "E-commerce Website",
        description: "Full-featured online stores with payment integration, inventory management, and beautiful product displays.",
        priceNote: "Contact for custom quote",
        deliveryTime: "5-7 days",
        image: "/images/ecommerce.jpg"
      },
      {
        id: "ui-ux-design",
        name: "UI/UX Design",
        description: "User-centered design that looks stunning and converts visitors into customers. Figma prototypes and design systems included.",
        marketPrice: "3999",
        ourPrice: "1999",
        deliveryTime: "3-5 days",
        image: "/images/ui-ux.jpg"
      }
    ]
  },
  {
    id: "couples-space",
    name: "Couples Space",
    icon: "heart",
    description: "Special services for couples - create lasting memories together",
    image: "/images/category-couples.jpg",
    services: [
      {
        id: "private-room-bookings",
        name: "Private Room Bookings",
        description: "Exclusive private room bookings for special occasions. Romantic settings with personalized arrangements.",
        priceNote: "Contact for availability",
        deliveryTime: "3-5 days",
        image: "/images/private-room.jpg"
      },
      {
        id: "couples-website",
        name: "Couples Personal Website",
        description: "Password-protected website for you and your partner. Share your journey, photos, and special moments privately.",
        ourPrice: "999",
        deliveryTime: "3-5 days",
        image: "/images/couples-website.jpg"
      },
      {
        id: "memory-timeline",
        name: "Memory Timeline Website",
        description: "Beautiful interactive timeline showcasing your relationship milestones. From first date to forever.",
        ourPrice: "999",
        deliveryTime: "3-5 days",
        image: "/images/memory-timeline.jpg"
      },
      {
        id: "photo-albums",
        name: "Photo Albums",
        description: "Premium physical and digital photo albums. Professionally designed with your favorite memories.",
        priceNote: "Price depends on product",
        deliveryTime: "3-5 days",
        image: "/images/photo-albums.jpg"
      },
      {
        id: "love-journey-website",
        name: "Your Love Journey Website",
        description: "A dedicated website telling your unique love story. Beautifully designed and ready to share.",
        ourPrice: "999",
        deliveryTime: "3-5 days",
        image: "/images/love-journey.jpg"
      },
      {
        id: "anniversary-gifts",
        name: "Anniversary Gifts",
        description: "Thoughtful, personalized anniversary gifts that capture your love. From custom artwork to memorable keepsakes.",
        priceNote: "Price depends on product",
        deliveryTime: "3-5 days",
        image: "/images/anniversary-gifts.jpg"
      },
      {
        id: "customized-frames",
        name: "Customized Frames",
        description: "Beautiful custom frames with your photos and special messages. Perfect for home decor or gifting.",
        priceNote: "Price depends on product",
        deliveryTime: "3-5 days",
        image: "/images/customized-frames.jpg"
      },
      {
        id: "couple-video-edits",
        name: "Couple Video Edits",
        description: "Cinematic couple videos with music, transitions, and effects. Perfect for anniversaries or social media.",
        marketPrice: "1999",
        ourPrice: "999",
        deliveryTime: "3-5 days",
        image: "/images/couple-videos.jpg"
      },
      {
        id: "proposal-videos",
        name: "Proposal Videos",
        description: "Heartwarming proposal videos that capture the moment perfectly. Professional editing with music and effects.",
        marketPrice: "2499",
        ourPrice: "1299",
        deliveryTime: "3-5 days",
        image: "/images/proposal-videos.jpg"
      },
      {
        id: "love-letters",
        name: "Love Letters",
        description: "Beautifully designed digital love letters. Express your feelings with stunning typography and design.",
        ourPrice: "299",
        deliveryTime: "3-5 days",
        image: "/images/love-letters.jpg"
      }
    ]
  },
  {
    id: "travel-booking",
    name: "Travel & Booking Services",
    icon: "plane",
    description: "Complete travel and booking assistance",
    image: "/images/category-travel.jpg",
    services: [
      {
        id: "flight-booking",
        name: "Flight Ticket Booking",
        description: "Best deals on domestic and international flights. We find the most affordable options for your travel dates.",
        priceNote: "Contact on WhatsApp for best prices",
        deliveryTime: "Same day confirmation",
        image: "/images/flight-booking.jpg"
      },
      {
        id: "train-booking",
        name: "Train Ticket Booking",
        description: "Hassle-free train ticket bookings. We help you secure seats even during peak seasons.",
        priceNote: "Contact on WhatsApp for best prices",
        deliveryTime: "Same day confirmation",
        image: "/images/train-booking.jpg"
      },
      {
        id: "bus-booking",
        name: "Bus Ticket Booking",
        description: "Comfortable bus journey bookings across all major routes. Best prices guaranteed.",
        priceNote: "Contact on WhatsApp for best prices",
        deliveryTime: "Same day confirmation",
        image: "/images/bus-booking.jpg"
      },
      {
        id: "hotel-booking",
        name: "Hotel Booking",
        description: "Premium hotel bookings at competitive prices. From budget stays to luxury accommodations.",
        priceNote: "Contact on WhatsApp for best prices",
        deliveryTime: "Same day confirmation",
        image: "/images/hotel-booking.jpg"
      }
    ]
  },
  {
    id: "student-services",
    name: "College Student Services",
    icon: "graduation",
    description: "Academic and career support for students",
    image: "/images/category-student.jpg",
    services: [
      {
        id: "resume-creation",
        name: "Resume Creation / Editing",
        description: "ATS-friendly resumes that get you noticed. Professional formatting and content optimization for your industry.",
        extendedDescription: "Get affordable student services online with Stride's professional resume writing service. Our expert resume writers create ATS-friendly resumes that pass applicant tracking systems and impress recruiters. Perfect for freshers, experienced professionals, and students looking for internships. We offer the best price on resume services in India with fast 12-48 hour delivery. Stand out from the competition with a professionally crafted resume at budget-friendly prices.",
        marketPrice: "999",
        ourPrice: "499",
        deliveryTime: "12-48 hrs",
        image: "/images/resume.jpg"
      },
      {
        id: "portfolio-creation",
        name: "Portfolio Creation",
        description: "Stunning portfolios that showcase your work. Perfect for designers, developers, and creatives.",
        marketPrice: "1999",
        ourPrice: "999",
        deliveryTime: "3-5 days",
        image: "/images/portfolio.jpg"
      },
      {
        id: "cover-letter",
        name: "Cover Letter Writing",
        description: "Compelling cover letters tailored to your target role. Stand out from other applicants.",
        marketPrice: "499",
        ourPrice: "249",
        deliveryTime: "3-5 days",
        image: "/images/cover-letter.jpg"
      },
      {
        id: "college-project",
        name: "2nd Year Project (with report)",
        description: "Complete project solutions with comprehensive reports. Well-documented and presentation-ready.",
        marketPrice: "2999",
        ourPrice: "1499",
        deliveryTime: "3-5 days",
        image: "/images/college-project.jpg"
      },
      {
        id: "ppt-creation",
        name: "PPT Creation",
        description: "Professional presentations that impress. Beautiful designs with clear, impactful content.",
        marketPrice: "799",
        ourPrice: "399",
        deliveryTime: "3-5 days",
        image: "/images/ppt.jpg"
      },
      {
        id: "assignments",
        name: "PDF / Online Assignments",
        description: "Well-researched assignments delivered on time. Proper formatting and citations included.",
        marketPrice: "599",
        ourPrice: "299",
        deliveryTime: "3-5 days",
        image: "/images/assignments.jpg"
      }
    ]
  },
  {
    id: "customized-gifts",
    name: "Customized Gifts",
    icon: "gift",
    description: "Personalized gifts for every occasion",
    image: "/images/category-gifts.jpg",
    services: [
      {
        id: "photo-frames",
        name: "Photo Frames",
        description: "Custom photo frames with your favorite memories. Various sizes and styles available.",
        priceNote: "Contact us for best price",
        deliveryTime: "3-5 days",
        image: "/images/photo-frames.jpg"
      },
      {
        id: "tshirts",
        name: "T-Shirts",
        description: "Custom printed t-shirts with your designs, photos, or text. High-quality prints that last.",
        priceNote: "Contact us for best price",
        deliveryTime: "3-5 days",
        image: "/images/tshirts.jpg"
      },
      {
        id: "mugs",
        name: "Mugs",
        description: "Personalized mugs perfect for gifting. Add photos, quotes, or custom designs.",
        priceNote: "Contact us for best price",
        deliveryTime: "3-5 days",
        image: "/images/mugs.jpg"
      },
      {
        id: "surprise-boxes",
        name: "Surprise Boxes",
        description: "Curated surprise gift boxes for special occasions. We create magical unboxing experiences.",
        priceNote: "Contact us for best price",
        deliveryTime: "3-5 days",
        image: "/images/surprise-boxes.jpg"
      }
    ]
  },
  {
    id: "digital-services",
    name: "Digital Services",
    icon: "laptop",
    description: "Professional digital solutions for all your needs",
    image: "/images/category-digital.jpg",
    services: [
      {
        id: "email-writing",
        name: "Professional Email Writing",
        description: "Well-crafted professional emails for any purpose. From business communications to formal requests.",
        marketPrice: "499",
        ourPrice: "199",
        deliveryTime: "3-5 days",
        image: "/images/email-writing.jpg"
      },
      {
        id: "letter-writing",
        name: "Letter Writing",
        description: "Formal letters for any occasion. Applications, requests, complaints, and more.",
        marketPrice: "399",
        ourPrice: "199",
        deliveryTime: "3-5 days",
        image: "/images/letter-writing.jpg"
      },
      {
        id: "logo-design",
        name: "Logo Design",
        description: "Unique, memorable logos that represent your brand. Multiple concepts and revisions included.",
        extendedDescription: "Need affordable logo design services in India? Stride offers professional logo design at the lowest prices guaranteed. Our creative designers craft unique, memorable logos that perfectly represent your brand identity. Whether you're a startup, small business, or entrepreneur, get budget digital solutions for your branding needs. We provide multiple concepts, unlimited revisions, and fast delivery - all at prices that won't break the bank.",
        marketPrice: "2999",
        ourPrice: "999",
        deliveryTime: "3-5 days",
        image: "/images/logo-design.jpg"
      },
      {
        id: "bank-unfreezing",
        name: "Bank Account Unfreezing Guidance",
        description: "Expert guidance on unfreezing your bank account. Step-by-step assistance through the process.",
        priceNote: "Contact for consultation",
        deliveryTime: "Varies",
        image: "/images/bank-guidance.jpg"
      },
      {
        id: "other-services",
        name: "Any Other Services",
        description: "Need something not listed? We're here to help! Contact us with your requirements.",
        priceNote: "Contact us to discuss",
        deliveryTime: "Varies",
        image: "/images/other-services.jpg"
      }
    ]
  }
];

export const WHATSAPP_NUMBER = "917013850764";

export function getWhatsAppLink(serviceName: string): string {
  const message = encodeURIComponent(`Hi, I want ${serviceName} from Stride website`);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
}

export function getContactWhatsAppLink(name: string, email: string, message: string): string {
  const text = encodeURIComponent(`Hello, my name is ${name}.\nEmail: ${email}.\nService Needed: ${message}.`);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

export function getCategoryById(id: string): Category | undefined {
  return categories.find(cat => cat.id === id);
}

export function getServiceById(categoryId: string, serviceId: string): Service | undefined {
  const category = getCategoryById(categoryId);
  return category?.services.find(service => service.id === serviceId);
}

export function getAllServices(): { category: Category; service: Service }[] {
  const allServices: { category: Category; service: Service }[] = [];
  categories.forEach(category => {
    category.services.forEach(service => {
      allServices.push({ category, service });
    });
  });
  return allServices;
}

export function getFeaturedServices(): { category: Category; service: Service }[] {
  return [
    { category: categories[2], service: categories[2].services[1] }, // Couples Website
    { category: categories[0], service: categories[0].services[0] }, // Instagram Reels
    { category: categories[1], service: categories[1].services[0] }, // Website Creation
    { category: categories[4], service: categories[4].services[0] }, // Resume Creation
  ];
}
