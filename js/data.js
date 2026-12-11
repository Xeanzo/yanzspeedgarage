// =========================================================
// YANZ SPEED GARAGE - MASTER DATABASE (STAGE 4 COMPLETE)
// =========================================================

const SITE_CONFIG = {
  brandName: "YANZ SPEED GARAGE",
  tagline: "Automotive Performance, 3D CAD Parts & Tuning Specialist",
  whatsappNumber: "6281291258257",
  whatsappDisplay: "+62 812-9125-8257",
  email: "cs@yanzspeedgarage.my.id",
  address: "Wates & Sleman, Daerah Istimewa Yogyakarta",
  hours: "Senin - Sabtu: 08.30 - 16.30 WIB",
  marketplace: {
    shopee: "https://shopee.co.id",
    tokopedia: "https://tokopedia.com"
  }
};

const HERO_SLIDES = [
  {
    kicker: "01 // AUTOMOTIVE PERFORMANCE SPECIALIST",
    title: "Upgrade Performa & <span>Custom Engineering</span> Presisi",
    desc: "Solusi lengkap sparepart performance original, ECU Remap & Dyno Tuning terukur, custom fabrication, wiretuck ruang mesin, hingga 3D CAD bracket khusus.",
    ctaPrimary: { label: "Buka Katalog Lengkap", href: "shop.html" },
    ctaSecondary: { label: "Konsultasi WhatsApp", href: "https://wa.me/6281291258257" },
    telemetry: [
      { label: "ECU Remap & Dyno", val: "DATA-DRIVEN" },
      { label: "3D Laser Scan & CAD", val: "0.05 MM TOLERANCE" },
      { label: "Custom Fabrication", val: "TIG WELDED" },
      { label: "Shipping Coverage", val: "SELURUH INDONESIA" }
    ]
  },
  {
    kicker: "02 // DYNO TUNING & CALIBRATION",
    title: "ECU Remap & <span>Dyno Test</span> Profesional",
    desc: "Optimasi kurva tenaga, torsi, dan efisiensi bahan bakar secara presisi berbasis data dyno real-time—aman untuk harian maupun kebutuhan balap.",
    ctaPrimary: { label: "Booking Dyno & Remap", href: "kontak.html" },
    ctaSecondary: { label: "Lihat Portfolio Dyno", href: "portfolio.html" },
    telemetry: [
      { label: "AFR & Boost Target", val: "CALIBRATED" },
      { label: "Exhaust Gas Temp", val: "SAFE LIMIT" },
      { label: "Before-After Graph", val: "TRANSPARENT" },
      { label: "Engine Platform", val: "DIESEL & PETROL" }
    ]
  },
  {
    kicker: "03 // PREVENTIVE & PERFORMANCE CARE",
    title: "Maintenance <span>Kendaraan Berkala</span> Terukur",
    desc: "Pengecekan menyeluruh sistem mesin, penggantian oli synthetic performa tinggi, filter replacement, dan purging injektor agar mesin selalu prima.",
    ctaPrimary: { label: "Belanja Part Maintenance", href: "shop.html?cat=maintenance" },
    ctaSecondary: { label: "Jadwalkan Service", href: "kontak.html" },
    telemetry: [
      { label: "Full Synthetic Oil", val: "100% ORIGINAL" },
      { label: "Commonrail Injector", val: "PURGING & CHECK" },
      { label: "Diagnostic Scan", val: "FULL OBD2" },
      { label: "Service Record", val: "TERDOKUMENTASI" }
    ]
  },
  {
    kicker: "04 // BESPOKE FABRICATION & 3D CAD",
    title: "Custom Part <span>Fabrication</span> & 3D Reverse Engineering",
    desc: "Pembuatan turbo piping, intercooler kit, exhaust system, serta adapter bracket CNC berbasis 3D scanning presisi tinggi untuk fitment sempurna.",
    ctaPrimary: { label: "Katalog 3D & Custom", href: "shop.html?cat=3d-modeling" },
    ctaSecondary: { label: "Lihat Hasil Garapan", href: "portfolio.html" },
    telemetry: [
      { label: "CAD Modeling", val: "SOLIDWORKS / STEP" },
      { label: "Material Spec", val: "AL6061 / SS304" },
      { label: "Transmission Swap", val: "ZF8HP70 ADAPTER" },
      { label: "Fitment Guarantee", val: "PLUG & BOLT-ON" }
    ]
  },
  {
    kicker: "05 // CLEAN ENGINE BAY ARCHITECTURE",
    title: "Seni Merapikan <span>Engine Bay</span> (Wiretuck)",
    desc: "Penataan ulang jalur wiring harness dan selang vakum ruang mesin untuk tampilan bersih, rapi, estetis, dan tetap mudah untuk perawatan.",
    ctaPrimary: { label: "Konsultasi Wiretuck", href: "kontak.html" },
    ctaSecondary: { label: "Galeri Portfolio", href: "portfolio.html" },
    telemetry: [
      { label: "Braided Sleeving", val: "HEAT RESISTANT" },
      { label: "Connector Standard", val: "OEM / DEUTSCH" },
      { label: "Routing Layout", val: "HIDDEN & SERVICEABLE" },
      { label: "Electrical Test", val: "100% VERIFIED" }
    ]
  },
  {
    kicker: "06 // OFFICIAL PARTS & PROMO",
    title: "Promo <span>Sparepart & Aksesoris</span> Original",
    desc: "Dapatkan penawaran spesial untuk Turbo Flex, AN Fittings, HPD Pulley, dan Bi-LED Laser PRO7 bergaransi resmi dengan pengiriman ke seluruh Indonesia.",
    ctaPrimary: { label: "Cek Semua Promo", href: "shop.html?promo=1" },
    ctaSecondary: { label: "Beli di Marketplace", href: "#marketplace" },
    telemetry: [
      { label: "Keaslian Produk", val: "100% ORIGINAL" },
      { label: "Garansi Resmi", val: "TERJAMIN" },
      { label: "Packing Pengiriman", val: "SAFE & DOUBLE BOX" },
      { label: "Fast Response", val: "ADMIN TEKNIS" }
    ]
  }
];

