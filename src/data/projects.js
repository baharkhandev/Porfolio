import payparoApp from '../Assets/payparo.png';
import coyooteAppBanner from '../Assets/coyoote_app_banner.png';
import dlcStockMartBanner from '../Assets/dlc_stock_mart.png';
import walkingHeroesApp from '../Assets/walking_heroes_app.png';
import rupmoholBanner from '../Assets/rupmohol_banner.png';
import turfzoneBanner from '../Assets/turfzone_banner.png';

// export const projects = [
//   {
//     title: 'Boyia Currency',
//     period: 'OCT 2025 – NOV 2025',
//     bullets: [
//       'Educational Flutter app for students aged 12–17 using virtual Student Currency.',
//       'Enabled secure send & receive of student currency between users.',
//       'Implemented student-focused product purchases via virtual currency.',
//       'Used Riverpod for efficient and scalable state management.',
//       'Applied strong token-based security & session management.',
//     ],
//     links: {
//       github: 'https://play.google.com/store/apps/details?id=com.boyia.boyiaapp&hl=en',
//       android: 'https://play.google.com/store/apps/details?id=com.boyia.boyiaapp&hl=en',
//       ios: 'https://play.google.com/store/apps/details?id=com.boyia.boyiaapp&hl=en',
//     },
//     tags: [
//       'Dart',
//       'Flutter',
//       'Riverpod',
//       'State Management',
//       'Responsive Design',
//       'Token Management',
//       'Play Store Deployment',
//       'App Store Deployment',
//     ],
//   },
//   {
//     title: 'Coyoote',
//     period: 'OCT 2025 – DEC 2025',
//     bullets: [
//       'Social media–style math learning platform for students and teachers.',
//       'Implemented class-based & global feed with posts, comments, likes, and interactions.',
//       'Built real-time messaging and teacher–student interactive class system.',
//       'Developed gamification features including daily challenges, points & leaderboard.',
//       'Integrated AI-powered Math Tutor for step-by-step problem solving.',
//     ],
//     links: {
//       github: 'https://play.google.com/store/apps/details?id=com.boyia.boyiaapp&hl=en',
//       android: 'https://play.google.com/store/apps/details?id=com.boyia.boyiaapp&hl=en',
//       ios: 'https://play.google.com/store/apps/details?id=com.boyia.boyiaapp&hl=en',
//     },
//     tags: [
//       'Dart',
//       'Flutter',
//       'Provider',
//       'Real-time Messaging',
//       'AI Integration',
//       'Responsive Design',
//       'Play Store Deployment',
//       'App Store Deployment',
//     ],
//   },
//   {
//     title: 'DLC MARTBD PLC',
//     period: 'June 2025 - July 2025',
//     bullets: [
//       'Implemented authentication, sign-out, and stepper navigation.',
//       'Designed user dashboards with features like offers, deposits, withdrawals, and stock management.',
//       'Added functionalities for product variations, buying/selling, referral tracking, and profile updates.',
//       'Integrated homepage slider and optimized checkout for smooth user interactions.',
//     ],
//     links: {
//       github: null,
//       android: 'https://play.google.com/store/apps/details?id=com.linkuptechbd.dlcmart&pcampaignid=web_share',
//       ios: null,
//     },
//     tags: [
//       'Dart',
//       'Flutter',
//       'MVC',
//       'Provider',
//       'Rest API',
//       'Responsive Design',
//       'Play Store Deployment',
//       'Git & Github',
//     ],
//   },
//   {
//     title: 'Tripemate',
//     period: 'SEP 2025 – OCT 2025',
//     bullets: [
//       'Developed an AI-powered travel guide app that recognizes historical places from images and provides detailed descriptions.',
//       'Implemented history management, allowing users to save, search, and delete entries.',
//       'Integrated Stripe payment gateway for subscription-based access to premium AI features.',
//     ],
//     links: {
//       github: null,
//       android: null,
//       ios: null,
//     },
//     tags: [
//       'Dart',
//       'Flutter',
//       'Provider',
//       'Rest API',
//       'AI Integration',
//       'Stripe Payment Integration',
//       'Responsive Design',
//       'Play Store Deployment',
//       'App Store Deployment',
//     ],
//   },
// ];
export const projectData = [
  {
    title: 'RupMohol',
    subtitle: 'E-commerce & Supplier Platform',
    bullets: [
      'Designed the product concept and workflows for a connected ecosystem: customer website, supplier admin dashboard, and two mobile apps.',
      'Developed the customer and supplier Flutter apps (Android & iOS).',
      'Built the Next.js web platform and API integrations using AI-assisted development, directing architecture and features.',
    ],
    bannerUrl: rupmoholBanner,
    links: {
      website: 'https://rupmohol.com/',
      admin: 'https://admin.rupmohol.com/suppliers',
      supplier: 'https://supplier.rupmohol.com/login',
      android: 'https://play.google.com/store/apps/details?id=com.rupmohol.app',
      supplierAndroid: 'https://play.google.com/store/apps/details?id=com.rupmohol.supplier',
      demo: 'https://docs.google.com/document/d/1Bt678yHCMPFsnEpNcVVoq2TeXLZZz2ANMpuxD6CD0rY/edit?usp=sharing',
    },
    tags: ['Flutter', 'Dart', 'Next.js', 'Python', 'Django', 'REST API', 'E-commerce', 'AI-assisted Development'],
  },
  {
    title: 'TurfZoneBD',
    subtitle: 'Turf Booking Platform',
    bullets: [
      'Developed the Flutter app for venue discovery, time-slot selection, pricing and online booking.',
      'Delivered the web platform using AI-assisted development, from the booking-flow design I defined.',
    ],
    bannerUrl: turfzoneBanner,
    links: {
      website: 'https://turfzonebd.com/',
      android: 'https://play.google.com/store/apps/details?id=bd.turfzonebd.app',
      demo: 'https://docs.google.com/document/d/1Bt678yHCMPFsnEpNcVVoq2TeXLZZz2ANMpuxD6CD0rY/edit?usp=sharing',
    },
    tags: ['Flutter', 'Dart', 'Next.js', 'Python', 'Django', 'REST API', 'Booking System', 'AI-assisted Development'],
  },
  {
    title: 'Payparo',
    subtitle: 'Escrow-based Digital Commerce',
    bullets: [
      'Built buyer and seller flows with authentication, verification, orders, digital wallet and escrow transaction handling.',
      'Integrated payment services, transaction notifications and in-app communication.',
      'Currently working on backend development and feature updates for the platform using AI-assisted development.',
    ],
    bannerUrl: payparoApp,
    links: {
      github: null,
      android: 'https://play.google.com/store/apps/details?id=com.payparo',
      ios: null,
    },
    tags: ['Flutter', 'Dart', 'REST API', 'Authentication', 'Escrow Payment', 'Digital Wallet', 'Play Store Deployment'],
  },
  {
    title: 'Coyoote',
    subtitle: 'Social Learning Platform',
    bullets: [
      'Built class-based feeds, posts, comments, likes and real-time teacher–student messaging.',
      'Added gamification (daily challenges, points, leaderboard) and an AI math tutor for step-by-step solving.',
    ],
    bannerUrl: coyooteAppBanner,
    links: {
      github: null,
      android: 'https://play.google.com/store/apps/details?id=com.coyoote.app',
      ios: 'https://apps.apple.com/us/app/coyoote/id6765964373',
    },
    tags: ['Flutter', 'Dart', 'Riverpod', 'REST API', 'WebSocket', 'AI Integration', 'Play Store Deployment', 'App Store Deployment'],
  },
  {
    title: 'Walking Heroes Merchant App',
    subtitle: 'Digital Voucher Management',
    bullets: [
      'Merchant app to manage and validate digital vouchers, with QR code scanning for instant, secure redemption.',
      'Company-based access with unique keys for employee login; real-time voucher transaction and redemption history.',
    ],
    bannerUrl: walkingHeroesApp,
    links: {
      github: null,
      android: 'https://play.google.com/store/apps/details?id=com.walkingheroes.merchant',
      ios: 'https://apps.apple.com/us/app/walking-heroes-merchant-app/id6761868723',
    },
    tags: ['Flutter', 'Dart', 'REST API', 'QR Scanner', 'Play Store Deployment', 'App Store Deployment'],
  },
  {
    title: 'DLC MARTBD PLC',
    subtitle: 'E-commerce Mobile App',
    bullets: [
      'Implemented authentication, sign-out and stepper navigation, with user dashboards for offers, deposits, withdrawals and stock management.',
      'Added product variations, buying/selling, referral tracking and profile updates.',
      'Integrated a homepage slider and optimized checkout for smooth user interactions.',
    ],
    bannerUrl: dlcStockMartBanner,
    links: {
      github: null,
      android: 'https://play.google.com/store/apps/details?id=com.linkuptechbd.dlcmart',
      ios: null,
    },
    tags: ['Flutter', 'Dart', 'REST API', 'Play Store Deployment'],
  },
];

// Legacy export for backward compatibility
export const projects = projectData;
