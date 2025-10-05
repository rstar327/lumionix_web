"use client";
import Image from "next/image";
import { useState, useEffect, useRef, Suspense } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";
import { useRouter } from "next/navigation";
import { useAuth } from "../../../context/AuthContext";
import { useCart } from "../../../context/CartContext";
import Footer from "../../../components/Footer";
import { IoAdd } from "react-icons/io5";
import { BsBox, BsCameraFill } from "react-icons/bs";
import toast from "react-hot-toast";
import ProductReview from "../../../components/ProductReview";
import FreezeSection from "../../../components/FreezeSection";
import HighSpeedSection from "../../../components/HighSpeedSection";
import WirelessFlashSection from "../../../components/WirelessFlashSection";
import FlashReceiverDetails from "../../../components/FlashReceiverDetails";
import TimeLapseSection from "../../../components/TimeLapseSection";
import NDFilterSection from "../../../components/NDFilterSection";
import RemoteControlSection from "../../../components/RemoteControlSection";
import GalleryShareSection from "../../../components/GalleryShareSection";
import FileManagerSection from "../../../components/FileManagerSection";
import TechSpecsSection from "../../../components/TechSpecsSection";
import TestimonialsSection from "../../../components/TestimonialsSection";
import CameraSelectionModal from "../../../components/CameraSelectionModal";
import NewsletterModal from "../../../components/NewsletterModal";
import { Truck, ChevronDown, ChevronUp } from "lucide-react";
import { rawCameraData } from "../../../lib/camera-compatibility";
import { sdk } from "../../../lib/medusa";
import SkeletonLoader from "@/components/ui/SkeletonLoader";
import { captureUTMParams } from "@/utils/utm";
import { trackEvent } from "@/utils/trackEvent";
import ContentSection from "../../../components/ContentSection";
import TimeLapseContent from "../../../components/TimeLapseContent";
import { createClient } from "@supabase/supabase-js";
import PageWrapper from "../../../components/PageWrapper";

// Initialize Supabase client
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

const PRODUCT_DATA = {
  Name: "KOMET",
  Description:
    "KOMET Camera Trigger packed with: High-Speed, Wireless Flash Control, Timelapse, HDR, Geo-Tag, File Manager and more.",
  Images: {
    "KOMET-TR": "/assets/products/komet/cart/Cart_Trigger_1.webp",
    "KOMET-RC": "/assets/products/komet/cart/Cart_Receiver_1.webp",
    Basic: "/assets/products/komet/cart/Cart_Bundle_Basic.webp",
    Essential: "/assets/products/komet/cart/Cart_Bundle_Essential.webp",
    Ultimate: "/assets/products/komet/cart/Cart_Bundle_Ultimate.webp",
  },
  ThumbnailImages: [
    "/assets/products/komet/cart/Cart_Bundle_Basic.webp",
    "/assets/products/komet/cart/Cart_Trigger_1.webp",
    "/assets/products/komet/cart/Cart_Receiver_1.webp",
    "/assets/products/komet/cart/Cart_Bundle_Essential.webp",
  ],
  Variants: [
    {
      key: "KOMET-TR",
      id: "variant_04",
      title: "KOMET-TR",
      price: 100,
      originalPrice: 111.0,
    },
    {
      key: "KOMET-RC",
      id: "variant_05",
      title: "KOMET-RC",
      price: 100.0,
      originalPrice: 0.0,
    },
    {
      key: "Basic",
      id: "variant_01",
      title: "Basic",
      price: 199.99,
      originalPrice: 249.99,
    },
    {
      key: "Essential",
      id: "variant_02",
      title: "Essential",
      price: 299.99,
      originalPrice: 370.0,
    },
    {
      key: "Ultimate",
      id: "variant_03",
      title: "Ultimate",
      price: 399.99,
      originalPrice: 499.99,
    },
  ],
};

const CABLES = [
  {
    key: "Type-C",
    variantId: "cable_variant",
    img: "/assets/products/komet/cart/Cart_Cable_USB_Type-C.webp",
    name: "USB Type-C to Type-C",
    sku: "CBL_USB_C_C",
  },
  {
    key: "Mini-B (5 Pin)",
    variantId: "cable_variant",
    img: "/assets/products/komet/cart/Cart_Cable_USB_Mini-B_5-Pin.webp",
    name: "USB Type-C to Mini-B (5 Pin)",
    sku: "CBL_USB_C_MINIB5",
  },
  {
    key: "Mini-B (8 Pin)",
    variantId: "cable_variant",
    img: "/assets/products/komet/cart/Cart_Cable_USB_Mini-B_8-Pin.webp",
    name: "USB Type-C to Mini-B (8 Pin)",
    sku: "CBL_USB_C_MINIB8",
  },
  {
    key: "Micro-B",
    variantId: "cable_variant",
    img: "/assets/products/komet/cart/Cart_Cable_USB_Micro-B.webp",
    name: "USB Type-C to Micro-B",
    sku: "CBL_USB_C_MICROB",
  },
  {
    key: "3.0 Micro-B",
    variantId: "cable_variant",
    img: "/assets/products/komet/cart/Cart_Cable_USB3.0_Micro-B.webp",
    name: "USB Type-C to 3.0 Micro-B",
    sku: "CBL_USB_C_3MICROB",
  },
];

// Sub-images for each product
const PRODUCT_SUBIMAGES = {
  "KOMET-TR": [
    "/assets/products/komet/cart/Cart_Trigger_2.webp",
    "/assets/products/komet/cart/Cart_Trigger_3.webp",
  ],
  "KOMET-RC": [
    "/assets/products/komet/cart/Cart_Receiver_2.webp",
    "/assets/products/komet/cart/Cart_Receiver_3.webp",
  ],
  Basic: [],
  Essential: [],
  Ultimate: [],
};

// Package contents for each product
const PACKAGE_CONTENTS = {
  "KOMET-TR": [
    { quantity: 1, item: "KOMET Camera Trigger" },
    { quantity: 1, item: "Type-C USB Camera Cable (Free)" },
    { quantity: 1, item: "USB Charging Cable" },
  ],
  "KOMET-RC": [
    { quantity: 1, item: "KOMET Flash Receiver" },
    { quantity: 1, item: "PC-Sync Cable" },
  ],
  Basic: [
    { quantity: 1, item: "KOMET Camera Trigger" },
    { quantity: 1, item: "KOMET Flash Receiver" },
    { quantity: 1, item: "PC-Sync Cable" },
    { quantity: 1, item: "Type-C USB Camera Cable (Free)" },
    { quantity: 1, item: "USB Charging Cable" },
  ],
  Essential: [
    { quantity: 1, item: "KOMET Camera Trigger" },
    { quantity: 2, item: "KOMET Flash Receiver" },
    { quantity: 2, item: "PC-Sync Cable" },
    { quantity: 1, item: "Type-C USB Camera Cable (Free)" },
    { quantity: 1, item: "USB Charging Cable" },
  ],
  Ultimate: [
    { quantity: 1, item: "KOMET Camera Trigger" },
    { quantity: 4, item: "KOMET Flash Receiver" },
    { quantity: 4, item: "PC-Sync Cable" },
    { quantity: 1, item: "Type-C USB Camera Cable (Free)" },
    { quantity: 1, item: "USB Charging Cable" },
  ],
};