const CATEGORIES = [
  { id: "all", name: "Semua Kategori", code: "ALL", subcats: [] },
  { id: "performance", name: "Performance Parts", code: "PRF", subcats: ["Turbo", "AN Fittings", "Delete EGR", "Pulley & Engine"] },
  { id: "3d-modeling", name: "3D Modeling & CAD", code: "CAD", subcats: ["Gearbox Adapter", "3D Scan Service", "Custom Bracket"] },
  { id: "lighting", name: "Lighting", code: "LGT", subcats: ["Mini Laser", "Headlamp", "Foglamp"] },
  { id: "maintenance", name: "Maintenance Part", code: "MNT", subcats: ["Diesel Additive", "Service Package"] },
  { id: "undercarriage", name: "Undercarriage", code: "UND", subcats: ["Lowering Kit"] }
];

const PRODUCTS = [
  {
    id: "ysg-01",
    sku: "YSG-TRB-1KD",
    name: "Turbo Flex 1KD R77 Billet Compressor",
    category: "performance",
    categoryLabel: "Performance Parts",
    subcat: "Turbo",
    price: 6900000,
    originalPrice: 7400000,
    tags: ["unggulan", "terlaris", "promo"],
    spec: "Fitment: Toyota Fortuner / Hilux 1KD-FTV & 2KD",
    description: "Upgrade turbocharger billet compressor wheel generasi R77 dengan spooling bawah lebih cepat dan boost stabil di putaran atas tanpa lag berlebih.",
    fitmentNotes: "Plug & bolt-on pada manifold standar Toyota 1KD-FTV (Fortuner VNT / Hilux Vigo). Disarankan lanjut kalibrasi ECU Remap untuk memaksimalkan kurva boost.",
    techSpecs: [
      ["Compressor Wheel", "Billet Aluminum 7+7 Blades"],
      ["Bearing System", "Upgraded 360° Thrust Bearing"],
      ["Target Boost Aman", "22 – 28 PSI (Harian / Touring)"],
      ["Garansi", "6 Bulan Garansi Balancing & Cartridge"]
    ],
    variants: [
      { label: "Spec 1KD-FTV (3.0L)", price: 6900000, skuSuffix: "1KD", stock: "Ready Stock" },
      { label: "Spec 2KD-FTV VNT (2.5L)", price: 6900000, skuSuffix: "2KD", stock: "Ready Stock" },
      { label: "Paket Turbo + Jasa Pasang & Remap", price: 9850000, skuSuffix: "PKG", stock: "Booking Workshop" }
    ],
    views: ["Tampak Depan Billet Wheel", "Exhaust Housing Side", "Detail Actuator & Serial"]
  },
  {
    id: "ysg-02",
    sku: "YSG-TRB-F55",
    name: "Turbo Flex F55 51mm High-Flow",
    category: "performance",
    categoryLabel: "Performance Parts",
    subcat: "Turbo",
    price: 6350000,
    originalPrice: 7250000,
    tags: ["unggulan", "promo"],
    spec: "Fitment: Diesel Commonrail 2KD / 1KD / Innova",
    description: "Turbo Flex seri F55 ukuran 51mm yang dirancang untuk torsi melimpah di putaran menengah hingga atas dengan durabilitas tinggi.",
    fitmentNotes: "Cocok untuk Toyota Kijang Innova 2KD, Fortuner Non-VNT maupun VNT dengan penyesuaian downpipe.",
    techSpecs: [
      ["Inducer Size", "51.0 mm Billet Spec"],
      ["Cooling", "Oil & Water Cooled Center Housing"],
      ["Aplikasi", "Street Performance & Drag Diesel"]
    ],
    variants: [
      { label: "48.5mm Boost-X", price: 5900000, skuSuffix: "485", stock: "Ready Stock" },
      { label: "51mm High-Flow", price: 6350000, skuSuffix: "510", stock: "Ready Stock" }
    ],
    views: ["Compressor Housing", "Backplate & Oil Feed", "Kelengkapan Gasket"]
  },
  {
    id: "ysg-03",
    sku: "YSG-EGR-DEL",
    name: "Custom EGR Delete Kit KD Series & 4N15",
    category: "performance",
    categoryLabel: "Performance Parts",
    subcat: "Delete EGR",
    price: 650000,
    originalPrice: null,
    tags: ["unggulan", "terlaris"],
    spec: "CNC Aluminum Billet + Gasket & Baut Stainless",
    description: "Menutup jalur resirkulasi gas buang (EGR) agar intake manifold tetap bersih dari kerak karbon dan suhu udara masuk lebih dingin.",
    fitmentNotes: "Tersedia varian presisi untuk mesin Toyota 1KD/2KD, 2GD-FTV, dan Mitsubishi Pajero Sport 4N15.",
    techSpecs: [
      ["Material", "Aluminum Billet 6061-T6 Anodized"],
      ["Ketebalan Plat", "8 mm Anti-Melengkung"],
      ["Kelengkapan", "Block-off Plate + Gasket + Baut L Stainless"]
    ],
    variants: [
      { label: "Toyota 1KD / 2KD Series", price: 650000, skuSuffix: "KD", stock: "Ready Stock" },
      { label: "Toyota 2GD / 1GD Series", price: 685000, skuSuffix: "GD", stock: "Ready Stock" },
      { label: "Mitsubishi Pajero 4N15", price: 720000, skuSuffix: "4N15", stock: "Ready Stock" }
    ],
    views: ["CNC Block-off Plate", "Paket Gasket & Baut", "Terpasang di Intake"]
  },
  {
    id: "ysg-04",
    sku: "YSG-AN-209",
    name: "209 Series Hose End Swivel AN4–AN20 (90°)",
    category: "performance",
    categoryLabel: "Performance Parts",
    subcat: "AN Fittings",
    price: 385000,
    originalPrice: null,
    tags: ["terlaris", "terbaru"],
    spec: "Anodized Black / Red-Blue Aluminum T6",
    description: "Fitting selang braided swivel 90 derajat bebas bocor untuk jalur oil cooler, fuel line, catch can, maupun sistem pendingin transmisi.",
    fitmentNotes: "Gunakan kunci pas aluminum (soft jaws) saat pengencangan agar lapisan anodize tetap mulus tanpa lecet.",
    techSpecs: [
      ["Sudut Tekuk", "90 Degree Full-Flow Mandrel Bend"],
      ["Material", "6061-T6 Aerospace Grade Aluminum"],
      ["Kompatibilitas Selang", "Nylon & Stainless Braided Hose"]
    ],
    variants: [
      { label: "Ukuran AN4", price: 385000, skuSuffix: "AN4", stock: "Ready Stock" },
      { label: "Ukuran AN6", price: 425000, skuSuffix: "AN6", stock: "Ready Stock" },
      { label: "Ukuran AN8", price: 495000, skuSuffix: "AN8", stock: "Ready Stock" },
      { label: "Ukuran AN10", price: 580000, skuSuffix: "AN10", stock: "Ready Stock" },
      { label: "Ukuran AN12", price: 740000, skuSuffix: "AN12", stock: "Ready Stock" },
      { label: "Ukuran AN20", price: 1195000, skuSuffix: "AN20", stock: "Pre-Order 2 Hari" }
    ],
    views: ["Swivel Head Detail", "O-Ring Seal Internal", "Varian Ukuran AN"]
  },
  {
    id: "ysg-05",
    sku: "YSG-HPD-4N15",
    name: "HPD Pulley Belt No. 2 4N15 Mitsubishi Pajero",
    category: "performance",
    categoryLabel: "Performance Parts",
    subcat: "Pulley & Engine",
    price: 1450000,
    originalPrice: null,
    tags: ["terbaru"],
    spec: "Lightweight Billet Alloy - All New Pajero Sport",
    description: "Pulley ringan presisi CNC untuk mengurangi beban rotasi mesin 4N15 sehingga respons gas terasa lebih ringan.",
    fitmentNotes: "Direct replacement untuk Mitsubishi All New Pajero Sport & Triton mesin 4N15 MIVEC.",
    techSpecs: [
      ["Material", "High-Strength Billet Alloy"],
      ["Finishing", "Hard Anodized Scratch Resistant"],
      ["Balancing", "Dynamic Spin Balanced"]
    ],
    variants: [
      { label: "Pulley Belt No. 2 (4N15)", price: 1450000, skuSuffix: "P2", stock: "Ready Stock" },
      { label: "Pulley Fan Clutch (AN15)", price: 1650000, skuSuffix: "FC", stock: "Ready Stock" }
    ],
    views: ["CNC Groove Detail", "Back Hub Mounting", "Anodized Finish"]
  },
  {
    id: "ysg-06",
    sku: "YSG-CAD-ZF8",
    name: "Custom Bracket & Adapter ZF8HP70 Transmission",
    category: "3d-modeling",
    categoryLabel: "3D Modeling & CAD",
    subcat: "Gearbox Adapter",
    price: 2850000,
    originalPrice: null,
    tags: ["unggulan", "terbaru"],
    spec: "3D Laser Scan + CNC Machined Billet / Laser Cut",
    description: "Paket adapter bellhousing, crossmember mounting, dan hub flywheel hasil 3D laser scanning untuk proyek konversi transmisi otomatis 8-percepatan ZF8HP70.",
    fitmentNotes: "Tersedia konfigurasi untuk platform mesin diesel Toyota 2KD-FTV / 1GD-FTV (Hilux, Fortuner, Innova).",
    techSpecs: [
      ["Akurasi Alignment", "±0.05 mm Center-Bore Concentricity"],
      ["Proses Desain", "3D Optical Scanning + SolidWorks FEA"],
      ["Material", "Billet Aluminum 6061-T6 / Baja SS400"]
    ],
    variants: [
      { label: "File CAD Produksi (STEP/DXF)", price: 1250000, skuSuffix: "CAD", stock: "Digital Delivery" },
      { label: "Bracket Mounting & Crossmember Set", price: 2850000, skuSuffix: "BRK", stock: "Made to Order (5 Hari)" },
      { label: "Full Adapter Bellhousing + Flywheel Hub", price: 6500000, skuSuffix: "FULL", stock: "Made to Order (7 Hari)" }
    ],
    views: ["3D CAD Assembly Render", "Hasil 3D Scan Bellhousing", "CNC Machined Part"]
  },
  {
    id: "ysg-07",
    sku: "YSG-3D-SCAN",
    name: "Jasa 3D Scan & Reverse Engineering Part Otomotif",
    category: "3d-modeling",
    categoryLabel: "3D Modeling & CAD",
    subcat: "3D Scan Service",
    price: 750000,
    originalPrice: 950000,
    tags: ["unggulan", "promo"],
    spec: "Output: STEP / IGES / STL Siap CNC & 3D Print",
    description: "Layanan pemindaian 3D presisi tinggi untuk komponen mesin, intake, housing lampu, hingga interior mobil untuk kebutuhan reproduksi atau modifikasi.",
    fitmentNotes: "Bisa kirim part fisik ke workshop Yogyakarta atau bawa langsung unit kendaraan Anda untuk pemindaian di tempat.",
    techSpecs: [
      ["Scanner Resolution", "Hingga 0.1 mm Point Distance"],
      ["Format File", "SolidWorks (.SLDPRT), STEP, IGES, STL"],
      ["Bonus", "1x Prototipe Test-Fit 3D Print (Part Kecil)"]
    ],
    variants: [
      { label: "Small Part (< 25 cm)", price: 750000, skuSuffix: "SML", stock: "Slot Tersedia" },
      { label: "Medium Component (Engine Bay / Housing)", price: 1500000, skuSuffix: "MED", stock: "Slot Tersedia" },
      { label: "Full Assembly / Gearbox / Chassis Area", price: 2750000, skuSuffix: "LRG", stock: "Booking Jadwal" }
    ],
    views: ["Mesh Scan Point Cloud", "Parametric CAD Surface", "Test Fitment 3D Print"]
  },
  {
    id: "ysg-08",
    sku: "YSG-LGT-MP2TX",
    name: "Lampu Mini Laser PRO7 MP.2TX Bi-LED",
    category: "lighting",
    categoryLabel: "Lighting",
    subcat: "Mini Laser",
    price: 3980000,
    originalPrice: null,
    tags: ["unggulan", "terlaris"],
    spec: "High/Low Beam Cutoff Presisi + Garansi Resmi PRO7",
    description: "Lampu tembak mini laser dengan pancaran cahaya tebal, cut-off rapi tidak menyilaukan lawan arah, dan ketahanan cuaca ekstrem.",
    fitmentNotes: "Dapat dipasang di balik grill depan atau area bumper bawah lengkap dengan bracket custom.",
    techSpecs: [
      ["Power Output", "Dual Mode Low & High Laser Beam"],
      ["Waterproof Rating", "IP68 Sealed Aluminum Body"],
      ["Garansi", "Resmi PRO7 Indonesia"]
    ],
    variants: [
      { label: "Unit Only (1 Set / 2 Pcs)", price: 3980000, skuSuffix: "UNIT", stock: "Ready Stock" },
      { label: "Unit + Custom Bracket & Instalasi", price: 4550000, skuSuffix: "INST", stock: "Booking Workshop" }
    ],
    views: ["Lensa Dual Optic", "Output Cut-Off Malam", "Bracket & Wiring Harness"]
  },
  {
    id: "ysg-09",
    sku: "YSG-LGT-P7M30",
    name: "Single Lamp Headlamp PRO7 P.7-M30",
    category: "lighting",
    categoryLabel: "Lighting",
    subcat: "Headlamp",
    price: 1210000,
    originalPrice: null,
    tags: ["terbaru"],
    spec: "Plug & Play Auxiliary / Foglamp Upgrade",
    description: "Solusi pencahayaan ringkas berdaya tinggi untuk menembus hujan deras dan kabut tebal.",
    fitmentNotes: "Universal untuk berbagai dudukan foglamp maupun bracket tambahan.",
    techSpecs: [
      ["Color Temp", "5700K Crisp White / 3000K Yellow"],
      ["Cooling", "High-Speed Turbo Fan + Heatsink"]
    ],
    variants: [
      { label: "Putih 5700K", price: 1210000, skuSuffix: "57K", stock: "Ready Stock" },
      { label: "Kuning 3000K", price: 1210000, skuSuffix: "30K", stock: "Ready Stock" }
    ],
    views: ["Body Aluminum CNC", "Beam Pattern Test"]
  },
  {
    id: "ysg-10",
    sku: "YSG-MNT-PTT",
    name: "PTT Lubricants Super D-Booster Aditif Solar",
    category: "maintenance",
    categoryLabel: "Maintenance Part",
    subcat: "Diesel Additive",
    price: 70000,
    originalPrice: null,
    tags: ["terlaris"],
    spec: "Cetane Booster & Injector Cleaner 250ml",
    description: "Meningkatkan angka cetane bahan bakar diesel, membersihkan deposit pada nozzle injektor, dan mengurangi asap hitam.",
    fitmentNotes: "1 botol (250ml) untuk kapasitas tangki 50–65 liter solar.",
    techSpecs: [
      ["Volume", "250 ml"],
      ["Kompatibilitas", "Mesin Diesel Commonrail & Konvensional"]
    ],
    variants: [
      { label: "Satuan (1 Botol 250ml)", price: 70000, skuSuffix: "1BTL", stock: "Ready Stock" },
      { label: "Paket Hemat (3 Botol)", price: 198000, skuSuffix: "3BTL", stock: "Ready Stock" }
    ],
    views: ["Kemasan Botol 250ml", "Petunjuk Takaran"]
  },
  {
    id: "ysg-11",
    sku: "YSG-MNT-PKG",
    name: "Paket Service Berkala & Tune-Up Diesel Performance",
    category: "maintenance",
    categoryLabel: "Maintenance Part",
    subcat: "Service Package",
    price: 1150000,
    originalPrice: 1350000,
    tags: ["promo"],
    spec: "Oli Full Synthetic + Filter Oli + Purging + OBD Scan",
    description: "Paket perawatan lengkap khusus mobil diesel modern agar performa tarikan dan efisiensi tetap terjaga seperti baru.",
    fitmentNotes: "Berlaku untuk pengerjaan di workshop Yanz Speed Garage.",
    techSpecs: [
      ["Termasuk", "Oli Synthetic 7L + Filter Oli Original + Cairan Purging"],
      ["Gratis", "General Check-Up & Diagnostic OBD2 Scan"]
    ],
    variants: [
      { label: "Paket Toyota 2KD / 2GD / 1KD", price: 1150000, skuSuffix: "TYT", stock: "Slot Tersedia" },
      { label: "Paket Mitsubishi 4D56 / 4N15", price: 1220000, skuSuffix: "MTS", stock: "Slot Tersedia" }
    ],
    views: ["Paket Oli & Filter", "Proses Purging Injektor"]
  },
  {
    id: "ysg-12",
    sku: "YSG-UND-LOW",
    name: "Performance Lowering Kit & Alignment Setup",
    category: "undercarriage",
    categoryLabel: "Undercarriage",
    subcat: "Lowering Kit",
    price: 3450000,
    originalPrice: null,
    tags: ["terbaru"],
    spec: "Handling Stabil Harian & Track Tanpa Mengorbankan Kenyamanan",
    description: "Per menurunkan center of gravity kendaraan untuk mengurangi body roll saat menikung kecepatan tinggi sekaligus mempertegas stance.",
    fitmentNotes: "Tersedia untuk SUV Ladder Frame (Fortuner/Pajero) maupun Sedan/Hatchback (Civic/Brio/Jazz).",
    techSpecs: [
      ["Drop Height", "30 mm – 40 mm Front & Rear"],
      ["Spring Rate", "Progressive Wound Cold-Coiled Steel"]
    ],
    variants: [
      { label: "Fortuner / Pajero Sport", price: 3650000, skuSuffix: "SUV", stock: "Ready Stock" },
      { label: "Civic / Jazz / Brio", price: 3450000, skuSuffix: "HBC", stock: "Ready Stock" }
    ],
    views: ["Set 4 Pcs Coil Spring", "Stance Before-After"]
  }
];

