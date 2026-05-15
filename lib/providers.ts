export const PROVIDERS = [
  { 
    name: "Xfinity Internet", 
    speed: "Up to 1000 Mbps", 
    price: "$40.00/mo", 
    rating: 4.5, 
    features: ["Prepaid options available", "Bundle options", "WIFI equipment included"], 
    description: "Xfinity Internet provides powerful high-speed connectivity built for streaming, online gaming, remote work, and everyday online activities. With flexible internet plans, dependable WiFi coverage, and speeds optimized for multiple devices, Xfinity delivers a smooth, reliable, and seamless home internet experience.",
    slug: "xfinity", 
    domain: "xfinity.com",
    logoUrl: "/logos/xfinity.jpg",
    logoScale: "scale-125",
    plans: [
      {
        name: "300 MBPS INTERNET PLAN",
        price: "40",
        priceLabel: "$40 + tax/mo for 12 months",
        devices: "Connect 2–4 devices",
        features: [
          "Ideal for daily tasks like browsing, streaming, and video conferencing.",
          "No long-term contract needed.",
          "Receive a $10/month discount when you opt for automatic payments and paperless billing."
        ],
        phone: "tel:+18662541870"
      },
      {
        name: "500 MBPS INTERNET PLAN",
        price: "50",
        priceLabel: "$50 + tax/mo for 12 months",
        devices: "Connect 5–7 devices",
        features: [
          "Great for families, HD streaming, online gaming, video calls, and household usage.",
          "A 12-month agreement is required.",
          "Offers a $10/month discount when you choose automatic payments and paperless billing."
        ],
        phone: "tel:+18662541870"
      },
      {
        name: "1 GIG INTERNET PLAN",
        price: "60",
        priceLabel: "$60 + tax/mo for 12 months",
        devices: "Connect 10+ devices",
        features: [
          "Best for heavy internet users, online gamers, 4K streaming, smart homes, and households with multiple users.",
          "No long-term commitment required.",
          "Provides a $10/month discount with automatic payments and paperless billing."
        ],
        phone: "tel:+18662541870"
      }
    ]
  },
  { 
    name: "AT&T Fiber", 
    speed: "Up to 1000 Mbps", 
    price: "$40.00/mo", 
    rating: 4.6, 
    features: ["Reliable AT&T Fiber®", "No data caps", "WIFI equipment included"], 
    description: "Discover fast and reliable AT&T internet plans for your home, with select locations offering speeds up to 5 Gig. Experience strong Wi-Fi performance built for streaming, gaming, remote work, video conferencing, and seamless everyday online use.",
    slug: "att", 
    domain: "att.com",
    logoUrl: "/logos/at&t.jpg",
    logoScale: "scale-125",
    plans: [
      {
        name: "300 MBPS FIBER INTERNET",
        price: "40",
        priceLabel: "$40 + Taxes/Mo",
        devices: "Connect 2–4 devices",
        features: [
          "*with autopay and paperless billing",
          "Best for browsing, emails, social media, video calls, and light streaming.",
          "Support your smart home devices, ensuring they run reliably",
          "15x faster upload speeds than cable internet"
        ],
        phone: "tel:+18662541870"
      },
      {
        name: "500 MBPS FIBER INTERNET",
        price: "50",
        priceLabel: "$50 + Taxes/Mo",
        devices: "Connect 5–7 devices",
        features: [
          "*with autopay and paperless billing",
          "Great for families, HD streaming, online gaming, smart devices, and work-from-home use.",
          "Support your smart home devices, ensuring they run reliably",
          "15x faster upload speeds than cable internet"
        ],
        phone: "tel:+18662541870"
      },
      {
        name: "1 GIG FIBER INTERNET",
        price: "48",
        priceLabel: "$48 + Taxes & Fees/Mo For 12 Months",
        devices: "Connect 10+ devices",
        features: [
          "*with autopay and paperless billing",
          "Best for heavy internet users, 4K streaming, online gaming, smart homes, and multiple people using internet at the same time.",
          "Connect and control multiple smart devices with ease",
          "20x faster upload speeds than cable internet"
        ],
        phone: "tel:+18662541870"
      },
      {
        name: "AIR 300MBPS",
        price: "60",
        priceLabel: "$60 + Taxes & Fees/Mo For 12 Months",
        devices: "Connect 3–5 devices",
        features: [
          "*with autopay and paperless billing",
          "Wireless Internet. Great coverage. Get 5G speeds and enjoy seamless internet.",
          "Unleash the full potential of your smart home ecosystem",
          "25x faster upload speeds than cable internet"
        ],
        phone: "tel:+18662541870"
      }
    ]
  },
  { 
   name: "Frontier Communications", 
    speed: "Up to 2000 Mbps", 
    price: "$29.99/mo", 
    rating: 4.3, 
    features: ["100% Fiber connection", "No data caps", "Free eero router"], 
    description: "Explore Frontier internet plans available in your area, including high-speed fiber options with multi-gig speeds in select locations. Enjoy reliable connectivity designed for streaming, gaming, remote work, and multiple connected devices, with availability and features varying by address.",
    slug: "frontier", 
    domain: "frontier.com",
    logoUrl: "/logos/frontier.jpg",
    logoScale: "scale-125",
    plans: [
      {
        name: "FIBER 500 MBPS INTERNET",
        price: "29",
        priceLabel: "STARTING AROUND $29.99/MO",
        devices: "Connect 5–7 devices",
        features: [
          "Great for browsing, HD streaming, social media, video calls, online gaming, and everyday home internet usage.",
          "Consistent guaranteed pricing for 12 months",
          "Amazon eero 6+ router included",
          "No credit check"
        ],
        phone: "tel:+18662541870"
      },
      {
        name: "FIBER 1 GIG INTERNET",
        price: "49",
        priceLabel: "STARTING AROUND $49.99/MO",
        devices: "Connect 10+ devices",
        features: [
          "Best for families, work-from-home users, gaming, 4K streaming, and multiple connected devices.",
          "Consistent guaranteed pricing for 12 months",
          "Amazon eero 6+ router included",
          "No credit check"
        ],
        phone: "tel:+18662541870"
      },
      {
        name: "FIBER 2 GIG INTERNET",
        price: "64",
        priceLabel: "STARTING AROUND $64.99–$69.99/MO",
        devices: "Connect 15+ devices",
        features: [
          "Ideal for heavy internet users, smart homes, large households, content creators, and multiple users streaming or gaming at the same time.",
          "Consistent guaranteed pricing for 12 months",
          "Amazon eero 6+ router included",
          "No credit check"
        ],
        phone: "tel:+18662541870"
      }
    ]
  },
  { 
    name: "Optimum Internet", 
    speed: "Up to 1000 Mbps", 
    price: "$25.00/mo", 
    rating: 4.2, 
    features: ["Ultra-fast internet", "Mobile bundles", "No annual contracts"], 
    description: "Explore Optimum internet and bundle options available in your area, including fast fiber-powered connectivity, TV, and mobile services. Shop Internet Online helps you compare plans, speeds, pricing, and features to find the right option for your home, with availability and terms varying by location.",
    slug: "optimum", 
    domain: "optimum.com",
    logoUrl: "/logos/optimum.jpg",
    logoScale: "scale-90",
    plans: [
      {
        name: "300 Mbps Internet",
        price: "25",
        priceLabel: "$25 /mo Plus taxes, fees & other charges",
        devices: "Connect 2–4 devices",
        features: [
          "Best for browsing, emails, social media, video calls, and light streaming.",
          "Downloading large file & more"
        ],
        phone: "tel:+18662541870"
      },
      {
        name: "500 Mbps Internet",
        price: "35",
        priceLabel: "$35 /mo Plus taxes, fees & other charges",
        devices: "Connect 5–7 devices",
        features: [
          "Great for families, HD streaming, online gaming, remote work",
          "Multi-player gaming, stream 4K Ultra HD",
          "Work & learn from home for whole family"
        ],
        phone: "tel:+18662541870"
      },
      {
        name: "1 Gig Internet",
        price: "45",
        priceLabel: "$45 /mo Plus taxes, fees & other charges",
        devices: "Connect 10+ devices",
        features: [
          "Best for heavy internet users, 4K streaming, online gaming, smart homes, and multiple people using the internet at the same time.",
          "Power multiple devices in ultra-connected homes",
          "Heavy streaming, gaming & VR"
        ],
        phone: "tel:+18662541870"
      }
    ]
  },
  { 
    name: "EarthLink Fiber Internet", 
    speed: "Up to 1000 Mbps", 
    price: "$39.95/mo", 
    rating: 4.1, 
    features: ["No data caps", "No credit checks", "Extensive coverage"], 
    description: "EarthLink Fiber Internet delivers fast and dependable high-speed connectivity built for streaming, gaming, remote work, video conferencing, and everyday online activities. Explore available EarthLink Fiber plans and pricing through Shop Internet Online to find the right fit for your home.",
    slug: "earthlink", 
    domain: "earthlink.com",
    logoUrl: "/logos/earthlink.jpg",
    logoScale: "scale-125",
    plans: [
      {
        name: "100 MBPS FIBER INTERNET",
        price: "39.95",
        priceLabel: "Starting at $39.95/mo + taxes & fees",
        devices: "Connect 2–4 devices",
        features: [
          "Best for browsing, emails, social media, video calls, and light streaming."
        ],
        phone: "tel:+18662541870"
      },
      {
        name: "500 MBPS FIBER INTERNET",
        price: "49.95",
        priceLabel: "Starting at $49.95/mo + taxes & fees",
        devices: "Connect 5–7 devices",
        features: [
          "Great for families, HD streaming, online gaming, remote work, and multiple connected devices."
        ],
        phone: "tel:+18662541870"
      },
      {
        name: "1 GIG FIBER INTERNET",
        price: "59.95",
        priceLabel: "Starting at $59.95/mo + taxes & fees",
        devices: "Connect 10+ devices",
        features: [
          "Best for heavy internet users, 4K streaming, online gaming, smart homes, and multiple people using the internet at the same time."
        ],
        phone: "tel:+18662541870"
      }
    ]
  },
  { 
    name: "DIRECTV", 
    speed: "Up to 185+ channels", 
    price: "$114.98/mo", 
    rating: 4.0, 
    features: ["Bundle options", "High reliability", "Premium channels"], 
    description: "Shop Internet Online helps customers explore DIRECTV entertainment options available in their area, including streaming TV services and satellite TV plans where eligible.",
    slug: "directv", 
    domain: "directv.com",
    logoUrl: "/logos/directv.jpg",
    logoScale: "scale-125",
    plans: [
      {
        name: "DIRECTV CHOICE",
        price: "114",
        priceLabel: "Starting around $114.98/mo",
        devices: "125+ channels",
        features: [
          "Great for families and sports fans who want more live sports, regional sports networks, entertainment, and local channels.",
          "Our newest Gemini device is included with your service 1",
          "Enjoy your first three months of premium channels on us Max, Paramount+ with SHOWTIME®, STARZ®, MGM+™ and Cinemax® - That's a $160 value! 2"
        ],
        phone: "tel:+18662541870"
      },
      {
        name: "DIRECTV ULTIMATE",
        price: "139",
        priceLabel: "Starting around $139.98/mo",
        devices: "160+ channels",
        features: [
          "Regional sports, with in-market RSNs, and local channels included, where available §",
          "Our newest Gemini device is included with your service 1",
          "Enjoy your first three months of premium channels on us Max, Paramount+ with SHOWTIME®, STARZ®, MGM+™ and Cinemax® - That's a $160 value! 2"
        ],
        phone: "tel:+18662541870"
      },
      {
        name: "DIRECTV PREMIER",
        price: "179",
        priceLabel: "Starting around $179.98/mo",
        devices: "185+ channels",
        features: [
          "Ideal for customers who want the most complete DIRECTV package with premium channels, movies, sports, and top entertainment.",
          "Our newest Gemini device is included with your service 1",
          "Enjoy your first three months of MGM+™ on us! 2"
        ],
        phone: "tel:+18662541870"
      }
    ]
  },
  { 
    name: "Viasat INTERNET", 
    speed: "Unlimited High-Speed Data", 
    price: "$39.99/mo", 
    rating: 3.8, 
    features: ["Available anywhere", "Fastest satellite speeds", "2-year price lock"], 
    description: "Viasat provides satellite internet solutions designed for rural and hard-to-reach areas where traditional cable or fiber service may be limited. Shop Internet Online helps customers compare available Viasat plans, pricing, and features to find the right fit for their location and internet needs.",
    slug: "viasat", 
    domain: "viasat.com",
    logoUrl: "/logos/viasat.jpg",
    logoScale: "scale-125",
    plans: [
      {
        name: "VIASAT ESSENTIALS",
        price: "39",
        priceLabel: "Starting At $39.99/Mo For First 3 Months",
        devices: "150 GB High-Speed Data + Unlimited Standard Data",
        features: [
          "Best for light internet users, browsing, emails, social media, video calls, and basic streaming.",
          "Best for browsing, emails, social media, video calls, and light streaming.",
          "Support your smart home devices, ensuring they run reliably",
          "15x faster upload speeds than cable internet"
        ],
        phone: "tel:+18662541870"
      },
      {
        name: "VIASAT UNLEASHED",
        price: "69",
        priceLabel: "Starting At $69.99/Mo For First 3 Months",
        devices: "Unlimited High-Speed Data",
        features: [
          "Best for streaming, multiple users, smart devices, remote work, and everyday home internet usage.",
          "Best for browsing, emails, social media, video calls, and light streaming.",
          "Support your smart home devices, ensuring they run reliably",
          "15x faster upload speeds than cable internet"
        ],
        phone: "tel:+18662541870"
      },
      {
        name: "VIASAT FIXED WIRELESS",
        price: "59",
        priceLabel: "Starting Around $59.99/Mo",
        devices: "Around 800 GB data",
        features: [
          "Available in select areas; good for homes that qualify for fixed wireless service instead of satellite internet.",
          "Best for browsing, emails, social media, video calls, and light streaming.",
          "Support your smart home devices, ensuring they run reliably",
          "15x faster upload speeds than cable internet"
        ],
        phone: "tel:+18662541870"
      }
    ]
  },
  { 
    name: "Kinetic Fiber Internet", 
    speed: "Up to 2000 Mbps", 
    price: "$19.99/mo", 
    rating: 4.2, 
    features: ["Kinetic Fiber", "No data caps", "Free installation"],
    description: "Enjoy fast and dependable internet with available speeds ranging from 100 Mbps to 2 Gig, designed for streaming, gaming, remote work, and multiple connected devices. Select plans may include unlimited data, with pricing, availability, and promotions varying by location.",
    slug: "kinetic", 
    domain: "windstream.com",
    logoUrl: "/logos/kinetic.jpg",
    logoScale: "scale-125",
    plans: [
      {
        name: "100 Mbps Fiber Internet",
        price: "19.99",
        priceLabel: "Starting at $19.99/mo with AutoPay",
        devices: "Connect 2–4 devices",
        features: [
          "Best for basic usage like browsing, emails, social media, video calls, and light streaming.",
          "Basic Video Streaming",
          "Online Shopping",
          "Email",
          "Social Media"
        ],
        phone: "tel:+18662541870"
      },
      {
        name: "300 Mbps Fiber Internet",
        price: "34.99",
        priceLabel: "Starting at $34.99/mo with AutoPay",
        devices: "Connect 5–7 devices",
        features: [
          "Great for everyday home internet, HD streaming, online gaming, remote work, and multiple devices.",
          "Video Conferencing",
          "Hi-Res Video Streaming",
          "Online Gaming",
          "Multiple Connected Devices"
        ],
        phone: "tel:+18662541870"
      },
      {
        name: "1 Gig Fiber Internet",
        price: "39.99",
        priceLabel: "Starting at $39.99/mo with AutoPay",
        devices: "Connect 10+ devices",
        features: [
          "Best for heavy internet users, 4K streaming, online gaming, work-from-home setups, and smart homes.",
          "Glitch Free Gaming",
          "Seamless Video Conferencing",
          "Instant Hi-Res Streaming",
          "Stronger Connection Multiply Devices"
        ],
        phone: "tel:+18662541870"
      },
      {
        name: "2 Gig Fiber Internet",
        price: "59.99",
        priceLabel: "Starting at $59.99/mo with AutoPay",
        devices: "Connect 15+ devices",
        features: [
          "Ideal for large households, content creators, smart homes, immersive gaming, and multiple users streaming at the same time.",
          "Keep Your Entire Home Connected",
          "Up To 50X Faster Upload Speeds Than Basic Cable"
        ],
        phone: "tel:+18662541870"
      }
    ]
  },
];
