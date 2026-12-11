import React, { useState, useEffect, useMemo, useRef } from "react";
import {
  ArrowRight,
  ChevronRight,
  Clock3,
  Coffee,
  Heart,
  Instagram,
  Mail,
  MapPin,
  Menu,
  Music,
  Phone,
  Sparkles,
  Star,
  Trophy,
  Utensils,
  Wifi,
  X
} from "lucide-react";
import { api } from "../services/apiClient";
import { createEmptyWebsiteContent, normalizeWebsiteContentPayload } from "../services/websiteContentService";

// Preserved Media Assets
import cafeHeroVideo from "../assets/videos/cafe-hero-video.mp4";
import heroVideo from "../assets/videos/home-page-video.mp4";
const homePageVideo = heroVideo;
import cafeStoryVideo from "../assets/videos/cafe-story.mp4";
import liveMusicVideo from "../assets/videos/live-music.mp4";
import liveProjectorVideo from "../assets/videos/live-projector.mp4";
import reviewVideoOne from "../assets/videos/review-1.mp4";
import reviewVideoTwo from "../assets/videos/review-2.mp4";
import reviewVideoThree from "../assets/videos/review-3.mp4";
import reviewVideoFour from "../assets/videos/review-4.mp4";
import rooftopVideo from "../assets/videos/rooftop.mp4";
import logoUrl from "../assets/infusion-saga-logo.png";
import swiggyIcon from "../assets/icons/swiggy.webp";
import zomatoIcon from "../assets/icons/zomato.webp";
import outletOneImage from "../assets/Images/Signature-Chai&Coffee.jpg";
import outletTwoImage from "../assets/Images/Desserts.jpg";
import galleryOneImage from "../assets/Images/Fresh-Snacks.jpg";
import galleryTwoImage from "../assets/Images/Family-Time.jpg";
import signatureBestSellerImage from "../assets/Images/Signature-Chai&Coffee.jpg";
import nearSkitOutletImage from "../assets/Images/near-skit.webp";
import nearHighStreetOutletImage from "../assets/Images/near-high-street-capital-mall.webp";
import freshSnacksBestSellerImage from "../assets/Images/fresh-snacks-&comfort-bites.webp";
import dessertsBestSellerImage from "../assets/Images/desserts&sweet-escapes.webp";
import galleryThreeImage from "../assets/Images/Work&Chill.png";
import galleryFourImage from "../assets/Images/Couple-Dates.jpg";
import cozyDineInImage from "../assets/Images/cozy-dine-in.png";
import weekendGlowImage from "../assets/Images/weekend-glow.png";
import warmGatheringsImage from "../assets/Images/warm-gatherings.png";
import quietWorktimeImage from "../assets/Images/quiet-worktime.png";
import nearSkitMapImage from "../assets/near-skit-map.png";
import nearHighStreetMapImage from "../assets/near-high-street-map.png";

// Social & Contact Constants
const instagramUrl = "https://www.instagram.com/theinfusionsaga?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==";
const feedbackUrl = "https://www.google.com/maps/place/THE+INFUSION+SAGA/@26.8225601,75.8622093,17z/data=!4m8!3m7!1s0x396dc966259bc005:0x6f80b79a5e8920d9!8m2!3d26.8225601!4d75.8622093!9m1!1b1!16s%2Fg%2F11z235wkw8";
const googleReviewsUrl = "https://www.google.com/search?q=The+Infusion+Saga+reviews";
const defaultSupportEmail = "theinfusionsaga.tis@gmail.com";
const directPhone = "+91 91166 74555";
const menuUrlExternal = "/menu";
const nearSkitMapsUrl = "https://maps.app.goo.gl/EeScDw7MPNmp2zos9";
const highStreetMapsUrl = "https://maps.app.goo.gl/dEBg7yvHHEQtURPF9";
const zomatoOrderUrl = "https://share.google/xRo3KIx22cFp1KpgD";

const defaultWebsiteContent = {
  hero: {
    title: "Great Food, Fresh Coffee, Good Vibes",
    subtitle: "Your Cozy Cafe in Jaipur",
    description: "Enjoy fresh coffee, tasty snacks and desserts in a cozy place. Perfect for friends, family and quiet work time.",
    videoUrl: cafeHeroVideo,
    buttonText: "See Menu",
    buttonLink: "/menu"
  },
  about: {
    story: "The Infusion Saga started with a simple idea: good food and good coffee should feel relaxing. We make every cup and every dish fresh, with care. Come, sit back, enjoy, and take a break from your busy day.",
    vision: "To become Rajasthan's favourite cafe, loved for its look, its taste and its warm service.",
    mission: "To make every break special, whether it is a morning chai, a work meeting or a late-night dessert.",
    futurePlans: "Adding more seasonal specials, weekend music sessions, and fun dessert pop-ups."
  },
  whatWeServe: [
    {
      id: "serve-1",
      title: "Special Chai & Coffee",
      tag: "Drinks",
      price: "120",
      description: "Our famous slow-brewed coffee, creamy lattes and kulhad chai, made with freshly ground spices and raw sugar.",
      image: signatureBestSellerImage
    },
    {
      id: "serve-2",
      title: "Fresh Snacks & Comfort Bites",
      tag: "Starters",
      price: "180",
      description: "Cheesy pizza, garlic bread and other light snacks, made fresh with real herbs.",
      image: freshSnacksBestSellerImage
    },
    {
      id: "serve-3",
      title: "Desserts & Sweet Treats",
      tag: "Desserts",
      price: "220",
      description: "Warm chocolate lava cake, coffee cheesecake and sweet pastries to end your meal on a happy note.",
      image: dessertsBestSellerImage
    }
  ],
  socialLinks: {
    instagram: instagramUrl,
    googleMaps: feedbackUrl
  },
  support: {
    email: defaultSupportEmail,
    phone: directPhone
  }
};