const PORTFOLIO_PROJECTS = [
  {
    id: "prj-01",
    category: "3d-cad",
    categoryLabel: "3D CAD & Transmission Swap",
    title: "Konversi Transmisi BMW ZF-8HP70 pada Toyota Hilux 2KD-FTV",
    car: "Toyota Hilux Vigo 2KD-FTV",
    summary: "Pemindaian 3D bellhousing mesin dan gearbox ZF8HP70, perancangan adapter plate CNC Billet 6061, hub flywheel custom, serta crossmember mounting presisi.",
    stat1Label: "Toleransi Konsentrisitas",
    stat1Val: "±0.05 MM",
    stat2Label: "Gearbox Architecture",
    stat2Val: "8-SPEED AUTO"
  },
  {
    id: "prj-02",
    category: "dyno",
    categoryLabel: "ECU Remap & Turbo Upgrade",
    title: "Stage 2 Diesel Build: Turbo Flex R77 + Custom Downpipe & Dyno",
    car: "Toyota Fortuner 1KD-FTV VNT",
    summary: "Pemasangan Turbo Flex 1KD R77, EGR delete CNC, intercooler piping SS304, dan kalibrasi ECU remap berbasis data dyno dengan kontrol EGT aman.",
    stat1Label: "Peak Wheel Horsepower",
    stat1Val: "248 WHP (+46%)",
    stat2Label: "Peak Torque",
    stat2Val: "560 NM"
  },
  {
    id: "prj-03",
    category: "wiretuck",
    categoryLabel: "Wiretuck & Engine Bay",
    title: "Full Engine Bay Wiretuck & AN-Fitting Fuel Line Reroute",
    car: "Honda Civic Ferio / B-Series",
    summary: "Relokasi harness utama ke balik fender, penggantian selang bensin & breather memakai Swivel Hose End AN6–AN10, serta finishing braided sleeving tahan panas.",
    stat1Label: "Wiring Harness Spec",
    stat1Val: "MIL-SPEC SLEEVE",
    stat2Label: "Fluid Line Standard",
    stat2Val: "AN6 – AN10 SWIVEL"
  },
  {
    id: "prj-04",
    category: "3d-cad",
    categoryLabel: "3D Reverse Engineering",
    title: "Reproduksi Upper Timing Chain Cover & Custom Bracket 4N15",
    car: "Mitsubishi Pajero Sport 4N15",
    summary: "Reverse engineering komponen cover mesin dan dudukan auxiliary sensor menggunakan Shining 3D Einstar, dilanjutkan validasi 3D print ABS dan produksi CNC.",
    stat1Label: "Scan Resolution",
    stat1Val: "0.10 MM MESH",
    stat2Label: "Prototype Validation",
    stat2Val: "ABS / CNC AL6061"
  }
];

