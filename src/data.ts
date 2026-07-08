/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, UserProfile, Order } from './types';

export const CATEGORIES = [
  'All',
  'Audio',
  'Wearables',
  'Smart Home',
  'Accessories'
];

export const DUMMY_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Acoustic Elite ANC Headphones',
    description: 'Hybrid active noise cancelling headphones with high-fidelity sound and 40-hour battery life.',
    longDescription: 'Immerse yourself in pure high-fidelity sound with the Acoustic Elite ANC Headphones. Equipped with custom-tuned 40mm dynamic drivers and premium hybrid active noise cancellation, these headphones shut out the world so you can focus on the music. Featuring ultra-soft memory foam earcups and an adjustable headband, they offer lightweight comfort for all-day listening.',
    price: 299.99,
    category: 'Audio',
    stock: 14,
    rating: 4.8,
    reviewsCount: 124,
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=800&q=80'
    ],
    specifications: {
      'Driver Size': '40 mm Dynamic',
      'Frequency Response': '20 Hz - 20 kHz',
      'Battery Life': 'Up to 40 Hours (ANC On)',
      'Charging Time': '2.5 Hours (10 min charge = 4 hours play)',
      'Connectivity': 'Bluetooth 5.2, USB-C, 3.5mm Aux',
      'Weight': '250g'
    },
    isPopular: true,
    isNew: false,
    reviews: [
      {
        id: 'rev-1-1',
        reviewerName: 'Marcus V.',
        rating: 5,
        date: '2026-06-15',
        comment: 'Absolutely incredible noise cancellation! The audio quality is balanced and crisp. Better than competitors that cost $100 more.'
      },
      {
        id: 'rev-1-2',
        reviewerName: 'Elena R.',
        rating: 4,
        date: '2026-06-20',
        comment: 'Super comfortable for long study sessions. The battery lasts forever. Only minor complaint is that the companion app is a bit basic.'
      }
    ]
  },
  {
    id: 'prod-2',
    name: 'AeroBuds Pro Wireless',
    description: 'Ultra-lightweight true wireless earbuds with immersive audio and smart touch controls.',
    longDescription: 'AeroBuds Pro delivers exceptional clarity and seamless connectivity in a compact, pocket-sized charging case. Engineered with active noise cancellation and dual beamforming microphones, your voice calls will remain crystal clear even in noisy urban environments. Designed for the active lifestyle, they feature IPX7 sweat and water resistance.',
    price: 129.99,
    category: 'Audio',
    stock: 45,
    rating: 4.5,
    reviewsCount: 88,
    images: [
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1608156639585-b3a032ef9689?auto=format&fit=crop&w=800&q=80'
    ],
    specifications: {
      'Water Resistance': 'IPX7 Certified',
      'Battery Life': '6 Hours (Earbuds) + 24 Hours (Case)',
      'Bluetooth Version': '5.3 Dual Channel',
      'Microphones': '6 Built-in Beamforming Mics',
      'Audio Codecs': 'AAC, SBC, aptX Adaptive'
    },
    isPopular: false,
    isNew: true,
    reviews: [
      {
        id: 'rev-2-1',
        reviewerName: 'David K.',
        rating: 5,
        date: '2026-07-02',
        comment: 'They fit snugly and never fall out during my morning runs. Bass is surprisingly rich and punchy.'
      }
    ]
  },
  {
    id: 'prod-3',
    name: 'Horizon Smartwatch Active',
    description: 'Always-on AMOLED smartwatch with comprehensive health tracking and 10-day battery.',
    longDescription: 'Stay connected and monitor your health effortlessly with the Horizon Smartwatch Active. Featuring a gorgeous, scratch-resistant always-on AMOLED display and precision-cut aluminum casing, it tracks heart rate, blood oxygen (SpO2), stress levels, sleep cycles, and over 90 sport modes. It acts as your ultimate productivity assistant with notifications and music controls.',
    price: 199.99,
    category: 'Wearables',
    stock: 8,
    rating: 4.7,
    reviewsCount: 215,
    images: [
      'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=800&q=80'
    ],
    specifications: {
      'Display': '1.43" AMOLED, 466 x 466 px, 326 PPI',
      'Battery': '410mAh (Up to 10 days normal use)',
      'Sensors': 'Optical Heart Rate, SpO2, Accelerometer, Gyroscope, Geomagnetic',
      'Compatibility': 'iOS 12.0+ & Android 8.0+',
      'GPS': 'Dual-Band Multi-System GNSS'
    },
    isPopular: true,
    isNew: false,
    reviews: [
      {
        id: 'rev-3-1',
        reviewerName: 'Sophie L.',
        rating: 5,
        date: '2026-05-12',
        comment: 'Beautiful screen and the battery actually lasts over a week. The sleep tracking is incredibly detailed!'
      },
      {
        id: 'rev-3-2',
        reviewerName: 'John D.',
        rating: 4,
        date: '2026-05-28',
        comment: 'Elegant design, works perfectly with my Android. The software can lag occasionally when receiving multiple notifications, but otherwise excellent.'
      }
    ]
  },
  {
    id: 'prod-4',
    name: 'Tempo Fit Smart Band',
    description: 'Slim fitness tracker with dynamic heart rate, step tracking, and water resistant design.',
    longDescription: 'The Tempo Fit Smart Band is your lightweight wellness companion. Tracking steps, active calories, distance, and heart rate around the clock, this comfortable tracker lets you optimize your daily workouts and monitors sleep quality. The vibrant color touchscreen keeps alerts visible, and its waterproof rating means it can handle swims easily.',
    price: 59.99,
    category: 'Wearables',
    stock: 0, // Mocking out of stock
    rating: 4.2,
    reviewsCount: 42,
    images: [
      'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?auto=format&fit=crop&w=800&q=80'
    ],
    specifications: {
      'Display': '0.96" TFT Color Display',
      'Waterproof': '5 ATM (Up to 50m)',
      'Battery Life': 'Up to 14 Days',
      'Weight': '22g'
    },
    isPopular: false,
    isNew: false,
    reviews: [
      {
        id: 'rev-4-1',
        reviewerName: 'Claire T.',
        rating: 4,
        date: '2026-06-02',
        comment: 'Simple, cheap, and effective. Ideal tracker if you do not want a bulky smartwatch on your wrist.'
      }
    ]
  },
  {
    id: 'prod-5',
    name: 'Nexus Smart Home Hub',
    description: 'Control-all central hub with smart display, speaker, and multi-protocol support.',
    longDescription: 'Unify your smart home environment with the Nexus Smart Home Hub. Featuring a beautiful 7-inch interactive display, rich stereo speaker, and native support for Zigbee, Thread, Matter, and Bluetooth. Control lights, locks, cameras, and thermostats with a touch or your voice, or set automated custom routines to streamline your day.',
    price: 149.99,
    category: 'Smart Home',
    stock: 22,
    rating: 4.6,
    reviewsCount: 74,
    images: [
      'https://images.unsplash.com/photo-1545259741-2ea3ebf61fa3?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=800&q=80'
    ],
    specifications: {
      'Screen Size': '7.0" HD Touchscreen',
      'Speaker': 'Full-Range Driver with 2 Passive Radiators',
      'Wireless Protocols': 'Wi-Fi 6, Bluetooth 5.0, Zigbee 3.0, Matter, Thread',
      'Processor': 'Quad-Core 1.8GHz ARM Cortex-A53',
      'Dimensions': '178 x 118 x 73 mm'
    },
    isPopular: false,
    isNew: true,
    reviews: [
      {
        id: 'rev-5-1',
        reviewerName: 'Brian P.',
        rating: 5,
        date: '2026-06-30',
        comment: 'Essential addition to my home. Setup was exceptionally easy, and it instantly found all my smart bulbs.'
      }
    ]
  },
  {
    id: 'prod-6',
    name: 'Aurora Ambient Light Bar Duo',
    description: 'Dual smart LED bars with dynamic sound sync, app control, and millions of colors.',
    longDescription: 'Upgrade your gaming, home theater, or desk setup with Aurora Light Bars. This pack of two elegant light bars syncs dynamically with your screen or ambient music. Explore millions of colors and customizable preset scenes through our e-commerce companion app, allowing you to establish the absolute perfect atmosphere for work, gaming, or relaxation.',
    price: 89.99,
    category: 'Smart Home',
    stock: 19,
    rating: 4.4,
    reviewsCount: 51,
    images: [
      'https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80'
    ],
    specifications: {
      'Light Output': 'Up to 500 lumens per bar',
      'Color Palette': '16.8 Million Colors + Tunable Whites',
      'Power Source': 'USB-A 5V/2A Adapter Required',
      'Cable Length': '1.5 meters',
      'Mounting': 'Vertical stand or flat-wall adhesive brackets'
    },
    isPopular: true,
    isNew: true,
    reviews: [
      {
        id: 'rev-6-1',
        reviewerName: 'Aidan S.',
        rating: 4,
        date: '2026-07-01',
        comment: 'These make my gaming room look incredibly sleek. The sound sync is spot on. I wish they were slightly taller, but they put out massive ambient light.'
      }
    ]
  },
  {
    id: 'prod-7',
    name: 'Tactile-X Mechanical Keyboard',
    description: 'Tenkeyless mechanical keyboard with hot-swappable switches and per-key RGB backlighting.',
    longDescription: 'The Tactile-X mechanical keyboard is built for programmers, copywriters, and competitive gamers. Sporting dynamic, hot-swappable tactile brown mechanical switches, PBT double-shot keycaps, and a robust bead-blasted aluminum top-plate. Create custom macros and control lighting patterns easily, while enjoying a heavy, satisfying tactile feedback.',
    price: 159.99,
    category: 'Accessories',
    stock: 12,
    rating: 4.9,
    reviewsCount: 156,
    images: [
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=800&q=80'
    ],
    specifications: {
      'Form Factor': 'Tenkeyless (80% Layout)',
      'Switches': 'Tactile Brown (Hot-Swappable, 3/5-pin compatible)',
      'Keycaps': 'Double-shot PBT Cherry Profile',
      'Interface': 'Detachable Braided USB-C',
      'Polling Rate': '1000 Hz'
    },
    isPopular: true,
    isNew: false,
    reviews: [
      {
        id: 'rev-7-1',
        reviewerName: 'Garrison T.',
        rating: 5,
        date: '2026-06-11',
        comment: 'This keyboard feels incredibly premium. Stock switches and stabilizers are lubricated beautifully out of the box. Highly recommended!'
      },
      {
        id: 'rev-7-2',
        reviewerName: 'Samantha W.',
        rating: 5,
        date: '2026-06-25',
        comment: 'Very solid. Beautiful rgb effects. The keystrokes sound like rain. Love it.'
      }
    ]
  },
  {
    id: 'prod-8',
    name: 'Glide Pro Wireless Mouse',
    description: 'Ergonomic 26K DPI precision wireless mouse with dual-mode connectivity.',
    longDescription: 'Say goodbye to wrist fatigue. The Glide Pro Wireless Mouse has a sculpted ergonomic outline designed for medium-to-large hands. Packing a next-generation 26,000 DPI optical sensor, optical switches rated for 90 million clicks, and exceptional dual-wireless connectivity. Switch between ultra-low latency 2.4GHz wireless and convenient Bluetooth.',
    price: 79.99,
    category: 'Accessories',
    stock: 31,
    rating: 4.6,
    reviewsCount: 95,
    images: [
      'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=800&q=80'
    ],
    specifications: {
      'Sensor Type': 'Precision Optical (Up to 26,000 DPI)',
      'Battery Life': 'Up to 80 Hours (2.4G) / 140 Hours (Bluetooth)',
      'Weight': '62 grams',
      'Buttons': '6 Programmable Buttons'
    },
    isPopular: false,
    isNew: false,
    reviews: [
      {
        id: 'rev-8-1',
        reviewerName: 'Kaleb N.',
        rating: 4,
        date: '2026-06-05',
        comment: 'Extremely light and fast. Fits my hand shape perfectly. The battery charging cable is flexible too.'
      }
    ]
  },
  {
    id: 'prod-9',
    name: 'Saber Charge 3-in-1 Dock',
    description: 'Elegant multi-device wireless charger for phone, smartwatch, and earbuds.',
    longDescription: 'De-clutter your nightstand or desk. The Saber Charge Dock delivers fast wireless power to three of your essential devices simultaneously. Sporting a premium weighted matte black base, premium rubberized pads to protect against scratches, and modern safety features including temperature regulation and foreign object detection.',
    price: 69.99,
    category: 'Accessories',
    stock: 3,
    rating: 4.3,
    reviewsCount: 38,
    images: [
      'https://images.unsplash.com/photo-1622445262465-2481c4574875?auto=format&fit=crop&w=800&q=80'
    ],
    specifications: {
      'Output Power': '15W (Phone) + 5W (Watch) + 5W (Earbuds)',
      'Power Input': 'USB-C (Power Delivery 3.0 Adapter Included)',
      'Materials': 'Weighted Zinc Alloy, Anodized Aluminum, Soft Rubber',
      'Safety': 'FOD (Foreign Object Detection), Over-Current, Over-Voltage protection'
    },
    isPopular: false,
    isNew: true,
    reviews: [
      {
        id: 'rev-9-1',
        reviewerName: 'Tariq A.',
        rating: 4,
        date: '2026-07-05',
        comment: 'Clean aesthetics. Saves me from running three separate cables. The watch charger magnet holds firmly.'
      }
    ]
  }
];