const legalContent = {
  terms: {
    title: "Terms & Conditions",
    body: "Menu items and tables are available on a first-come basis. Prices and daily specials may change. Please tell our team about any food allergies before ordering."
  },
  privacy: {
    title: "Privacy Policy",
    body: "The Infusion Saga only collects basic contact details needed to confirm your orders and provide friendly service. We never sell or share your details."
  },
  refund: {
    title: "Refund Policy",
    body: "If you have any questions about your bill or order, our team is happy to help. Please reach out to us at theinfusionsaga.tis@gmail.com."
  }
};

function SafeImage({ src, alt, className = "", fallbackSrc = signatureBestSellerImage, ...props }) {
  const [currentSrc, setCurrentSrc] = useState(src || fallbackSrc);
  const [hasError, setHasError] = useState(!src);

  useEffect(() => {
    setCurrentSrc(src || fallbackSrc);
    setHasError(!src);
  }, [src, fallbackSrc]);

  return (
    <img
      {...props}
      src={currentSrc}
      alt={alt}
      className={className}
      loading="lazy"
      decoding="async"
      onError={(e) => {
        if (!hasError) {
          setHasError(true);
          setCurrentSrc(fallbackSrc);
          e.currentTarget.onerror = null;
        }
      }}
    />
  );
}

function SafeVideo({ src, alt, className = "", fallbackImage = null, ...props }) {
  const [currentSrc, setCurrentSrc] = useState("");
  const [hasError, setHasError] = useState(!src);
  const [isVisible, setIsVisible] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    if (!src) {
      setHasError(true);
      return;
    }
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      setCurrentSrc(src);
      setIsVisible(true);
      return;
    }
    const node = videoRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setCurrentSrc(src);
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "150px 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [src]);

  if (hasError && fallbackImage) {
    return <SafeImage src={fallbackImage} alt={alt} className={className} />;
  }

  return (
    <div ref={videoRef} className="relative h-full w-full overflow-hidden">
      {isVisible ? (
        <video
          {...props}
          src={currentSrc}
          className={className}
          muted
          playsInline
          loop
          autoPlay
          preload="metadata"
          poster={fallbackImage || undefined}
          onError={() => setHasError(true)}
        />
      ) : (
        <SafeImage src={fallbackImage || signatureBestSellerImage} alt={alt} className={className} />
      )}
    </div>
  );
}

function InfoModal({ title, children, onClose }) {
  const modalRef = useRef(null);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-black/60 px-4 py-6 backdrop-blur-sm transition-opacity duration-300"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        ref={modalRef}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg border border-neutral-200 bg-white p-8 text-neutral-900 shadow-2xl rounded-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-neutral-200 pb-4">
          <h2 className="font-serif text-2xl font-light tracking-wide text-[#4A0E17]">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="text-neutral-400 transition hover:text-neutral-900"
          >
            <X size={20} />
          </button>
        </div>
        <div className="mt-5 text-sm font-light leading-relaxed tracking-wider text-neutral-700">
          {children}
        </div>
      </div>
    </div>
  );
}

function getOutletSlugFromPath() {
  try {
    if (typeof window === "undefined") return "";
    const segments = window.location.pathname.split("/").filter(Boolean);
    if (segments[0] === "menu" && segments[1]) return String(segments[1] || "");
    const stored = sessionStorage.getItem("infusion-selected-outlet");
    if (stored) {
      const parsed = JSON.parse(stored);
      if (parsed?.slug) return String(parsed.slug || "");
    }
    return "";
  } catch (e) {
    return "";
  }
}

