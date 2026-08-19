import payparoApp from '../Assets/payparo.png';
import coyooteAppBanner from '../Assets/coyoote_app_banner.png';
import dlcStockMartBanner from '../Assets/dlc_stock_mart.png';
import ovationAppBanner from '../Assets/ovation_app_banner.png';
import walkingHeroesApp from '../Assets/walking_heroes_app.png';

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
    title: 'PayParo',
    bullets: [
      'Secure digital payment and escrow platform for managing online transactions.',
      'Implemented escrow transaction flows for creating, managing, and tracking payments.',
      'Integrated REST APIs for authentication, transactions, and secure data communication.',
      'Implemented token-based authentication and session management for secure user access.',
      'Built responsive Flutter interfaces with scalable state management and optimized performance.',
    ],
    bannerUrl: payparoApp, // Replace with imported image when available
    // bannerUrl: "/src/assets/images/project-banners/payparo.png",
    links: {
      github: null,
      android: 'https://play.google.com/store/apps/details?id=com.payparo&pcampaignid=web_share',
      ios: null,
    },
    tags: [
      'Dart',
      'Flutter',
      'Riverpod',
      'REST API',
      'Token Management',
      'Escrow Payment',
      'Transaction Management',
      'Responsive Design',
      'Play Store Deployment',
    ],
  },

  {
    title: 'Walking Heroes Merchant App',

    bullets: [
      'Enables merchants to manage and validate digital vouchers.',
      'Allows instant QR code scanning for secure voucher redemption.',
      'Uses company-based access with unique keys for employee login.',
      'Tracks real-time voucher transactions and redemption history.',
      'Built with Flutter and Riverpod for scalable state management.',
    ],
    bannerUrl: walkingHeroesApp,
    // bannerUrl: "/src/assets/images/project-banners/walking-heroes-merchant.png",
    links: {
      github: null,
      android: 'https://play.google.com/store/apps/details?id=com.walkingheroes.merchant&pcampaignid=web_share',
      ios: 'https://apps.apple.com/us/app/walking-heroes-merchant-app/id6761868723',
    },
    tags: [
      'Dart',
      'Flutter',
      'Riverpod',
      'QR Scanner',
      'Token Management',
      'Responsive Design',
      'Play Store Deployment',
      'App Store Deployment',
    ],
  },
  {
    title: 'Ovation App',

    bullets: [
      'Dynamic social video platform for music lovers and performers.',
      'Users can upload, discover, and engage with short-form performance videos.',
      'Implemented likes, comments, saves, and follow systems.',
      'Integrated secure token-based authentication and session handling.',
      'Built using Flutter with Riverpod for scalable state management and optimized performance.',
    ],
    bannerUrl: ovationAppBanner,
    // bannerUrl: "/src/assets/images/project-banners/ovation.png",
    links: {
      github: null,
      android: 'https://play.google.com/store/apps/details?id=com.ovation.app&pcampaignid=web_share',
      ios: 'https://apps.apple.com/us/app/ovation-app-inc/id6764402338',
    },
    tags: [
      'Dart',
      'Flutter',
      'Riverpod',
      'REST API',
      'Token Management',
      'Video Platform',
      'Responsive Design',
      'Play Store Deployment',
    ],
  },

  // {
  //   title: 'Boyia Currency',

  //   bullets: [
  //     'Educational Flutter app for students aged 12–17 using virtual Student Currency.',
  //     'Enabled secure send & receive of student currency between users.',
  //     'Implemented student-focused product purchases via virtual currency.',
  //     'Used Riverpod for efficient and scalable state management.',
  //     'Applied strong token-based security & session management.',
  //   ],
  //   bannerUrl:  flutterBanner,
  //   //bannerUrl: "/src/assets/images/project-banners/boyia-currency.png",
  //   links: {
  //     github: null,
  //     android: 'https://play.google.com/store/apps/details?id=com.boyia.boyiaapp&hl=en',
  //     ios: null,
  //   },
  //   tags: [
  //     'Dart',
  //     'Flutter',
  //     'Riverpod',
  //     'State Management',
  //     'Responsive Design',
  //     'Token Management',
  //     'Play Store Deployment',
  //   ],
  // },
  {
    title: 'Coyoote',

    bullets: [
      'Social media–style math learning platform for students and teachers.',
      'Implemented class-based & global feed with posts, comments, likes, and interactions.',
      'Built real-time messaging and teacher–student interactive class system.',
      'Developed gamification features including daily challenges, points & leaderboard.',
      'Integrated AI-powered Math Tutor for step-by-step problem solving.',
    ],
    bannerUrl: coyooteAppBanner,
    // bannerUrl: "/src/assets/images/project-banners/coyoote.png",
    links: {
      github: null,
      android: 'https://play.google.com/store/apps/details?id=com.coyoote.app&pcampaignid=web_share',
      ios: "https://apps.apple.com/us/app/coyoote/id6765964373",
    },
    tags: [
      'Dart',
      'Flutter',
      'Provider',
      'Real-time Messaging',
      'AI Integration',
      'Responsive Design',
      'Play Store Deployment',
      'App Store Deployment',
    ],
  },
  {
    title: 'DLC MARTBD PLC',

    bullets: [
      'Implemented authentication, sign-out, and stepper navigation.',
      'Designed user dashboards with offers, deposits, withdrawals, and stock management.',
      'Added product variations, buying/selling, referral tracking, and profile updates.',
      'Integrated homepage slider and optimized checkout for smooth user interactions.',
    ],
    bannerUrl: dlcStockMartBanner,
    // bannerUrl: "/src/assets/images/project-banners/dlc-martbd.png",
    links: {
      github: null,
      android: 'https://play.google.com/store/apps/details?id=com.linkuptechbd.dlcmart&pcampaignid=web_share',
      ios: null,
    },
    tags: [
      'Dart',
      'Flutter',
      'MVC',
      'Provider',
      'REST API',
      'Responsive Design',
      'Play Store Deployment',
      'Git & GitHub',
    ],
  },
];

// Legacy export for backward compatibility
export const projects = projectData;