export const INITIAL_PROFILE: UserProfile = {
  name: 'Sarah Jenkins',
  email: 'sarah.jenkins@example.com',
  phone: '+1 (555) 019-2834',
  avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
  addresses: [
    {
      id: 'addr-1',
      fullName: 'Sarah Jenkins',
      street: '482 Maplewood Drive, Suite 100',
      city: 'San Francisco',
      state: 'CA',
      zipCode: '94107',
      country: 'United States',
      isDefault: true
    },
    {
      id: 'addr-2',
      fullName: 'Sarah Jenkins',
      street: '1288 Bellevue Ave, Apt 4B',
      city: 'Seattle',
      state: 'WA',
      zipCode: '98101',
      country: 'United States',
      isDefault: false
    }
  ],
  paymentMethods: [
    {
      id: 'pm-1',
      type: 'card',
      providerName: 'Visa',
      details: '**** 4242',
      isDefault: true
    },
    {
      id: 'pm-2',
      type: 'paypal',
      providerName: 'PayPal Account',
      details: 's.jenkins@example.com',
      isDefault: false
    }
  ]
};

// Initial Orders (previous purchases) to provide high fidelity
export const DUMMY_ORDERS: Order[] = [
  {
    id: 'ORD-98314',
    date: '2026-06-22',
    items: [
      {
        product: DUMMY_PRODUCTS[0], // Acoustic Elite ANC Headphones
        quantity: 1
      },
      {
        product: DUMMY_PRODUCTS[7], // Glide Pro Wireless Mouse
        quantity: 1
      }
    ],
    subtotal: 379.98,
    tax: 30.40,
    shipping: 0.00,
    total: 410.38,
    shippingAddress: INITIAL_PROFILE.addresses[0],
    paymentMethod: 'Visa (**** 4242)',
    paymentStatus: 'paid',
    deliveryStatus: 'delivered',
    estimatedDelivery: '2026-06-25',
    trackingNumber: 'TRK-US-7783948',
    courierName: 'FedEx Premium',
    transactionId: 'TXN-98314-88492'
  },
  {
    id: 'ORD-12048',
    date: '2026-07-04',
    items: [
      {
        product: DUMMY_PRODUCTS[4], // Nexus Smart Home Hub
        quantity: 1
      }
    ],
    subtotal: 149.99,
    tax: 12.00,
    shipping: 9.99,
    total: 171.98,
    shippingAddress: INITIAL_PROFILE.addresses[0],
    paymentMethod: 'PayPal (s.jenkins@example.com)',
    paymentStatus: 'paid',
    deliveryStatus: 'shipped',
    estimatedDelivery: '2026-07-10',
    trackingNumber: 'TRK-US-1120938',
    courierName: 'DHL Express',
    transactionId: 'TXN-12048-33981'
  }
];