const TESTIMONIALS = [
  {
    name: "Bayu Saputra",
    car: "Mitsubishi Pajero Sport 4N15",
    source: "Google Review",
    quote: "Konsultasi upgrade detail banget. Dyno test transparan sebelum dan sesudah remap, tarikan bawah sampai atas naik signifikan tapi tetap adem buat harian."
  },
  {
    name: "Rizky Hidayat",
    car: "Honda Civic Turbo",
    source: "Shopee Verified",
    quote: "Order fitting AN dan custom bracket via online, packing super rapi & fast response. Pas dibawa pasang ke workshop juga presisi banget fitment-nya."
  },
  {
    name: "Andi Pratama",
    car: "Toyota Fortuner 2GD-FTV",
    source: "Workshop Direct",
    quote: "Pelayanan ramah, produk 100% original, hasil ECU remap terasa banget responsifnya. Dijelasin juga parameter AFR dan EGT-nya setelah selesai."
  }
];

const BLOG_POSTS = [
  {
    id: "post-1",
    category: "Event",
    date: "Desember 2, 2026",
    readTime: "4 min read",
    title: "Yanz Speed Garage Hadir di Nasmoco Automodifest 2026, Bawa 3 Unit Spesial!",
    excerpt: "Menampilkan line-up modifikasi performa harian, custom engine bay wiretuck, serta part CNC hasil 3D reverse engineering di ajang pameran otomotif bergengsi.",
    content: "Ajang Nasmoco Automodifest 2026 menjadi panggung pembuktian perpaduan antara modifikasi performa mesin dan rekayasa manufaktur modern. Yanz Speed Garage memboyong tiga unit spesial yang menampilkan ubahan sektor turbocharger, penataan ulang ruang mesin (wiretuck) dengan jalur AN-fitting penuh, serta komponen adapter CNC hasil pemindaian 3D presisi."
  },
  {
    id: "post-2",
    category: "Modifikasi",
    date: "November 23, 2026",
    readTime: "5 min read",
    title: "Transmisi ZF-8HP70 Sudah Terpasang, Kenapa Belum Bisa Jalan?",
    excerpt: "Mengupas tuntas tantangan mekanikal dan elektronik saat konversi transmisi otomatis 8-percepatan ZF8HP70: mulai dari adapter flywheel hingga kalibrasi TCU.",
    content: "Mengawinkan transmisi otomatis modern 8-percepatan BMW ZF-8HP70 ke mesin diesel Jepang seperti 2KD-FTV atau 1GD-FTV bukan hanya soal baut bellhousing yang pas. Diperlukan ketelitian sumbu konsentrisitas (±0.05 mm) pada adapter plate hasil 3D laser scan agar pompa oli transmisi tidak jebol, serta integrasi sinyal TPS, RPM, dan standalone TCU controller."
  },
  {
    id: "post-3",
    category: "Event",
    date: "November 10, 2026",
    readTime: "3 min read",
    title: "Liputan Black Auto Battle Grand Final 2026: Adu Presisi Dyno & Fitment",
    excerpt: "Catatan teknis dan keseruan tim di ajang Black Auto Battle 2026 bersama para antusias modifikasi performa dari berbagai kota.",
    content: "Persaingan di kelas diesel maupun petrol pada Black Auto Battle Grand Final 2026 menuntut konsistensi kurva tenaga di atas mesin dyno sekaligus kerapian eksekusi kompartemen mesin. Tim Yanz Speed Garage berbagi insight seputar manajemen suhu udara masuk (IAT) dan pemilihan rasio kompresor turbo yang ideal."
  },
  {
    id: "post-4",
    category: "Tips Perawatan",
    date: "Oktober 28, 2026",
    readTime: "4 min read",
    title: "Panduan Merawat Mesin Diesel Commonrail Setelah ECU Remap Stage 1 & 2",
    excerpt: "Interval ganti oli, pemilihan filter solar, serta pemantauan parameter EGT dan boost agar mesin tetap awet dipakai harian jarak jauh.",
    content: "Setelah melakukan ECU Remap, tekanan rail bahan bakar dan boost turbo bekerja lebih optimal dibanding standar pabrik. Pastikan interval penggantian oli synthetic dipercepat ke 5.000–7.000 km, rutin kuras water sedimenter filter solar, serta gunakan aditif cetane booster berkualitas untuk menjaga kebersihan ujung nozzle injektor."
  }
];