export default function AboutCafe({ navigate }) {
  const [modal, setModal] = useState(null);
  const [content, setContent] = useState(() => createEmptyWebsiteContent(""));
  const [loading, setLoading] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeOutletIndex, setActiveOutletIndex] = useState(0);

  const outletSlug = getOutletSlugFromPath();

  useEffect(() => {
    let isMounted = true;
    async function loadContent() {
      setLoading(true);
      try {
        const data = await api(`/website-content?outletSlug=${encodeURIComponent(outletSlug || "")}`);
        if (isMounted) setContent(normalizeWebsiteContentPayload(data, outletSlug || ""));
      } catch (error) {
        if (isMounted) setContent(createEmptyWebsiteContent(outletSlug || ""));
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    loadContent();
    return () => { isMounted = false; };
  }, [outletSlug]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const pageContent = useMemo(() => {
    const normalized = normalizeWebsiteContentPayload(content, outletSlug || "");
    return {
      ...defaultWebsiteContent,
      ...normalized,
      hero: {
        ...defaultWebsiteContent.hero,
        ...normalized.hero,
        title: normalized.hero.title || defaultWebsiteContent.hero.title,
        description: normalized.hero.description || defaultWebsiteContent.hero.description
      },
      about: {
        ...defaultWebsiteContent.about,
        ...normalized.about,
        story: normalized.about.story || defaultWebsiteContent.about.story,
        vision: normalized.about.vision || defaultWebsiteContent.about.vision,
        mission: normalized.about.mission || defaultWebsiteContent.about.mission
      }
    };
  }, [content, outletSlug]);

  const outlets = [
    {
      id: "outlet-skit",
      name: "The Infusion Saga — Near SKIT",
      tagline: "Courtyard & Lounge",
      locationName: "Jagatpura, Jaipur",
      address: "Near SKIT College, Ramnagariya Rd, Shivam Vihar, Jagatpura, Jaipur, Rajasthan 302017",
      timings: "Daily • 11:00 AM – 11:00 PM",
      phone: "+91 91166 74555",
      image: nearSkitOutletImage,
      mapUrl: nearSkitMapsUrl,
      mapImage: nearSkitMapImage,
      features: ["Live Music Patio", "Coffee Bar", "Cozy Booths"]
    },
    {
      id: "outlet-highstreet",
      name: "The Infusion Saga — Near High Street",
      tagline: "Rooftop Garden Cafe",
      locationName: "Pratap Nagar, Jaipur",
      address: "Near High Street Capital Mall, Mahal Rd, Pratap Nagar, Jaipur, Rajasthan 302033",
      timings: "Daily • 11:00 AM – 11:00 PM",
      phone: "+91 91166 74555",
      image: nearHighStreetOutletImage,
      mapUrl: highStreetMapsUrl,
      mapImage: nearHighStreetMapImage,
      features: ["Open Rooftop", "Fountain Seating", "Match Screenings"]
    }
  ];

  function scrollToSection(id) {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <div className="luxury-white-maroon min-h-screen bg-white text-neutral-900 antialiased selection:bg-[#4A0E17]/20 selection:text-[#4A0E17]">
      {/* Editorial Luxury Typography & Color Styling */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700;800&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,400;1,600&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&display=swap');

        .font-editorial-heading {
          font-family: 'Playfair Display', 'Cinzel', Georgia, serif;
        }
        .font-editorial-script {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-style: italic;
        }
        .font-cinzel {
          font-family: 'Cinzel', 'Playfair Display', serif;
        }
        .maroon-card-shadow {
          box-shadow: 0 16px 40px rgba(74, 14, 23, 0.08);
        }
        .maroon-circle-shadow {
          box-shadow: 0 20px 48px rgba(74, 14, 23, 0.12), 0 0 0 1px rgba(74, 14, 23, 0.08);
        }
      `}</style>

      {/* 1. HEADER / NAVBAR: Elegant White Floating Bar */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md border-b border-neutral-200 py-3.5 shadow-sm"
            : "bg-white/85 backdrop-blur-sm border-b border-neutral-100/70 py-4 sm:py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-12">
          {/* Logo & Brand on the Left */}
          <button
            type="button"
            onClick={() => scrollToSection("hero")}
            className="flex items-center gap-3.5 text-left group"
          >
            <div className="relative h-11 w-11 overflow-hidden rounded-full border-2 border-[#4A0E17]/20 bg-[#FAF8F5] p-1 transition-transform duration-300 group-hover:scale-105 shadow-sm">
              <img
                src={logoUrl}
                alt="The Infusion Saga"
                className="h-full w-full object-cover rounded-full"
              />
            </div>
            <div>
              <span className="font-cinzel block text-sm tracking-[0.25em] text-[#4A0E17] uppercase font-bold">
                The Infusion Saga
              </span>
              <div className="flex items-center gap-1.5">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#D32F2F]" />
                <span className="font-editorial-script block text-xs tracking-widest text-[#D32F2F]">
                  Cafe
                </span>
              </div>
            </div>
          </button>

          {/* Clean Minimalist Centered Navigation Links (Desktop) */}
          <nav className="hidden lg:flex items-center space-x-8">
            <button
              type="button"
              onClick={() => scrollToSection("hero")}
              className="text-xs uppercase tracking-[0.2em] text-neutral-700 transition-colors duration-200 hover:text-[#4A0E17] font-medium"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("story")}
              className="text-xs uppercase tracking-[0.2em] text-neutral-700 transition-colors duration-200 hover:text-[#4A0E17] font-medium"
            >
              Our Story
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("curated-menu")}
              className="text-xs uppercase tracking-[0.2em] text-neutral-700 transition-colors duration-200 hover:text-[#4A0E17] font-medium"
            >
              Menu
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("highlights")}
              className="text-xs uppercase tracking-[0.2em] text-neutral-700 transition-colors duration-200 hover:text-[#4A0E17] font-medium"
            >
              Events/Specials
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("outlets")}
              className="text-xs uppercase tracking-[0.2em] text-neutral-700 transition-colors duration-200 hover:text-[#4A0E17] font-medium"
            >
              Outlets
            </button>
          </nav>

          {/* Primary Accent Button on the Right */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              type="button"
              onClick={() => navigate?.("/menu")}
              className="bg-[#4A0E17] text-white px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-[0.2em] shadow-md hover:bg-[#58111A] transition-all duration-300 hover:shadow-lg"
            >
              See Menu
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="lg:hidden flex items-center">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation"
              className="p-2 text-neutral-800 hover:text-[#4A0E17]"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-x-0 top-[65px] border-b border-neutral-200 bg-white/98 px-6 py-8 backdrop-blur-xl shadow-xl max-lg:absolute max-lg:top-full max-lg:z-0 max-lg:max-h-[calc(100dvh-100%)] max-lg:overflow-y-auto max-lg:bg-[#FAF8F5] max-lg:backdrop-blur-none max-lg:px-5 max-lg:pt-2 max-lg:pb-5 max-lg:shadow-md">
            <nav className="flex flex-col space-y-5 text-center max-lg:space-y-0 max-lg:[&>button]:w-full max-lg:[&>button]:min-h-12 max-lg:[&>button]:text-base max-lg:[&>button]:text-[#4A0E17] max-lg:[&>button+button]:border-t max-lg:[&>button+button]:border-neutral-200 max-lg:[&>button:hover]:bg-neutral-100 max-lg:[&>button:active]:bg-neutral-200">
              <button
                type="button"
                onClick={() => scrollToSection("hero")}
                className="text-sm font-cinzel uppercase tracking-[0.2em] text-neutral-800 hover:text-[#4A0E17] py-1"
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => scrollToSection("story")}
                className="text-sm font-cinzel uppercase tracking-[0.2em] text-neutral-800 hover:text-[#4A0E17] py-1"
              >
                Our Story
              </button>
              <button
                type="button"
                onClick={() => scrollToSection("curated-menu")}
                className="text-sm font-cinzel uppercase tracking-[0.2em] text-neutral-800 hover:text-[#4A0E17] py-1"
              >
                Menu
              </button>
              <button
                type="button"
                onClick={() => scrollToSection("highlights")}
                className="text-sm font-cinzel uppercase tracking-[0.2em] text-neutral-800 hover:text-[#4A0E17] py-1"
              >
                Events / Specials
              </button>
              <button
                type="button"
                onClick={() => scrollToSection("outlets")}
                className="text-sm font-cinzel uppercase tracking-[0.2em] text-neutral-800 hover:text-[#4A0E17] py-1"
              >
                Outlets
              </button>
              <div className="pt-4">
                <button
                  type="button"
                  onClick={() => navigate?.("/menu")}
                  className="w-full bg-[#4A0E17] text-white py-3 rounded-full text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#58111A] transition shadow-md"
                >
                  See Menu
                </button>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* 2. HERO SECTION: Crisp White Canvas with Deep Maroon Accents */}
      <section
        id="hero"
        className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-32 pb-20 lg:px-12 bg-[#FAF8F5]"
      >
        {/* Subtle Ambient Glow */}
        <div className="pointer-events-none absolute -top-40 right-10 h-[38rem] w-[38rem] rounded-full bg-[#4A0E17]/5 blur-[140px]" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-[30rem] w-[30rem] rounded-full bg-[#D32F2F]/5 blur-[100px]" />

        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Typography & Sharp Minimal CTAs */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left">
            <div className="inline-flex items-center gap-2.5 pb-3">
              <span className="h-px w-8 bg-[#4A0E17]" />
              <span className="inline-block h-2 w-2 rounded-full bg-[#D32F2F]" />
              <span className="font-editorial-script text-xl sm:text-2xl text-[#4A0E17] tracking-wider font-semibold">
                Your Cozy Cafe in Jaipur
              </span>
            </div>

            <h1 className="font-editorial-heading mt-2 text-4xl sm:text-6xl lg:text-[4.6rem] font-normal leading-[1.04] tracking-tight text-neutral-900">
              Great Food, <br />
              <span className="italic font-normal text-[#4A0E17]">Fresh Coffee, Good Vibes</span>
            </h1>

            <p className="mt-6 max-w-xl text-base sm:text-lg font-light leading-relaxed tracking-wider text-neutral-600">
              Enjoy fresh coffee, tasty snacks and desserts in a cozy place. Perfect for friends, family and quiet work time.
            </p>

            {/* Action Buttons */}
            <div className="mt-10 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => navigate?.("/menu")}
                className="bg-[#4A0E17] text-white hover:bg-[#58111A] px-8 py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.22em] shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5"
              >
                See Menu
              </button>

              <button
                type="button"
                onClick={() => scrollToSection("outlets")}
                className="border-2 border-[#4A0E17] text-[#4A0E17] hover:bg-[#4A0E17] hover:text-white px-8 py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.22em] transition-all duration-300"
              >
                Find Us
              </button>
            </div>

            {/* Subtle Editorial Credentials */}
            <div className="mt-14 pt-8 border-t border-neutral-200 grid grid-cols-3 gap-4 max-w-lg">
              <div>
                <p className="font-editorial-heading text-xl sm:text-2xl text-[#4A0E17] font-bold">2</p>
                <p className="text-[11px] font-medium uppercase tracking-widest text-neutral-500 mt-1">Jaipur Outlets</p>
              </div>
              <div>
                <p className="font-editorial-heading text-xl sm:text-2xl text-[#4A0E17] font-bold">100%</p>
                <p className="text-[11px] font-medium uppercase tracking-widest text-neutral-500 mt-1">Made Fresh</p>
              </div>
              <div>
                <p className="font-editorial-heading text-xl sm:text-2xl text-[#4A0E17] font-bold">4.9 ★</p>
                <p className="text-[11px] font-medium uppercase tracking-widest text-neutral-500 mt-1">Guest Rating</p>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Dish Display with Soft Drop Shadow & Clean Border */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <div className="relative w-full max-w-md lg:max-w-none">
              {/* Outer decorative ring */}
              <div className="relative aspect-square w-full rounded-full border-2 border-neutral-200/80 bg-white p-4 transition-all duration-700 hover:border-[#4A0E17]/40 shadow-[0_25px_60px_rgba(74,14,23,0.12)]">
                <div className="relative h-full w-full overflow-hidden rounded-full">
                  <video
                    src={heroVideo}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Floating Editorial Badge */}
              <div className="absolute -bottom-4 right-2 sm:right-6 lg:right-4 w-auto max-w-[90vw] sm:max-w-max border border-neutral-200 bg-white/95 px-4 sm:px-5 py-2.5 sm:py-3.5 rounded-2xl shadow-xl backdrop-blur-md z-20">
                <div className="flex items-center gap-1.5">
                  <span className="inline-block h-2 w-2 rounded-full bg-[#D32F2F] shrink-0" />
                  <span className="font-editorial-script block text-sm text-[#D32F2F] font-semibold">
                    A Calm Spot To Relax
                  </span>
                </div>
                <span className="font-cinzel block text-[10px] sm:text-xs tracking-wider text-[#4A0E17] uppercase mt-0.5 font-bold whitespace-nowrap">
                  WHERE EVERY SIP BEGINS A STORY
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR STORY SECTION: Asymmetrical Clean Editorial Layout */}
      <section
        id="story"
        className="relative z-10 bg-white py-24 sm:py-32 px-6 lg:px-12 border-t border-b border-neutral-200"
      >
        <div className="mx-auto max-w-7xl">
          <div className="relative grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Side: Culinary / Cafe Interior Photo with Rounded Card Shadow */}
            <div className="lg:col-span-6 relative">
              <div className="relative h-[28rem] sm:h-[34rem] w-full overflow-hidden rounded-3xl shadow-xl border border-neutral-200">
                <SafeImage
                  src={cozyDineInImage}
                  alt="The Infusion Saga Interior"
                  className="h-full w-full object-cover filter contrast-105 transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <p className="font-editorial-script text-2xl">Our Cozy Space</p>
                  <p className="text-xs uppercase tracking-widest text-white/80 mt-1">A nice place to sit and relax</p>
                </div>
              </div>
            </div>

            {/* Right Side: Overlapping Clean White Content Box with Burgundy Heading */}
            <div className="lg:col-span-6 lg:-ml-12 relative z-20">
              <div className="bg-white text-neutral-900 p-8 sm:p-10 md:p-14 shadow-2xl border border-neutral-200/90 rounded-3xl">
                <div className="flex items-center gap-2 mb-1">
                  <span className="inline-block h-2 w-2 rounded-full bg-[#D32F2F]" />
                  <span className="font-editorial-script text-2xl sm:text-3xl text-[#D32F2F]">
                    About Us
                  </span>
                </div>
                <h2 className="font-editorial-heading text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-[#4A0E17] mb-6">
                  Our Story
                </h2>

                <p className="text-sm sm:text-base font-light leading-relaxed tracking-wider text-neutral-700">
                  {pageContent.about.story}
                </p>

                <div className="mt-8 pt-6 border-t border-neutral-200 grid sm:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-cinzel text-xs font-bold uppercase tracking-wider text-[#4A0E17]">
                      The Vision
                    </h3>
                    <p className="mt-2 text-xs font-light leading-relaxed tracking-wide text-neutral-600">
                      {pageContent.about.vision || "To become Rajasthan's favourite cafe, loved for its look, its taste and its warm service."}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-cinzel text-xs font-bold uppercase tracking-wider text-[#4A0E17]">
                      What We Do
                    </h3>
                    <p className="mt-2 text-xs font-light leading-relaxed tracking-wide text-neutral-600">
                      {pageContent.about.mission || "To make every break special, whether it is a morning chai, a work meeting or a late-night dessert."}
                    </p>
                  </div>
                </div>

                {/* Refined 'Read More' text link with subtle arrow */}
                <div className="mt-8 pt-4">
                  <button
                    type="button"
                    onClick={() => setModal("story-expanded")}
                    className="group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-[#4A0E17] transition-colors hover:text-[#D32F2F]"
                  >
                    <span>Read Our Story</span>
                    <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CURATED MENU SHOWCASE: Staggered Diagonal Layout on Warm White Canvas */}
      <section
        id="curated-menu"
        className="relative z-10 bg-[#FAF8F5] py-28 px-6 lg:px-12 overflow-hidden"
      >
        <div className="mx-auto max-w-7xl">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-20">
            <div className="inline-flex items-center gap-2">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#D32F2F]" />
              <span className="font-editorial-script text-2xl text-[#D32F2F] tracking-wider block">
                What We Serve
              </span>
            </div>
            <h2 className="font-editorial-heading mt-2 text-3xl sm:text-5xl font-normal tracking-tight text-neutral-900">
              Our Popular Picks
            </h2>
            <div className="mx-auto mt-4 h-0.5 w-16 bg-[#4A0E17]" />
            <p className="mt-4 text-xs font-medium leading-relaxed tracking-widest text-neutral-500 uppercase">
              Fresh food and hot drinks, made just for you
            </p>
          </div>

          {/* Staggered Alternating Items */}
          <div className="space-y-20 lg:space-y-24">
            {/* Item 1: Appetizer / Fresh Bites */}
            <div className="grid items-center gap-10 md:grid-cols-12">
              <div className="md:col-span-5 flex justify-center md:justify-start">
                <div className="relative group">
                  <div className="maroon-circle-shadow relative h-64 w-64 sm:h-80 sm:w-80 rounded-full overflow-hidden border-4 border-white p-2 bg-white">
                    <SafeImage
                      src={freshSnacksBestSellerImage}
                      alt="Fresh Snacks & Comfort Bites"
                      className="h-full w-full rounded-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <span className="font-editorial-script absolute -top-3 -right-3 rounded-full bg-[#4A0E17] text-white px-4 py-1.5 text-base shadow-lg">
                    Starters
                  </span>
                </div>
              </div>
              <div className="md:col-span-7 md:pl-8 text-left">
                <span className="font-editorial-script text-xl text-[#D32F2F]">01 / Starters</span>
                <div className="border-b border-neutral-200 pb-3 mt-1">
                  <h3 className="font-editorial-heading text-2xl sm:text-3xl text-neutral-900 font-medium">
                    Fresh Snacks & Comfort Bites
                  </h3>
                </div>
                <p className="mt-4 text-sm sm:text-base font-light leading-relaxed tracking-wider text-neutral-600">
                  Cheesy pizza, garlic bread and other light snacks, made fresh with real herbs.
                </p>
                <div className="mt-6 flex items-center gap-6">
                  <button
                    type="button"
                    onClick={() => navigate?.("/menu")}
                    className="text-xs uppercase tracking-[0.2em] font-semibold text-[#4A0E17] hover:text-[#D32F2F] transition flex items-center gap-1.5"
                  >
                    <span>View Starters</span>
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            </div>

            {/* Item 2: Infused Specialties (Inverted Layout) */}
            <div className="grid items-center gap-10 md:grid-cols-12">
              <div className="md:col-span-7 md:pr-8 text-left order-2 md:order-1">
                <span className="font-editorial-script text-xl text-[#D32F2F]">02 / Hot Drinks</span>
                <div className="border-b border-neutral-200 pb-3 mt-1">
                  <h3 className="font-editorial-heading text-2xl sm:text-3xl text-neutral-900 font-medium">
                    Special Chai & Coffee
                  </h3>
                </div>
                <p className="mt-4 text-sm sm:text-base font-light leading-relaxed tracking-wider text-neutral-600">
                  Our famous slow-brewed coffee, creamy lattes and kulhad chai, made with freshly ground spices and raw sugar.
                </p>
                <div className="mt-6 flex items-center gap-6">
                  <button
                    type="button"
                    onClick={() => navigate?.("/menu")}
                    className="text-xs uppercase tracking-[0.2em] font-semibold text-[#4A0E17] hover:text-[#D32F2F] transition flex items-center gap-1.5"
                  >
                    <span>View Drinks</span>
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>
              <div className="md:col-span-5 flex justify-center md:justify-end order-1 md:order-2">
                <div className="relative group">
                  <div className="maroon-circle-shadow relative h-64 w-64 sm:h-80 sm:w-80 rounded-full overflow-hidden border-4 border-white p-2 bg-white">
                    <SafeImage
                      src={signatureBestSellerImage}
                      alt="Special Chai & Coffee"
                      className="h-full w-full rounded-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <span className="font-editorial-script absolute -top-3 -left-3 rounded-full bg-[#4A0E17] text-white px-4 py-1.5 text-base shadow-lg">
                    Drinks
                  </span>
                </div>
              </div>
            </div>

            {/* Item 3: Artisan Coffee & Desserts */}
            <div className="grid items-center gap-10 md:grid-cols-12">
              <div className="md:col-span-5 flex justify-center md:justify-start">
                <div className="relative group">
                  <div className="maroon-circle-shadow relative h-64 w-64 sm:h-80 sm:w-80 rounded-full overflow-hidden border-4 border-white p-2 bg-white">
                    <SafeImage
                      src={dessertsBestSellerImage}
                      alt="Desserts & Sweet Treats"
                      className="h-full w-full rounded-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <span className="font-editorial-script absolute -top-3 -right-3 rounded-full bg-[#4A0E17] text-white px-4 py-1.5 text-base shadow-lg">
                    Desserts
                  </span>
                </div>
              </div>
              <div className="md:col-span-7 md:pl-8 text-left">
                <span className="font-editorial-script text-xl text-[#D32F2F]">03 / Sweet Treats</span>
                <div className="border-b border-neutral-200 pb-3 mt-1">
                  <h3 className="font-editorial-heading text-2xl sm:text-3xl text-neutral-900 font-medium">
                    Desserts & Sweet Treats
                  </h3>
                </div>
                <p className="mt-4 text-sm sm:text-base font-light leading-relaxed tracking-wider text-neutral-600">
                  Warm chocolate lava cake, coffee cheesecake and sweet pastries to end your meal on a happy note.
                </p>
                <div className="mt-6 flex items-center gap-6">
                  <button
                    type="button"
                    onClick={() => navigate?.("/menu")}
                    className="text-xs uppercase tracking-[0.2em] font-semibold text-[#4A0E17] hover:text-[#D32F2F] transition flex items-center gap-1.5"
                  >
                    <span>View Desserts</span>
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Centered Button to Full Menu */}
          <div className="mt-20 text-center">
            <button
              type="button"
              onClick={() => navigate?.("/menu")}
              className="bg-[#4A0E17] text-white hover:bg-[#58111A] px-10 py-4 rounded-full text-xs font-semibold uppercase tracking-[0.25em] shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5"
            >
              See Full Menu
            </button>
          </div>
        </div>
      </section>

      {/* 5. SIGNATURE HIGHLIGHTS / UPCOMING EVENTS: Floating White Card Container */}
      <section id="highlights" className="relative z-10 py-20 px-6 lg:px-12 bg-white">
        <div className="mx-auto max-w-7xl">
          {/* Floating Card Container */}
          <div className="border border-neutral-200 bg-white text-neutral-900 p-8 sm:p-12 lg:p-16 rounded-3xl shadow-2xl">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 border-b border-neutral-200 pb-8">
              <div>
                <div className="flex items-center gap-2">
                  <span className="inline-block h-2 w-2 rounded-full bg-[#D32F2F]" />
                  <span className="font-editorial-script text-2xl text-[#D32F2F] block">
                    Fun at Infusion
                  </span>
                </div>
                <h2 className="font-editorial-heading mt-1 text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-neutral-900">
                  Events & Special Nights
                </h2>
              </div>
              <p className="max-w-md text-xs sm:text-sm font-light leading-relaxed tracking-wider text-neutral-600">
                Live music, match nights and fun evenings with your people.
              </p>
            </div>

            {/* Event Highlights Grid */}
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {/* Event 1 */}
              <div className="group border border-neutral-200 bg-[#FAF8F5] p-6 rounded-2xl transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <div className="relative h-48 w-full overflow-hidden rounded-xl bg-neutral-100">
                  <SafeVideo
                    src={liveMusicVideo}
                    alt="Live Music"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    fallbackImage={galleryOneImage}
                  />
                  <span className="absolute top-3 left-3 bg-[#4A0E17] px-3 py-1 rounded-full text-[10px] font-cinzel font-semibold uppercase tracking-widest text-white">
                    Every Weekend
                  </span>
                </div>
                <h3 className="font-editorial-heading mt-5 text-xl font-medium text-[#4A0E17]">
                  Live Music
                </h3>
                <p className="mt-2 text-xs font-light leading-relaxed tracking-wide text-neutral-600">
                  Enjoy live guitar and singing with your coffee every weekend.
                </p>
              </div>

              {/* Event 2 */}
              <div className="group border border-neutral-200 bg-[#FAF8F5] p-6 rounded-2xl transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <div className="relative h-48 w-full overflow-hidden rounded-xl bg-neutral-100">
                  <SafeVideo
                    src={liveProjectorVideo}
                    alt="Match Screenings"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    fallbackImage={galleryThreeImage}
                  />
                  <span className="absolute top-3 left-3 bg-[#4A0E17] px-3 py-1 rounded-full text-[10px] font-cinzel font-semibold uppercase tracking-widest text-white">
                    Match Nights
                  </span>
                </div>
                <h3 className="font-editorial-heading mt-5 text-xl font-medium text-[#4A0E17]">
                  Match Screenings
                </h3>
                <p className="mt-2 text-xs font-light leading-relaxed tracking-wide text-neutral-600">
                  Watch matches on a big screen with snacks and drinks.
                </p>
              </div>

              {/* Event 3 */}
              <div className="group border border-neutral-200 bg-[#FAF8F5] p-6 rounded-2xl transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <div className="relative h-48 w-full overflow-hidden rounded-xl bg-neutral-100">
                  <SafeVideo
                    src={rooftopVideo}
                    alt="Rooftop Evenings"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    fallbackImage={galleryFourImage}
                  />
                  <span className="absolute top-3 left-3 bg-[#4A0E17] px-3 py-1 rounded-full text-[10px] font-cinzel font-semibold uppercase tracking-widest text-white">
                    Sunset Sessions
                  </span>
                </div>
                <h3 className="font-editorial-heading mt-5 text-xl font-medium text-[#4A0E17]">
                  Rooftop Evenings
                </h3>
                <p className="mt-2 text-xs font-light leading-relaxed tracking-wide text-neutral-600">
                  Enjoy the evening on our rooftop with chai, a fountain view and heaters.
                </p>
              </div>
            </div>

            {/* Delivery & Outlets Strip */}
            <div className="mt-12 pt-8 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-6">
              <div className="flex items-center gap-3">
                <span className="text-xs uppercase tracking-widest text-neutral-500 font-medium">Order In:</span>
                <a
                  href={zomatoOrderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-neutral-300 bg-white px-5 py-2.5 rounded-full text-xs font-semibold text-neutral-800 hover:border-[#4A0E17] hover:text-[#4A0E17] transition shadow-sm"
                >
                  <img src={zomatoIcon} alt="Zomato" className="h-4 w-4 object-contain" />
                  <span>Order on Zomato</span>
                </a>
              </div>
              <button
                type="button"
                onClick={() => scrollToSection("outlets")}
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#4A0E17] hover:text-[#D32F2F] transition"
              >
                <span>Explore Outlets</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6. DUAL OUTLET LOCATIONS: Crisp White Cards with Burgundy Accents */}
      <section
        id="outlets"
        className="relative z-10 bg-[#FAF8F5] py-28 px-6 lg:px-12 border-t border-b border-neutral-200"
      >
        <div className="mx-auto max-w-7xl">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#D32F2F]" />
              <span className="font-editorial-script text-2xl text-[#D32F2F] tracking-wider block">
                Visit Us
              </span>
            </div>
            <h2 className="font-editorial-heading mt-2 text-3xl sm:text-5xl font-normal tracking-tight text-neutral-900">
              Our 2 Cafes in Jaipur
            </h2>
            <div className="mx-auto mt-4 h-0.5 w-16 bg-[#4A0E17]" />
            <p className="mt-4 text-xs font-medium leading-relaxed tracking-widest text-neutral-500 uppercase">
              Find us near SKIT and near High Street
            </p>
          </div>

          {/* Side-by-Side Cards */}
          <div className="grid gap-8 lg:grid-cols-2">
            {outlets.map((outlet, index) => (
              <div
                key={outlet.id}
                className="border border-neutral-200 bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-64 sm:h-72 w-full overflow-hidden">
                    <SafeImage
                      src={outlet.image}
                      alt={outlet.name}
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    <div className="absolute top-4 left-4 bg-[#4A0E17] text-white px-3.5 py-1.5 rounded-full shadow-md">
                      <span className="text-[10px] font-cinzel uppercase tracking-widest font-semibold">
                        Outlet 0{index + 1}
                      </span>
                    </div>
                  </div>

                  <div className="p-8">
                    <span className="font-editorial-script text-xl text-[#D32F2F] font-semibold">
                      {outlet.tagline}
                    </span>
                    <h3 className="font-editorial-heading text-2xl text-neutral-900 font-medium mt-1">
                      {outlet.name}
                    </h3>

                    <div className="mt-6 space-y-3 border-t border-neutral-200 pt-6 text-sm font-light text-neutral-600">
                      <div className="flex items-start gap-3">
                        <MapPin size={17} className="text-[#4A0E17] shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{outlet.address}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Clock3 size={17} className="text-[#4A0E17] shrink-0" />
                        <span>{outlet.timings}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Phone size={17} className="text-[#4A0E17] shrink-0" />
                        <span>{outlet.phone}</span>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {outlet.features.map((feat) => (
                        <span
                          key={feat}
                          className="border border-neutral-200 bg-[#FAF8F5] px-3.5 py-1 rounded-full text-[11px] font-medium tracking-wide text-neutral-700"
                        >
                          {feat}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-8 pt-0 flex flex-wrap gap-4">
                  <a
                    href={outlet.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-w-[140px] text-center border-2 border-neutral-300 py-3 rounded-full text-xs uppercase font-semibold tracking-widest text-neutral-800 transition hover:border-[#4A0E17] hover:text-[#4A0E17]"
                  >
                    Get Directions
                  </a>
                  <button
                    type="button"
                    onClick={() => navigate?.(outlet.id === "outlet-skit" ? "/menu/near-skit" : "/menu/near-high-street")}
                    className="flex-1 min-w-[140px] text-center bg-[#4A0E17] text-white py-3 rounded-full text-xs uppercase font-semibold tracking-widest shadow-md hover:bg-[#58111A] transition"
                  >
                    View Menu
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. GUEST REVIEWS / ACCLAIM */}
      <section className="relative z-10 bg-white py-24 px-6 lg:px-12 border-b border-neutral-200">
        <div className="mx-auto max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#D32F2F]" />
              <span className="font-editorial-script text-2xl text-[#D32F2F]">Reviews</span>
            </div>
            <h2 className="font-editorial-heading mt-2 text-3xl sm:text-4xl text-neutral-900 font-normal">
              What Our Guests Say
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                name: "Ravikant Sharma",
                location: "Jaipur",
                quote: "A very peaceful place. The lighting, soft jazz music and our favourite coffee make it the best cafe in Jaipur."
              },
              {
                name: "Vedika Rathore",
                location: "Pratap Nagar",
                quote: "Great cold coffee and tasty snacks. Perfect for an evening out."
              },
              {
                name: "Arpana Mathur",
                location: "Jagatpura",
                quote: "Very friendly staff. The place is always clean and every cup feels special."
              }
            ].map((review) => (
              <div key={review.name} className="border border-neutral-200 bg-[#FAF8F5] p-8 rounded-2xl flex flex-col justify-between shadow-sm hover:shadow-md transition-all">
                <div>
                  <div className="flex gap-1 text-[#D32F2F]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={15} fill="currentColor" />
                    ))}
                  </div>
                  <p className="mt-5 text-sm font-light italic leading-relaxed text-neutral-700">
                    "{review.quote}"
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-neutral-200">
                  <p className="font-cinzel text-xs font-bold uppercase tracking-wider text-[#4A0E17]">
                    {review.name}
                  </p>
                  <p className="text-[11px] font-medium text-neutral-500">{review.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FOOTER: Commanding Deep Burgundy / Maroon Grounding */}
      <footer className="relative z-10 bg-[#4A0E17] text-white py-16 px-6 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 border-b border-white/15 pb-16 lg:grid-cols-12">
            {/* Column 1: Brand & Narrative */}
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 overflow-hidden rounded-full border border-white/20 bg-white p-0.5 shadow-md">
                  <img src={logoUrl} alt="The Infusion Saga" className="h-full w-full object-cover rounded-full" />
                </div>
                <span className="font-cinzel text-sm font-bold uppercase tracking-[0.2em] text-white">
                  The Infusion Saga
                </span>
              </div>
              <p className="font-editorial-script text-2xl text-[#E8C4C4] mt-4">
                Where Every Sip Begins A Story
              </p>
              <p className="mt-3 text-xs font-light leading-relaxed tracking-wider text-white/80 max-w-sm">
                A cozy cafe and restaurant in Jaipur serving fresh food, coffee and chai.
              </p>
              <div className="mt-6 space-y-2 text-xs font-light text-white/80">
                <a href={`mailto:${defaultSupportEmail}`} className="block hover:text-white transition">
                  {defaultSupportEmail}
                </a>
                <p>{directPhone}</p>
              </div>
            </div>

            {/* Column 2: Navigation Links */}
            <div className="lg:col-span-3">
              <h4 className="font-cinzel text-xs font-bold uppercase tracking-[0.25em] text-[#E8C4C4]">
                Quick Links
              </h4>
              <ul className="mt-5 space-y-3 text-xs font-light tracking-wider text-white/75">
                <li>
                  <button type="button" onClick={() => scrollToSection("hero")} className="hover:text-white transition">
                    Home
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => scrollToSection("story")} className="hover:text-white transition">
                    Our Story
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate?.("/menu")} className="hover:text-white transition">
                    Menu
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => scrollToSection("highlights")} className="hover:text-white transition">
                    Events
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => scrollToSection("outlets")} className="hover:text-white transition">
                    Outlets
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 3: Both Physical Outlets Info */}
            <div className="lg:col-span-5 space-y-6">
              <h4 className="font-cinzel text-xs font-bold uppercase tracking-[0.25em] text-[#E8C4C4]">
                Our Jaipur Outlets
              </h4>

              {/* Outlet 1 Info */}
              <div className="border border-white/10 bg-[#58111A] p-4 rounded-2xl text-xs font-light text-white/90 shadow-sm">
                <p className="font-cinzel font-bold text-white uppercase tracking-wider">
                  Outlet 1: Near SKIT
                </p>
                <p className="mt-1 text-white/75 leading-relaxed">
                  Ramnagariya Rd, Shivam Vihar, Jagatpura, Jaipur, Rajasthan 302017
                </p>
                <p className="mt-2 text-[#E8C4C4] font-medium">Hours: Daily • 11:00 AM – 11:00 PM</p>
              </div>

              {/* Outlet 2 Info */}
              <div className="border border-white/10 bg-[#58111A] p-4 rounded-2xl text-xs font-light text-white/90 shadow-sm">
                <p className="font-cinzel font-bold text-white uppercase tracking-wider">
                  Outlet 2: Near High Street Capital Mall
                </p>
                <p className="mt-1 text-white/75 leading-relaxed">
                  Mahal Rd, Pratap Nagar, Jaipur, Rajasthan 302033
                </p>
                <p className="mt-2 text-[#E8C4C4] font-medium">Hours: Daily • 11:00 AM – 11:00 PM</p>
              </div>
            </div>
          </div>

          {/* Footer Bottom Bar: Social Handles & Copyright */}
          <div className="mt-10 flex flex-col md:flex-row items-center justify-between gap-6 text-xs font-light text-white/70">
            <div className="flex items-center gap-6">
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition"
                aria-label="Instagram"
              >
                Instagram
              </a>
              <button
                type="button"
                onClick={() => setModal("terms")}
                className="hover:text-white transition"
              >
                Terms
              </button>
              <button
                type="button"
                onClick={() => setModal("privacy")}
                className="hover:text-white transition"
              >
                Privacy
              </button>
              <button
                type="button"
                onClick={() => setModal("refund")}
                className="hover:text-white transition"
              >
                Refunds
              </button>
            </div>

            <p className="tracking-widest uppercase text-white/60">
              © {new Date().getFullYear()} The Infusion Saga. All Rights Reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Information Modals */}
      {modal === "story-expanded" && (
        <InfoModal title="About The Infusion Saga" onClose={() => setModal(null)}>
          <div className="space-y-4">
            <p className="leading-relaxed">
              {pageContent.about.story}
            </p>
            <h4 className="font-cinzel text-xs font-bold uppercase text-[#4A0E17] mt-4">Looking Ahead</h4>
            <p className="leading-relaxed">
              {pageContent.about.futurePlans || "Adding more seasonal specials, weekend music sessions, and fun dessert pop-ups."}
            </p>
          </div>
        </InfoModal>
      )}

      {modal === "customer-support" && (
        <InfoModal title="Help & Contact" onClose={() => setModal(null)}>
          <div className="space-y-4">
            <p>For questions, party bookings, or general help:</p>
            <p className="font-semibold text-[#4A0E17]">{defaultSupportEmail}</p>
            <p className="font-semibold text-[#4A0E17]">{directPhone}</p>
            <p className="text-xs text-neutral-500">Our team will get back to you quickly during open hours.</p>
          </div>
        </InfoModal>
      )}

      {modal && legalContent[modal] && (
        <InfoModal title={legalContent[modal].title} onClose={() => setModal(null)}>
          <p className="leading-relaxed">{legalContent[modal].body}</p>
        </InfoModal>
      )}
    </div>
  );
}