// Transform camera data for modal
const cameraBrands = Object.values(rawCameraData).map((entry) => ({
  brand: entry.manufacturer,
  models: entry.device.map((d) => ({
    model: d.model,
    name: d.name,
    cables: [d.cable?.usb].filter(Boolean),
  })),
}));

function transformCameraCompatibility(rawData) {
  const compatibility = {};

  for (const key in rawData) {
    const entry = rawData[key];
    const brand = entry.manufacturer || "Unknown";

    if (!compatibility[brand]) {
      compatibility[brand] = {};
    }

    entry.device.forEach((device) => {
      let model;
      // Extract the display name from the full name, removing brand repetition
      model = device.name || device.model || "Unknown Model";
      
      // Remove brand name from the beginning if it's repeated
      if (model && brand) {
        // Handle different formats of brand repetition
        const brandPatterns = [
          new RegExp(`^${brand}\\s*-\\s*`, 'i'), // "Canon - "
          new RegExp(`^${brand}\\s+`, 'i'),     // "Canon "
        ];
        
        for (const pattern of brandPatterns) {
          if (pattern.test(model)) {
            model = model.replace(pattern, '').trim();
            break;
          }
        }
      }

      compatibility[brand][model] = {
        "USB Cable": device.cable?.usb || "???",
        "Shutter Cable": device.cable?.shutter || "",
        Compatibility: {
          ...device.ability,
        },
      };
    });
  }

  return compatibility;
}

const CAMERA_COMPATIBILITY = transformCameraCompatibility(rawCameraData);

// Add this before the Komet component
const PRODUCT_KEYS = ["KOMET-TR", "KOMET-RC", "Basic", "Essential", "Ultimate"];