const FAQ_ITEMS = [
  {
    q: "Apakah semua sparepart yang dijual di Yanz Speed Garage 100% original?",
    a: "Ya, seluruh produk brand partner seperti Turbo Flex, HPD Pulley, PRO7 Lighting, dan PTT Lubricants dijamin 100% original dan dilengkapi garansi resmi sesuai ketentuan masing-masing pabrikan."
  },
  {
    q: "Bagaimana prosedur booking jadwal ECU Remap, Dyno Test, atau pengerjaan Workshop?",
    a: "Anda dapat mengisi formulir booking di halaman Kontak atau klik tombol Konsultasi WhatsApp dengan menyebutkan tipe mobil, tahun, spesifikasi modifikasi saat ini, dan target tenaga yang diinginkan. Tim kami akan menjadwalkan slot pengerjaan."
  },
  {
    q: "Apakah bisa pesan jasa 3D Scan atau pembuatan bracket custom dari luar Yogyakarta?",
    a: "Bisa. Anda dapat mengirimkan komponen fisik (seperti housing, intake, atau sampel bracket) via ekspedisi ke workshop kami di Yogyakarta untuk di-scan, didesain dalam format CAD (STEP/IGES), dan diproduksi via CNC atau 3D print."
  },
  {
    q: "Apakah belanja part via website ini bisa dikirim ke seluruh Indonesia?",
    a: "Tentu! Pengiriman menjangkau seluruh Indonesia menggunakan ekspedisi kargo maupun reguler dengan standar packing aman (double box & bubble wrap). Anda juga bisa bertransaksi melalui official store Shopee dan Tokopedia kami."
  },
  {
    q: "Apakah ECU Remap aman untuk mobil yang dipakai harian?",
    a: "Sangat aman karena setiap tuning dilakukan berbasis data aktual (bukan file copy-paste). Kami memantau Air-Fuel Ratio (AFR), tekanan boost, dan Exhaust Gas Temperature (EGT) dalam batas toleransi aman komponen mesin standar."
  }
];