function ProductPageInner() {
  const [selectedProduct, setSelectedProduct] = useState("KOMET-TR");
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [currentImage, setCurrentImage] = useState(
    PRODUCT_DATA.Images["KOMET-TR"]
  );
  const [isCameraModalOpen, setIsCameraModalOpen] = useState(false);
  const [selectedBrand, setSelectedBrand] = useState("");
  const [selectedModel, setSelectedModel] = useState("");
  const [isImageEnlarged, setIsImageEnlarged] = useState(false);
  const [isShippingOpen, setIsShippingOpen] = useState(false);
  const [isCableCollapseOpen, setIsCableCollapseOpen] = useState(true);

  // Modified state for all product data
  const [allProductData, setAllProductData] = useState({});
  const [allCableData, setAllCableData] = useState({});
  const [isInitialLoading, setIsInitialLoading] = useState(true);

  // Newsletter modal state
  const [showNewsletterModal, setShowNewsletterModal] = useState(false);

  // Refs for parallax effect
  const heroRef = useRef(null);

  // Get scroll progress for parallax
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Add inertia/lag effect for floating animation
  const laggedProgress = useSpring(heroScroll, {
    stiffness: 60,
    damping: 20,
    mass: 1,
  });

  // Floating effect for hero image
  const floatDistance = 100; // Smaller distance for subtle floating
  const heroY = useTransform(laggedProgress, [0, 1], [0, -floatDistance]);

  // Unlock text parallax (keep this)
  const unlockOpacity = useTransform(heroScroll, [0.2, 0.4], [0, 1]);
  const unlockY = useTransform(heroScroll, [0.2, 0.4], [40, 0]);
  
  // For tablet: show immediately (no scroll dependency)
  const [isTablet, setIsTablet] = useState(false);
  
  useEffect(() => {
    const checkTablet = () => {
      setIsTablet(window.innerWidth >= 1000 && window.innerWidth < 1300);
    };
    
    checkTablet();
    window.addEventListener('resize', checkTablet);
    return () => window.removeEventListener('resize', checkTablet);
  }, []);

  const { addToCart, setIsCartOpen } = useCart();
  const [isAddingToCart, setIsAddingToCart] = useState(false);

  // Mouse position handler
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [hoveredSide, setHoveredSide] = useState(null); // 'left' or 'right' or null
  const imageContainerRef = useRef(null);

  // Mouse position handler
  const handleMouseMove = (event) => {
    if (!imageContainerRef.current) return;

    const rect = imageContainerRef.current.getBoundingClientRect();
    const x = event.clientX - rect.left;

    // Simplify hover side detection - only care about left/right half
    setHoveredSide(x < rect.width / 2 ? "left" : "right");

    // Update button position using CSS custom properties instead of state
    imageContainerRef.current.style.setProperty("--mouse-x", `${x}px`);
    imageContainerRef.current.style.setProperty(
      "--mouse-y",
      `${event.clientY - rect.top}px`
    );
  };

  const handleMouseLeave = () => {
    setHoveredSide(null);
  };

  // Helper: localStorage cache with expiry
  function setLocalStorageWithExpiry(key, value, ttlMs) {
    const now = new Date();
    const item = {
      value,
      expiry: now.getTime() + ttlMs,
    };
    localStorage.setItem(key, JSON.stringify(item));
  }

  function getLocalStorageWithExpiry(key) {
    const itemStr = localStorage.getItem(key);
    if (!itemStr) return null;
    try {
      const item = JSON.parse(itemStr);
      if (!item.expiry || !item.value) return null;
      const now = new Date();
      if (now.getTime() > item.expiry) {
        localStorage.removeItem(key);
        return null;
      }
      return item.value;
    } catch {
      return null;
    }
  }

  // Load all product data once on component mount
  useEffect(() => {
    const fetchAllData = async () => {
      setIsInitialLoading(true);
      try {
        // Try to load from localStorage first
        const cachedProductData = getLocalStorageWithExpiry(
          "komet_allProductData"
        );
        const cachedCableData = getLocalStorageWithExpiry("komet_allCableData");
        if (cachedProductData && cachedCableData) {
          setAllProductData(cachedProductData);
          setAllCableData(cachedCableData);
          setIsInitialLoading(false);
          return;
        }
        // Fetch all product data at once
        const { data: productResult, error: productError } = await supabase
          .from("products")
          .select("name, price, MSRP, discount, stock, sku")
          .in("name", [
            "KOMET-TR",
            "KOMET-RC",
            "KOMET BASIC",
            "KOMET Essential",
            "KOMET-Ultimate",
          ]);

        if (productError) {
          console.error("Error fetching product data:", productError);
          return;
        }

        // Fetch all cable data
        const { data: cableResult, error: cableError } = await supabase
          .from("products")
          .select("name, price, discount, stock, sku")
          .ilike("name", "USB Cable%");

        if (cableError) {
          console.error("Error fetching cable data:", cableError);
          return;
        }

        // Transform product data into a map
        const productMap = {};
        productResult?.forEach((product) => {
          const key = getProductKeyFromName(product.name);
          if (key) {
            productMap[key] = product;
          }
        });

        // Transform cable data into a map
        const cableMap = {};
        cableResult?.forEach((cable) => {
          cableMap[cable.sku] = {
            price: cable.price,
            discount: cable.discount,
            stock: cable.stock,
            sku: cable.sku,
          };
        });

        // Cache in localStorage for 1 hour
        setLocalStorageWithExpiry(
          "komet_allProductData",
          productMap,
          60 * 60 * 1000
        );
        setLocalStorageWithExpiry(
          "komet_allCableData",
          cableMap,
          60 * 60 * 1000
        );

        setAllProductData(productMap);
        setAllCableData(cableMap);
      } catch (error) {
        console.error("Failed to fetch data:", error);
      } finally {
        setIsInitialLoading(false);
      }
    };

    fetchAllData();
  }, []); // Only run once on mount

  // Helper function to get product key from database name
  const getProductKeyFromName = (dbName) => {
    const nameMap = {
      "KOMET-TR": "KOMET-TR",
      "KOMET-RC": "KOMET-RC",
      "KOMET BASIC": "Basic",
      "KOMET Essential": "Essential",
      "KOMET-Ultimate": "Ultimate",
    };
    return nameMap[dbName];
  };

  // Modified getCurrentProductInfo to use local state
  const getCurrentProductInfo = () => {
    if (isInitialLoading) {
      return {
        price: 0,
        originalPrice: 0,
        discount: 0,
        sku: "",
      };
    }

    const productData = allProductData[selectedProduct];

    if (productData) {
      return {
        price: productData.price || 0,
        originalPrice: productData.MSRP || 0,
        discount: productData.discount || 0,
        sku: productData.sku || "",
      };
    }

    // Fallback to static data
    const variant = PRODUCT_DATA.Variants.find(
      (v) => v.key === selectedProduct
    );
    return {
      price: variant?.price || 0,
      originalPrice: variant?.originalPrice || 0,
      discount: variant
        ? Math.round(
            ((variant.originalPrice - variant.price) / variant.originalPrice) *
              100
          )
        : 0,
      sku: "",
    };
  };

  // Handle newsletter modal display logic
  useEffect(() => {
    // Set a flag to prevent multiple triggers
    let modalTriggered = false;

    // Don't setup scroll detection if modal is already showing
    if (showNewsletterModal) {
      return;
    }

    // Skip if user is already subscribed
    const isSubscribed =
      localStorage.getItem("newsletter_subscribed") === "true";
    if (isSubscribed) {
      return;
    }

    // Check if user has seen the modal recently
    const hasSeenModal = localStorage.getItem("newsletter_modal_seen");
    const lastSeenTime = localStorage.getItem("newsletter_modal_timestamp");
    const currentTime = new Date().getTime();
    const sevenDays = 7 * 24 * 60 * 60 * 1000;

    if (hasSeenModal && lastSeenTime) {
      const timeDiff = currentTime - parseInt(lastSeenTime, 10);
      if (timeDiff < sevenDays) {
        // User has seen the modal within the last 7 days
        return;
      }
    }

    console.log("Setting up newsletter scroll detection");

    // Simple scroll handler
    const handleScroll = () => {
      if (modalTriggered) return;

      // Total scrollable height
      const scrollHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      // Current scroll position
      const scrollPosition = window.scrollY;
      // Percentage scrolled
      const scrollPercentage = (scrollPosition / scrollHeight) * 100;

      // Show modal when user has scrolled 30% of the page
      if (scrollPercentage > 30) {
        console.log("Scroll threshold reached, showing modal");
        modalTriggered = true;
        setShowNewsletterModal(true);

        // Record that user has seen the modal
        localStorage.setItem("newsletter_modal_seen", "true");
        localStorage.setItem(
          "newsletter_modal_timestamp",
          currentTime.toString()
        );

        // Clean up the event listener
        window.removeEventListener("scroll", handleScroll);
      }
    };

    // Add scroll listener
    window.addEventListener("scroll", handleScroll);

    // Check if already scrolled
    handleScroll();

    // Cleanup
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [showNewsletterModal]);

  // Handle newsletter modal close
  const handleNewsletterClose = () => {
    setShowNewsletterModal(false);
  };

  // Handle newsletter subscription success
  const handleSubscriptionSuccess = () => {
    setShowNewsletterModal(false);
    localStorage.setItem("newsletter_subscribed", "true");
  };

  useEffect(() => {
    captureUTMParams();
    if (!localStorage.getItem("visit_tracked")) {
      trackEvent("visit");
      localStorage.setItem("visit_tracked", "true");
    }
  }, []);

  useEffect(() => {
    setCurrentImage(PRODUCT_DATA.Images[selectedProduct]);
    setSelectedImageIndex(0);
  }, [selectedProduct]);

  // Subimages for the selected product
  const subImages = PRODUCT_SUBIMAGES[selectedProduct] || [];
  // Package contents for the selected product
  const packageContents = PACKAGE_CONTENTS[selectedProduct] || [];

  useEffect(() => {
    console.log("selectedBrand", selectedBrand);
    console.log("selectedModel", selectedModel);
    console.log("CAMERA_COMPATIBILITY", CAMERA_COMPATIBILITY);
  }, [selectedBrand, selectedModel]);

  // Cable filtering logic
  const compatibleCables = (() => {
    if (
      selectedBrand &&
      selectedModel &&
      CAMERA_COMPATIBILITY[selectedBrand]?.[selectedModel]
    ) {
      const cameraData = CAMERA_COMPATIBILITY[selectedBrand][selectedModel];
      const usbCable = cameraData["USB Cable"];

      console.log("Selected Camera:", selectedBrand, selectedModel);
      console.log("Camera USB Cable Data:", usbCable);
      console.log(
        "Available Cables:",
        CABLES.map((c) => c.key)
      );

      // Helper function to standardize cable names for comparison
      const standardizeCableName = (name) => {
        if (!name) return "";

        // Remove all spaces and convert to lowercase
        const normalized = name.toLowerCase().replace(/[^a-z0-9.]/g, "");
        console.log("Normalizing cable name:", name, "→", normalized);

        // Handle special cases
        const cableMap = {
          microb: "microb",
          minib5pin: "minib5pin",
          minib8pin: "minib8pin",
          "30microb": "30microb",
          typec: "typec",
        };

        // Check if we have a direct mapping
        for (const [key, value] of Object.entries(cableMap)) {
          if (normalized.includes(key) && normalized != "3.0microb") {
            console.log(
              `Found mapping for ${normalized}: ${value}----------${key}`
            );
            return value;
          } else if (normalized == "3.0microb") {
            console.log(
              `Found mapping for ${normalized}: ${value}----------${key}`
            );
            return "30microb";
          }
        }

        console.log("No mapping found, using normalized:", normalized);
        return normalized;
      };

      const getCableKey = (cable) => {
        const key = cable.key.toLowerCase();
        if (key.includes("3.0") || key.includes("30")) return "30microb";
        if (key.includes("micro")) return "microb";
        if (key.includes("mini") && key.includes("5")) return "minib5pin";
        if (key.includes("mini") && key.includes("8")) return "minib8pin";
        if (key.includes("type") && key.includes("c")) return "typec";
        return key;
      };

      if (Array.isArray(usbCable)) {
        const filtered = CABLES.filter((cable) => {
          const standardizedCableKey = getCableKey(cable);
          const matches = usbCable.some((uc) => {
            const standardizedUC = standardizeCableName(uc);
            const isMatch = standardizedUC === standardizedCableKey;
            console.log(
              `Comparing ${standardizedUC} with ${standardizedCableKey}: ${isMatch}`
            );
            return isMatch;
          });
          return matches;
        });
        console.log(
          "Filtered cables:",
          filtered.map((c) => c.key)
        );
        return filtered;
      } else if (typeof usbCable === "string" && usbCable.trim() !== "") {
        const standardizedInput = standardizeCableName(usbCable);
        const filtered = CABLES.filter((cable) => {
          const standardizedCableKey = getCableKey(cable);
          const isMatch = standardizedInput === standardizedCableKey;
          console.log(
            `Comparing ${standardizedInput} with ${standardizedCableKey}: ${isMatch}`
          );
          return isMatch;
        });
        console.log(
          "Filtered cables:",
          filtered.map((c) => c.key)
        );
        return filtered;
      }
      return CABLES;
    }
    return CABLES;
  })();

  // Update cable handling to use local state
  const handleAddCable = async (cable) => {
    if (!cable.variantId) {
      toast.error("Cable product not available.");
      return;
    }
    try {
      setIsAddingToCart(true);

      // Use local state instead of accessing cableData directly
      const currentCableData = allCableData[cable.sku] || {
        price: 10,
        discount: 0,
        stock: 10,
        sku: cable.sku,
      };

      const originalPrice =
        currentCableData.discount > 0
          ? currentCableData.price / (1 - currentCableData.discount / 100)
          : currentCableData.price;

      const uniqueId = `cable_${cable.key}_${Date.now()}`;

      const metadata = {
        type: cable.key,
        cable_name: cable.name,
        brand: selectedBrand || "",
        model: selectedModel || "",
        id: uniqueId,
        price: currentCableData.price,
        originalPrice: Math.round(originalPrice * 100) / 100,
        discount: currentCableData.discount,
        sku: currentCableData.sku,
        stock: currentCableData.stock,
      };

      const success = await addToCart(cable.variantId, 1, metadata);
      if (success) {
        setIsCartOpen(true);
      }
    } catch (error) {
      console.error("Add cable to cart error:", error);
      toast.error("Failed to add cable to cart");
    } finally {
      setIsAddingToCart(false);
    }
  };

  // Add to cart handler: only add the selected product (no cables), using id
  const handleAddToCart = async () => {
    try {
      setIsAddingToCart(true);
      const selectedVariant = PRODUCT_DATA.Variants.find(
        (variant) => variant.key === selectedProduct
      );
      if (!selectedVariant || !selectedVariant.id) {
        toast.error("Unknown bundle variant");
        return;
      }

      // Get the current product info from Supabase (or fallback to static)
      const currentProductInfo = getCurrentProductInfo();

      // Create metadata with the correct price from Supabase
      const metadata = {
        price: currentProductInfo.price,
        originalPrice: currentProductInfo.originalPrice,
        discount: currentProductInfo.discount,
        sku: currentProductInfo.sku,
      };

      const success = await addToCart(selectedVariant.id, 1, metadata);
      if (success) {
        setIsCartOpen(true);
      } else {
        toast.error("Failed to add to cart");
      }
    } catch (error) {
      console.error("Add to cart error:", error);
      toast.error("Failed to add to cart");
    } finally {
      setIsAddingToCart(false);
    }
  };

  // Enlarged image modal
  const EnlargedImageModal = () => {
    if (!isImageEnlarged) return null;
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/90"
        onClick={() => setIsImageEnlarged(false)}
      >
        <div className="relative w-full h-full max-w-[90vw] max-h-[90vh] flex items-center justify-center">
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.9 }}
            className="relative w-full h-full"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={currentImage}
              alt={PRODUCT_DATA.Name}
              fill
              className="object-contain"
              priority
              unoptimized
            />
          </motion.div>
          <button
            onClick={() => setIsImageEnlarged(false)}
            className="absolute flex items-center justify-center w-10 h-10 text-white rounded-full top-4 right-4 bg-black/50 hover:bg-black/70 backdrop-blur-sm"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
      </motion.div>
    );
  };

  const productInfo = getCurrentProductInfo();

  // Price section component
  const PriceSection = () => {
    if (isInitialLoading) {
      return (
        <motion.div
          className="flex items-center gap-5 space-x-2 mb-2 h-[40px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="h-8 w-24 bg-gray-700/50 rounded-full animate-pulse" />
          <div className="h-8 w-24 bg-gray-700/50 rounded-full animate-pulse" />
          <div className="h-8 w-32 bg-gray-700/50 rounded-full animate-pulse" />
        </motion.div>
      );
    }

    return (
      <motion.div
        key={`price-${selectedProduct}-${productInfo.price}`}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="flex max-sm:justify-center items-center gap-5 max-sm:gap-2 space-x-2 mb-2"
      >
        <motion.span
          className="text-p1 max-sm:text-p2 font-bold text-[#4299ff]"
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          ${productInfo.price.toFixed(2)}
        </motion.span>
        {productInfo.originalPrice > productInfo.price && (
          <motion.span
            className="text-p1 max-sm:text-p2 text-[#7B8A99] line-through"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            ${productInfo.originalPrice.toFixed(2)}
          </motion.span>
        )}
        {productInfo.discount > 0 && (
          <motion.span
            className="px-2 py-1 text-p2 max-sm:text-p4 max-sm:px-1 max-sm:py-[2px] font-semibold text-black bg-[#F6D94C] rounded-full"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.2 }}
          >
            Save {productInfo.discount}%
          </motion.span>
        )}
      </motion.div>
    );
  };

  const [logoLoaded, setLogoLoaded] = useState(false);
  const [heroLoaded, setHeroLoaded] = useState(false);

  // Add a container variant for staggered animation
  const heroStagger = {
    visible: {
      transition: {
        staggerChildren: 0.25,
        delayChildren: 0.2,
      },
    },
    hidden: {},
  };

  return (
    <main className="min-h-screen pt-0 bg-black">
      {/* Newsletter modal */}
      <NewsletterModal
        forceShow={showNewsletterModal}
        onClose={handleNewsletterClose}
        onSubscribe={handleSubscriptionSuccess}
      />

      {/* Debug buttons (only in development) */}
      {process.env.NODE_ENV === "development" && (
        <div className="fixed bottom-4 right-4 z-40 flex flex-col gap-2">
          <button
            onClick={() => setShowNewsletterModal(true)}
            className="bg-blue-500/80 text-white text-xs px-3 py-1 rounded-full"
          >
            Show Newsletter
          </button>

          <button
            onClick={() => {
              localStorage.removeItem("newsletter_modal_seen");
              localStorage.removeItem("newsletter_modal_timestamp");
              localStorage.removeItem("newsletter_subscribed");
              window.location.reload();
            }}
            className="bg-red-500/80 text-white text-xs px-3 py-1 rounded-full"
          >
            Reset Newsletter
          </button>
        </div>
      )}

      {/* Scroll progress indicator (development only) */}
      {process.env.NODE_ENV === "development" && (
        <div className="fixed top-0 left-0 w-full h-1 bg-gray-800 z-30">
          <div
            className="h-full bg-blue-500"
            style={{
              width:
                typeof window !== "undefined"
                  ? `${
                      (window.scrollY /
                        (document.documentElement.scrollHeight -
                          window.innerHeight)) *
                      100
                    }%`
                  : "0%",
            }}
          ></div>
        </div>
      )}

      {/* NEW HERO SECTION */}
      <section
        ref={heroRef}
        className="relative lg:mt-[150px] mt-[70px] md:mt-[100px] flex flex-col max-w-[1800px] mx-auto items-center justify-center w-full min-h-[100vh] bg-black overflow-hidden px-4 sm:px-8 md:px-12 lg:px-40"
        style={{ paddingTop: 0, paddingBottom: 0 }}
      >
        <div className="flex flex-col z-0 lg:flex-row items-center justify-between w-full min-h-[80vh] lg:min-h-[60vh] gap-8 md:gap-0 md:mt-[-80px] lg:mt-[-20px] md:mb[-20px] xl:pt-0 xl:mt-0 xl:mb-0 xl:min-h-[80vh]">
          {/* Left: Hero Image with Floating Effect */}
          <div className="flex-1 flex items-center justify-center relative min-w-[280px] sm:min-w-[320px] lg:min-w-[365px] xl:min-w-[650px] max-w-[1000px] w-full max-sm:max-h-[50vh] max-sm:h-[50vw] z-10">
            <motion.div
              style={{ y: heroY }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                ease: [0.16, 1, 0.3, 1],
                delay: 0.2,
              }}
              className="relative w-full mt-16 sm:mt-20 md:mt-0 h-[400px] sm:h-[480px] md:h-[520px] lg:h-[600px] flex items-center justify-center"
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
                },
              }}
            >
              {/* Desktop Image (lg and above) */}
              <Image
                src="/assets/products/komet/Hero_Desktop.webp"
                alt="KOMET Hero"
                fill
                className="scale-[2.5] xl:scale-[1.8] 2xl:scale-[1.78] w-full object-contain drop-shadow-2xl md:mt-[10px] xl:ml-[130px] ml-[120px] 2xl:ml-[210px] hidden lg:block"
                priority
                onLoadingComplete={() => setHeroLoaded(true)}
              />

              {/* Tablet Image (md to lg) */}
              <Image
                src="/assets/products/komet/Hero_Tablet.webp"
                alt="KOMET Hero"
                fill
                className="w-full object-contain drop-shadow-2xl hidden md:block lg:hidden mt-32 scale-[1.2]"
                priority
                onLoadingComplete={() => setHeroLoaded(true)}
              />

              {/* Mobile Image (below md) */}
              <Image
                src="/assets/products/komet/Hero_Mobile.webp"
                alt="KOMET Hero"
                fill
                className="w-full scale-[1.5] h-full object-contain drop-shadow-2xl block md:hidden mt-24"
                priority
                onLoadingComplete={() => setHeroLoaded(true)}
              />
            </motion.div>
          </div>

          {/* Right: KOMET Logo, Headline, Features - Initial Fade In */}
          <motion.div
            variants={heroStagger}
            initial="hidden"
            animate="visible"
            className="flex-1 max-w-[460px] sm:max-w-[620px] z-50 flex flex-col pt-24 lg:pt-0 items-center lg:items-end justify-center mt-40 sm:mt-48 lg:mt-4 xl:mt-0 gap-3 sm:gap-4 md:gap-6 lg:ml-[50px] xl:ml-[30px] xl:mr-0"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: logoLoaded ? 1 : 0, y: logoLoaded ? 0 : 20 }}
              transition={{
                duration: 0.8,
                ease: [0.16, 1, 0.3, 1],
                delay: 0.1,
              }}
              className="flex items-center gap-3 mb-2"
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
                },
              }}
            >
              <Image
                src="/assets/products/komet/Hero_Logo.webp"
                alt="KOMET Logo"
                width={250}
                height={80}
                className="w-[200px] sm:w-[220px] md:w-[250px] max-sm:mt-[-30px]"
                priority
                quality={100}
                onLoadingComplete={() => setLogoLoaded(true)}
              />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                ease: [0.16, 1, 0.3, 1],
                delay: 0.2,
              }}
              className="text-hd3 sm:text-hd2 font-extrabold leading-tight text-center lg:text-end mb-2"
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
                },
              }}
            >
              <span
                className="block transform-gpu"
                style={{
                  background:
                    "linear-gradient(180deg, #edeff0 0%, #959fa5 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  color: "transparent",
                }}
              >
                CAPTURE THE
              </span>
              <span
                className="block italic transform-gpu"
                style={{
                  background:
                    "linear-gradient(180deg, #edeff0 0%, #959fa5 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  color: "transparent",
                }}
              >
                UNFORGETTABLE
              </span>
            </motion.h1>

            <motion.ul
              initial="hidden"
              animate="visible"
              variants={{
                visible: {
                  transition: {
                    staggerChildren: 0.18,
                    delayChildren: 0.5,
                  },
                },
                hidden: {},
              }}
              className="flex flex-col gap-4 mt-2"
            >
              {[
                {
                  src: "/assets/products/komet/Hero_Icon_Remote.webp",
                  alt: "Smart Camera Remote",
                },
                {
                  src: "/assets/products/komet/Hero_Icon_Timelapse.webp",
                  alt: "Holy-Grail Timelapse",
                },
                {
                  src: "/assets/products/komet/Hero_Icon_HighSpeed.webp",
                  alt: "High-Speed Capture",
                },
                {
                  src: "/assets/products/komet/Hero_Icon_Flash.webp",
                  alt: "Wireless Flash Trigger",
                },
                {
                  src: "/assets/products/komet/Hero_Icon_File.webp",
                  alt: "On-The-Go File Manager",
                },
              ].map((item, index) => (
                <motion.li
                  key={item.alt}
                  variants={{
                    hidden: { opacity: 0, x: -20 },
                    visible: {
                      opacity: 1,
                      x: 0,
                      transition: {
                        duration: 0.5,
                        ease: [0.16, 1, 0.3, 1],
                      },
                    },
                  }}
                  className="flex items-center gap-3 text-lg text-[#eaf6ff] font-semibold"
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={36}
                    height={36}
                    className="object-contain w-[350px] max-sm:w-[280px]"
                    unoptimized
                    priority
                  />
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        </div>


        {/* Unlock Section: Keep the scroll-based animation */}
        <motion.div
          className={`relative flex flex-col items-center w-full max-w-[1200px] max-sm:mt-[50px] ${isTablet ? 'mt-[50px]' : 'mt-[30px] lg:mt-[70px] xl:mt-[170px]'}`}
          style={isTablet ? {} : { opacity: unlockOpacity, y: unlockY }}
          initial={isTablet ? { opacity: 0, y: 20 } : {}}
          animate={isTablet ? { opacity: 1, y: 0 } : {}}
          transition={isTablet ? { duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.3 } : {}}
        >
          <h2
          className="text-hd2 font-extrabold text-center mb-2 italic"
          style={{
            background: "linear-gradient(180deg, #edeff0 0%, #959fa5 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            color: "transparent",
          }}
          >
            Unlock Your Creative Potential
          </h2>
          <p className="text-p2 text-[#b2c2d6] text-center font-medium max-w-[1000px]">
            KOMET is a powerful camera companion that mounts to your hot shoe
            and connects via USB. Easily control it using the built-in
            touchscreen or the mobile app. Whether you&apos;re a pro or just picked
            up your first camera,{" "}
            <span className="font-bold text-white">
              KOMET takes your phot_ography above and beyond.
            </span>
          </p>
        </motion.div>
        <Image
          src="/assets/Icon_Lumionix-Bar.png"
          alt="Lumionix Bar Icon"
          width={24}
          height={24}
          className="object-contain mb-12 mt-12"
          priority
          unoptimized
        />
      </section>

      {/* NEW PRODUCT SECTION */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-[1460px] rounded-[35px] mx-auto mt-0 mb-16 max-sm:mb-0 px-2 sm:px-4 pb-4 flex flex-col md:flex-row gap-4 justify-start items-start"
        style={{
          background:
            "transparent linear-gradient(180deg, #0D0D0D 0%, #0C1012 100%) 0% 0% no-repeat padding-box",
        }}
      >
        {/* Left: Product Image and Thumbnails */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-full md:w-[45%] flex flex-col items-center"
        >
          <div className="w-full">
            <div
              ref={imageContainerRef}
              className="relative w-full aspect-square flex items-center justify-center"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{
                "--mouse-x": "0px",
                "--mouse-y": "0px",
              }}
            >
              {/* Navigation buttons */}
              {[PRODUCT_DATA.Images[selectedProduct], ...subImages].length >
                1 && (
                <>
                  {/* Left button */}
                  {hoveredSide === "left" && (
                    <button
                      onClick={() => {
                        const images = [
                          PRODUCT_DATA.Images[selectedProduct],
                          ...subImages,
                        ];
                        const newIndex =
                          (selectedImageIndex - 1 + images.length) %
                          images.length;
                        setCurrentImage(images[newIndex]);
                        setSelectedImageIndex(newIndex);
                      }}
                      className="absolute w-10 h-10 flex items-center justify-center rounded-full bg-gray-700/80 text-white shadow-lg hover:bg-gray-600 transition-colors duration-200 z-20 cursor-pointer transform-gpu"
                      style={{
                        left: "calc(min(max(20px, var(--mouse-x) - 20px), 50% - 40px))",
                        top: "calc(min(max(20px, var(--mouse-y) - 20px), 100% - 40px))",
                        transform: "translate3d(0,0,0)",
                        willChange: "left, top",
                      }}
                      aria-label="Previous image"
                    >
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="pointer-events-none"
                      >
                        <path
                          d="M15 19L8 12L15 5"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  )}

                  {/* Right button */}
                  {hoveredSide === "right" && (
                    <button
                      onClick={() => {
                        const images = [
                          PRODUCT_DATA.Images[selectedProduct],
                          ...subImages,
                        ];
                        const newIndex =
                          (selectedImageIndex + 1) % images.length;
                        setCurrentImage(images[newIndex]);
                        setSelectedImageIndex(newIndex);
                      }}
                      className="absolute w-10 h-10 flex items-center justify-center rounded-full bg-gray-700/80 text-white shadow-lg hover:bg-gray-600 transition-colors duration-200 z-20 cursor-pointer transform-gpu"
                      style={{
                        left: "calc(max(47%, min(var(--mouse-x) - 20px, 100% - 40px)))",
                        top: "calc(min(max(20px, var(--mouse-y) - 20px), 100% - 40px))",
                        transform: "translate3d(0,0,0)",
                        willChange: "left, top",
                      }}
                      aria-label="Next image"
                    >
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="pointer-events-none"
                      >
                        <path
                          d="M9 5L16 12L9 19"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  )}
                </>
              )}

              {/* Main image */}

              <motion.div
                key={currentImage}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.6 }}
                className="absolute inset-0 flex items-center justify-center z-10"
              >
                <Image
                  src={currentImage}
                  alt={PRODUCT_DATA.Name}
                  fill
                  className="object-contain p-8 cursor-zoom-in"
                  priority
                  unoptimized
                  onClick={() => setIsImageEnlarged(true)}
                />
              </motion.div>
            </div>
          </div>

          {/* Show subimages only if there are any */}
          {subImages.length > 0 && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="flex gap-3 mt-1"
            >
              {[PRODUCT_DATA.Images[selectedProduct], ...subImages].map(
                (img, idx) => (
                  <button
                    key={img}
                    onClick={() => {
                      setCurrentImage(img);
                      setSelectedImageIndex(idx);
                    }}
                    className={`w-[80px] h-[80px] rounded-lg border ${
                      selectedImageIndex === idx
                        ? "border-[#4299ff]"
                        : "border-[#2A3744]"
                    } flex items-center justify-center`}
                  >
                    <Image
                      src={img}
                      alt={`thumb-${idx}`}
                      width={48}
                      height={48}
                      className="object-contain"
                      unoptimized
                    />
                  </button>
                )
              )}
            </motion.div>
          )}
        </motion.div>

        {/* Right: Product Info */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="w-full md:w-[55%] rounded-2xl p-6 flex flex-col gap-4"
        >
          <motion.div
            key={`package-${selectedProduct}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-hd3 max-sm:text-p1 mt-2 font-extrabold max-sm:text-center text-white mb-1">
              KOMET Camera Trigger
            </h2>
          </motion.div>

          {/* Price section with loading state */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <PriceSection />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="mb-4"
          >
            <span className="text-white text-p2 font-montserrat font-semibold">
              Select Device:
            </span>
            <div className="flex gap-2 mt-2 mb-6">
              <AnimatePresence mode="wait">
                {["KOMET-TR", "KOMET-RC"].map((product) => (
                  <motion.button
                    key={`device-${product}`}
                    onClick={() => setSelectedProduct(product)}
                    className={`px-4 py-1 w-[180px] h-[45px] border border-[#3e505b] rounded-lg font-semibold text-p2 ${
                      selectedProduct === product
                        ? "border-white  text-white"
                        : "text-[#ffffff]"
                    }`}
                    initial={{ opacity: 0.6, scale: 0.95 }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                      borderColor:
                        selectedProduct === product ? "white" : "#3e505b",
                    }}
                    transition={{ duration: 0.2 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {product}
                  </motion.button>
                ))}
              </AnimatePresence>
            </div>
            <span className="text-white text-p2 font-montserrat font-semibold">
              Save extra with bundle:
            </span>
            <div className="flex gap-2 mt-2">
              <AnimatePresence mode="wait">
                {["Basic", "Essential", "Ultimate"].map((bundle) => (
                  <motion.button
                    key={`bundle-${bundle}`}
                    onClick={() => setSelectedProduct(bundle)}
                    className={`px-4 py-1 w-[180px] h-[45px] rounded-lg border border-[#3e505b] font-semibold text-p2 ${
                      selectedProduct === bundle
                        ? "border-white text-white"
                        : " text-[#ffffff]"
                    }`}
                    initial={{ opacity: 0.6, scale: 0.95 }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                    }}
                    transition={{ duration: 0.2 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {bundle}
                  </motion.button>
                ))}
              </AnimatePresence>
            </div>
          </motion.div>

          <motion.hr
            className="border-[#2A3744] my-1"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.3 }}
          />

          {/* Package contents section */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`package-${selectedProduct}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="mb-1"
            >
              <button
                className="flex justify-between w-full px-2 items-center gap-2 text-white/80 text-p2 font-semibold"
                onClick={() => setIsShippingOpen((v) => !v)}
              >
                What&apos;s in the package?
                <motion.svg
                  width="18"
                  height="18"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  animate={{ rotate: isShippingOpen ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </motion.svg>
              </button>

              <AnimatePresence initial={false}>
                {isShippingOpen && (
                  <motion.ul
                    key="package-contents"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden mt-2 text-[#B0B8C1] font-montserrat text-p2 max-sm:text-p4 ml-2 list-disc list-inside"
                  >
                    {packageContents.map((item, idx) => (
                      <motion.li
                        key={`${item.item}-${idx}`}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: idx * 0.1 }}
                        className="font-semibold"
                      >
                        {item.quantity > 1 ? `${item.quantity} x ` : "1 x "}
                        {item.item}
                      </motion.li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </motion.div>
          </AnimatePresence>

          <motion.hr
            className="border-[#2A3744] my-1"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.3 }}
          />

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="flex gap-2 text-white text-p3 font-semibold mb-2"
          >
            <span className="inline-flex items-center font-montserrat justify-center w-6 h-6 max-sm:w-5 max-sm:h-5 min-w-5 min-h-5 rounded-full bg-[#F65C5C] text-black mr-2">
              <span className="font-bold text-p3">!</span>
            </span>
            Estimated Delivery: September 2025 - Limited Quantity
          </motion.div>
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.9 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleAddToCart}
            className="w-full py-2 rounded-lg bg-[#EAF6FF] text-[#101820] font-bold text-lg mt-2 mb-2 hover:bg-[#d4eaff] transition"
            disabled={isAddingToCart}
          >
            {isAddingToCart ? "Adding..." : "Add to Cart"}
          </motion.button>
          <hr className="border-[#2A3744] my-2" />
          {/* Collapsible Cable Section */}
          <div className="flex flex-col gap-2 text-p2">
            <div className="flex items-center justify-between w-full">
              <span className="text-white/80 font-semibold">
                Order additional USB Cable:
              </span>
              <button
                className="ml-2"
                onClick={() => setIsCableCollapseOpen((v) => !v)}
                type="button"
                aria-label="Toggle cable section"
              >
                <svg
                  width="22"
                  height="22"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  className={`transition-transform duration-300 ${
                    isCableCollapseOpen ? "rotate-180" : ""
                  }`}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
            </div>

            <AnimatePresence initial={false}>
              {isCableCollapseOpen && (
                <motion.div
                  key="cable-list"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
                  className="overflow-hidden"
                >
                  <div className="flex items-center justify-between w-full relative">
                    <div className="w-full flex flex-col xl:flex-row xl:items-center justify-between lg:justify-start gap-x-1">
                      <button
                        className="flex items-center gap-1 underline text-[#4299ff] font-normal md:font-semibold hover:underline"
                        onClick={() => setIsCameraModalOpen(true)}
                        type="button"
                      >
                        Select Camera{selectedBrand && selectedModel ? ":" : ""}
                      </button>

                      {selectedBrand && selectedModel ? (
                        <div className="hidden lg:block text-gray-400 rounded-full py-1 font-montserrat font-medium">
                           {selectedBrand}{" "}
                          {selectedModel == "EOS M50m2"
                            ? "EOS M50 II"
                            : selectedModel}
                        </div>
                      ) : null}

                      <div className="lg:hidden flex w-full gap-10">

                      {selectedBrand && selectedModel ? (
                        <div className="lg:bg-[#101820] text-gray-400 rounded-full py-1 text-sm lg:text-base font-montserrat font-normal lg:font-medium">
                          {selectedBrand}{" "}
                          {selectedModel == "EOS M50m2"
                            ? "EOS M50 II"
                            : selectedModel}
                        </div>
                      ) : null}

                        {/* {selectedBrand && selectedModel ? (
                      <button
                        className="flex items-center justify-center w-9 h-6 text-gray-400 hover:text-red-500 duration-300 transition-colors"
                        onClick={() => {
                          setSelectedBrand("");
                          setSelectedModel("");
                        }}
                        type="button"
                        aria-label="Reset camera selection"
                      >
                        <svg
                          width="16"
                          height="16"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M6 18L18 6M6 6l12 12"
                          />
                        </svg>
                      </button>
                        ) : null} */}
                      </div>
                    </div>
                    {selectedBrand && selectedModel ? (
                      <button
                        className="flex items-center justify-center w-6 h-6 text-gray-400 hover:text-white transition-colors absolute top-[3px] sm:top-[2px] lg:top-[6px] right-0"
                        onClick={() => {
                          setSelectedBrand("");
                          setSelectedModel("");
                        }}
                        type="button"
                        aria-label="Reset camera selection"
                      >
                        <svg
                          width="20"
                          height="20"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M6 18L18 6M6 6l12 12"
                          />
                        </svg>
                      </button>
                    ) : null}


                    <div>

                    </div>
                  </div>
                  <div className="flex flex-col gap-2 mt-2">
                    {compatibleCables.map((cable) => (
                      <div
                        key={cable.key}
                        className="flex items-center justify-between py-2"
                      >
                        <div className="flex items-center gap-3 w-full">
                          <div className="w-20 md:w-16 h-16 md:max-sm:w-14 md:max-sm:h-14 rounded-lg flex items-center justify-center border border-[#2A3744] shadow-md bg-[#181F29]">
                            <Image
                              src={cable.img}
                              alt={cable.name}
                              width={56}
                              height={56}
                              className="object-contain"
                              unoptimized
                            />
                          </div>
                          <div className="flex flex-col max-sm:hidden">
                            <span className="text-white font-semibold">
                              {cable.name}
                            </span>
                            <span className="text-[#4299ff] font-bold">
                              ${allCableData[cable.sku]?.price || 10}
                              {allCableData[cable.sku]?.discount > 0 && (
                                <span className="text-[#7B8A99] line-through ml-2">
                                  $
                                  {Math.round(
                                    (allCableData[cable.sku].price /
                                      (1 -
                                        allCableData[cable.sku].discount /
                                          100)) *
                                      100
                                  ) / 100}
                                </span>
                              )}
                            </span>
                            {allCableData[cable.sku]?.stock <= 5 && (
                              <span className="text-red-500 text-sm">
                                Only {allCableData[cable.sku].stock} left!
                              </span>
                            )}
                          </div>

                          {/* Mobile View */}
                          <div className="flex flex-col items-start sm:hidden w-full">
                            <div className="flex flex-col w-full relative">

                              <div>
                              <span className="text-white max-sm:text-p4 font-normal">
                              {cable.name}
                            </span>
                              </div>
                            
                           <div>
                           <span className="text-[#4299ff] max-sm:text-p4 font-bold">
                              ${allCableData[cable.sku]?.price || 10}
                              {allCableData[cable.sku]?.discount > 0 && (
                                <span className="text-[#7B8A99] line-through ml-2">
                                  $
                                  {Math.round(
                                    (allCableData[cable.sku].price /
                                      (1 -
                                        allCableData[cable.sku].discount /
                                          100)) *
                                      100
                                  ) / 100}
                                </span>
                              )}
                            </span>
                            {allCableData[cable.sku]?.stock <= 5 && (
                              <span className="text-red-500 text-sm">
                                Only {allCableData[cable.sku].stock} left!
                              </span>
                            )}

<button
                              className="w-16 absolute bottom-0 right-0 px-3 py-[2px] rounded-lg bg-[#EDEFF0] text-p4 text-[#030303] font-semibold hover:bg-[#d4eaff] transition"
                              onClick={() => handleAddCable(cable)}
                              disabled={isAddingToCart}
                            >
                              +Add
                            </button>
                           </div>
                            </div>
                            
                           
                          </div>

                          
                        </div>
                        <div className="flex items-center gap-2 max-sm:hidden">
                          <button
                            className="px-4 py-1 rounded-lg bg-[#EDEFF0] text-p3 text-[#030303] font-semibold hover:bg-[#d4eaff] transition"
                            onClick={() => handleAddCable(cable)}
                            disabled={isAddingToCart}
                          >
                            +Add
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            <hr className="border-[#2A3744] my-2" />
          </div>
        </motion.div>
      </motion.section>

      <EnlargedImageModal />

      <div className="relative overflow-hidden bg-gradient-to-br from-black via-black to-[#4299ff]/10">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-primary/20 rounded-full blur-[100px] animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[100px] animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-500/5 rounded-full blur-[120px] animate-pulse delay-500"></div>
        </div>
      </div>

      <ProductReview />
      <FreezeSection />
      <HighSpeedSection />
      <WirelessFlashSection />
      <FlashReceiverDetails />
      <TimeLapseSection />
      <TimeLapseContent />
      <RemoteControlSection />
      <NDFilterSection />
      <GalleryShareSection />
      <ContentSection />
      <FileManagerSection />
      <TechSpecsSection />
      <TestimonialsSection />

      <Footer paddingX={30} />

      <CameraSelectionModal
        isOpen={isCameraModalOpen}
        onClose={() => {
          setIsCameraModalOpen(false);
        }}
        onSelect={(brand, model) => {
          setSelectedBrand(brand);
          setSelectedModel(model);
          setIsCameraModalOpen(false);
        }}
        cameraCompatibility={CAMERA_COMPATIBILITY}
        selectedBrand={selectedBrand}
        selectedModel={selectedModel}
      />
    </main>
  );
}

export default function ProductPage() {
  return (
    <PageWrapper>
      <Suspense fallback={<div>Loading...</div>}>
        <ProductPageInner />
      </Suspense>
    </PageWrapper>
  );
}
