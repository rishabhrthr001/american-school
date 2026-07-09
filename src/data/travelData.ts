/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Destination, TimelineItem, FaqItem, Testimonial, ProcessStep, FeatureItem } from '../types';

export const destinations: Destination[] = [
  {
    id: 'japan',
    title: 'Japan',
    subtitle: 'Tradition Meets Tomorrow',
    images: [
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=800', // Kyoto cherry blossoms
      'https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&q=80&w=800', // Tokyo
      'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&q=80&w=800'  // Mount Fuji
    ],
    tags: ['Cherry Blossoms', 'Tokyo Tech', 'Kyoto Shrines'],
    duration: '9 Days',
    price: 3850,
    rating: 4.9,
    description: 'A mind-opening exploration of Japan. Students will journey from the ultra-modern streets of Shibuya in Tokyo, engage in interactive science workshops, and speed via Shinkansen bullet train to Kyoto to sleep in a traditional ryokan, learn samurai history, and experience ancient tea ceremonies.',
    highlights: [
      'Shinkansen bullet train ride from Tokyo to Kyoto',
      'TeamLab Planets digital art sensory immersion',
      'Traditional sushi-making masterclass with certified chefs',
      'Peace Memorial Park and museum project in Hiroshima'
    ]
  },
  {
    id: 'singapore',
    title: 'Singapore',
    subtitle: 'The Eco-City of the Future',
    images: [
      'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&q=80&w=800', // Marina Bay
      'https://images.unsplash.com/photo-1565967511849-76a60a516170?auto=format&fit=crop&q=80&w=800'  // Gardens by the bay
    ],
    tags: ['Modern City', 'Universal Studios', 'Marina Bay', 'Green Tech'],
    duration: '8 Days',
    price: 3200,
    rating: 4.8,
    description: 'An immersive study of future sustainability and urban design. Explore the futuristic Gardens by the Bay, analyze eco-architectural wonders, participate in a robotics and smart-nation seminar, and cap off the trip with a thrilling team-building day at Universal Studios.',
    highlights: [
      'Behind-the-scenes VIP tour of Gardens by the Bay eco-domes',
      'Robotics workshop at the National University of Singapore (NUS)',
      'Night Safari wildlife conservation study',
      'Sentosa Island team adventure challenge'
    ]
  },
  {
    id: 'switzerland',
    title: 'Switzerland',
    subtitle: 'Alpine Science & Peaks',
    images: [
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800', // Swiss Alps
      'https://images.unsplash.com/photo-1483168527879-c66136b56105?auto=format&fit=crop&q=80&w=800'  // Lauterbrunnen
    ],
    tags: ['Mountains', 'Alpine Lakes', 'CERN Lab', 'Adventure'],
    duration: '10 Days',
    price: 4600,
    rating: 5.0,
    description: 'Combining high-altitude outdoor adventure with groundbreaking physics. Hike beneath the shadow of the Matterhorn, kayak across Lake Geneva, and visit the renowned CERN laboratory where particle physics is born, creating a bridge between pure adventure and advanced science education.',
    highlights: [
      'Guided educational tour of CERN Particle Physics Lab in Geneva',
      'Alpine glacier walking with professional Swiss mountain guides',
      'Kayaking and water quality studies on Lake Lucerne',
      'Visit to a traditional Swiss alpine dairy farm & cheese making'
    ]
  },
  {
    id: 'greece',
    title: 'Greece',
    subtitle: 'Cradle of Civilization',
    images: [
      'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80&w=800', // Athens Acropolis
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800'  // Beaches
    ],
    tags: ['Ancient History', 'Mediterranean Coast', 'Acropolis'],
    duration: '9 Days',
    price: 3450,
    rating: 4.7,
    description: 'Bring ancient history and classical philosophy to life. Walk the steps of Socrates in Athens, perform in the ancient amphitheater of Delphi, learn sailing navigation fundamentals off the Peloponnese coast, and study sustainable organic farming in olive groves.',
    highlights: [
      'Private sunrise entry to the Acropolis & New Acropolis Museum',
      'Delphic oracle archaeology treasure hunt challenge',
      'Mediterranean sailing and marine ecology workshop',
      'Traditional olive oil harvest and Greek culinary workshop'
    ]
  },
  {
    id: 'norway',
    title: 'Norway',
    subtitle: 'Fjords & Northern Lights',
    images: [
      'https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?auto=format&fit=crop&q=80&w=800', // Fjords
      'https://images.unsplash.com/photo-1482355346928-701986401f1d?auto=format&fit=crop&q=80&w=800'  // Aurora Borealis
    ],
    tags: ['Northern Lights', 'Fjords', 'Glacier Hiking', 'Climate Science'],
    duration: '9 Days',
    price: 4100,
    rating: 4.9,
    description: 'An absolute masterpiece of wilderness immersion and arctic science. Students will study glacial erosion on majestic fjords, navigate rigid inflatable boats (RIB) through arctic waterways, and participate in overnight Northern Lights observation camps with space scientists.',
    highlights: [
      'Overnight arctic wilderness dome camp under the Aurora Borealis',
      'Fjord-scale climate change and glacier research project',
      'Viking maritime history and longboat building masterclass',
      'Coastal sea kayak expedition in Geirangerfjord'
    ]
  },
  {
    id: 'europe-tour',
    title: 'Europe Grand Expedition',
    subtitle: 'The Ultimate Continental Journey',
    images: [
      'https://images.unsplash.com/photo-1486299267070-83823f5448dd?auto=format&fit=crop&q=80&w=800', // London Big Ben
      'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=800'  // Paris Eiffel
    ],
    tags: ['Multi-Country', 'London', 'Paris', 'Rome', 'Cultural Mastery'],
    duration: '14 Days',
    price: 5900,
    rating: 4.9,
    description: 'A spectacular multi-country odyssey connecting Europe’s major intellectual capitals. Journey seamlessly from London’s historical parliaments to Paris’s Louvre, across the scenic Alps, ending with Rome’s classical ruins. Designed to build global fluency.',
    highlights: [
      'Eiffel Tower sunset climb and private Seine dinner cruise',
      'Louvre museum treasure hunt & Da Vinci code seminar',
      'High-speed Eurostar cross-channel train experience',
      'Roman Colosseum and Forum private archaeological workshop'
    ]
  }
];

export const upcomingTrips: TimelineItem[] = [
  {
    id: 'trip-1',
    title: 'Japan & Singapore',
    date: 'April 6 – April 14, 2026',
    duration: '9 Days',
    price: 4250,
    seatsLeft: 4,
    totalSeats: 25,
    description: 'Our flagship spring cherry blossom and future tech expedition.',
    type: 'expedition'
  },
  {
    id: 'trip-2',
    title: 'Grand Europe Tour',
    date: 'March 20 – April 2, 2026',
    duration: '14 Days',
    price: 5900,
    seatsLeft: 6,
    totalSeats: 30,
    description: 'A multi-capital European expedition spanning London, Paris, and Rome.',
    type: 'expedition'
  },
  {
    id: 'trip-3',
    title: 'Prom Party & Leadership Summit 2026',
    date: 'May 30 – June 1, 2026',
    duration: '3 Days',
    price: 650,
    seatsLeft: 12,
    totalSeats: 80,
    description: 'Unlocking student potential with a world-class formal gala and workshops.',
    type: 'party'
  },
  {
    id: 'trip-4',
    title: 'Summer Alpine Leadership Camp',
    date: 'July 10 – July 24, 2026',
    duration: '14 Days',
    price: 3100,
    seatsLeft: 8,
    totalSeats: 40,
    description: 'High-altitude team challenges, survival training, and science in Switzerland.',
    type: 'camp'
  }
];

export const whyChooseUs: FeatureItem[] = [
  {
    id: 'safe-secure',
    title: 'Safe & Secure',
    description: 'Highest industry safety standards with dynamic risk assessments, emergency tracking, and strict chaperone-to-student ratios.',
    iconName: 'Shield'
  },
  {
    id: 'expert-guides',
    title: 'Experienced Guides',
    description: 'Lead guides hold advanced certifications in wilderness first-aid, youth pedagogy, and local history.',
    iconName: 'Compass'
  },
  {
    id: 'educational',
    title: 'Educational Activities',
    description: 'Every trip is curated with local professors and scientists, providing school-accredited global learning.',
    iconName: 'GraduationCap'
  },
  {
    id: 'leadership',
    title: 'Leadership Development',
    description: 'Students take charge of daily mapping, group dynamics, and project logs, fostering executive confidence.',
    iconName: 'Award'
  },
  {
    id: 'international',
    title: 'International Experiences',
    description: 'Deep local engagement like private homestays, language circles, and direct community service initiatives.',
    iconName: 'Globe'
  },
  {
    id: 'support-24-7',
    title: '24/7 Support',
    description: 'A dual-operator desk on duty around the clock in Washington DC and local regions to update and help parents.',
    iconName: 'PhoneCall'
  },
  {
    id: 'accommodations',
    title: 'Verified Accommodation',
    description: 'We audit and secure private floors in premium, highly rated, gated eco-lodges, hotels, and traditional ryokans.',
    iconName: 'Home'
  },
  {
    id: 'planning',
    title: 'Professional Planning',
    description: 'Every logistic—from flight connections to dietary accommodations—is managed meticulously by certified travel architects.',
    iconName: 'Briefcase'
  }
];

export const testimonials: Testimonial[] = [
  {
    id: 't-1',
    author: 'Eleanor Vance',
    relation: 'Mother of Chloe (Age 15, Japan Expedition)',
    content: 'Our daughter came back much more confident, self-reliant, and inspired about engineering. The organization, professional chaperones, and constant communication were exceptional.',
    stars: 5,
    trip: 'Japan & Singapore Spring',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 't-2',
    author: 'Dr. Marcus Reynolds',
    relation: 'Father of Justin (Age 17, Swiss Summit)',
    content: 'The safest and most memorable experience for our son. He stood under glaciers and visited CERN! The educational value of this expedition far surpassed standard high school curricula.',
    stars: 5,
    trip: 'Alpine Science Camp',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 't-3',
    author: 'Sarah Jenkins',
    relation: 'Mother of Liam (Age 14, Greece Ancient History)',
    content: 'Highly recommended for students who love adventure but want depth. The prep material was clear, and Liam returned with a massive appetite for archaeology and classical history.',
    stars: 5,
    trip: 'Ancient Greece Expedition',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150'
  }
];

export const journeySteps: ProcessStep[] = [
  {
    id: 1,
    title: 'Choose Destination',
    description: 'Explore our curated roster of educational journeys, expeditions, and leadership camps tailored for students 12-18.',
    detail: 'Download the comprehensive curriculum guide and watch student video logs to choose the perfect alignment with your child\'s scholastic interests.'
  },
  {
    id: 2,
    title: 'Secure Registration',
    description: 'Fill out health, academic, and interest profiles, and complete parent approval paperwork through our secure onboarding system.',
    detail: 'Our staff coordinates with schools, guides parents through payment installments, and assists with passport or visa compliance early on.'
  },
  {
    id: 3,
    title: 'Travel with Experts',
    description: 'Depart together under the safe guidance of our veteran expedition leaders, local academic specialists, and peers.',
    detail: 'Chaperones update parents daily via our private app channel, streaming high-res photos, health milestones, and academic reflections.'
  },
  {
    id: 4,
    title: 'Create Memories',
    description: 'Return with a formal capstone portfolio, lifetime global friendships, academic certificates, and a broader worldview.',
    detail: 'Students join the ASE Alumni network, gaining access to college recommendation assistance, internship postings, and global meetups.'
  }
];

export const faqList: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Who can join American School Expedition trips?',
    answer: 'Our programs are specifically custom-designed for middle school and high school students aged 12 to 18. Students are divided into age-appropriate peer groups during expeditions to maximize learning, safety, and healthy socialization.',
    category: 'general'
  },
  {
    id: 'faq-2',
    question: 'What is included in the base program price?',
    answer: 'The program price is fully inclusive. It covers all luxury accommodations (verified, private student-only floors), three nutritious chef-curated meals daily plus snacks, all local ground transportation (like high-speed bullet trains), all museum/activity admissions, workshop fees, safety equipment, and certified chaperone coverage 24/7.',
    category: 'trips'
  },
  {
    id: 'faq-3',
    question: 'Are international round-trip flights included?',
    answer: 'To accommodate students joining from different cities across North America, flights are not included in the baseline land package. However, we coordinate supervised "Group Flights" led by our staff departing from major hubs (JFK, LAX, ORD, IAD). You can choose to join our group flights or book custom flights for your child.',
    category: 'booking'
  },
  {
    id: 'faq-4',
    question: 'How safe are the trips and how do you handle emergencies?',
    answer: 'Safety is our absolute cornerstone. We maintain a strict 1:6 chaperone-to-student ratio. Our staff are certified Wilderness First Responders (WFR) and carry satellite communication devices. We partner with elite local pediatric clinics, secure premium private floors in hotels, and pre-register every route with local law enforcement and international medical response networks.',
    category: 'safety'
  },
  {
    id: 'faq-5',
    question: 'Can parents easily contact students and chaperones during the trip?',
    answer: 'Yes! We maintain a live, secure private travel stream on our parent portal. Here, chaperones upload high-resolution photo logs, daily health summaries, and geographic updates three times a day. Students are also allocated specific evening communication slots to video-call home without disrupting the educational immersion.',
    category: 'safety'
  },
  {
    id: 'faq-6',
    question: 'How do payments, installments, and cancellation policies work?',
    answer: 'We offer flexible interest-free monthly installment plans to help families distribute the travel costs. A deposit of $500 secures a seat. We also provide "Cancel for Any Reason" travel insurance coverage upgrades up to 14 days before departure for ultimate peace of mind.',
    category: 'booking'
  }
];

export const galleryImages = [
  {
    url: 'https://images.unsplash.com/photo-1475503572774-15a45e5d60b9?auto=format&fit=crop&q=80&w=800',
    title: 'Alpine Hiking in Switzerland',
    category: 'Mountains',
    spanClass: 'md:col-span-2 md:row-span-2'
  },
  {
    url: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&q=80&w=800',
    title: 'Exploring Tokyo Tech Hubs',
    category: 'Japan temples',
    spanClass: 'md:col-span-1 md:row-span-1'
  },
  {
    url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800',
    title: 'Student Team Campfire Chat',
    category: 'Camping',
    spanClass: 'md:col-span-1 md:row-span-2'
  },
  {
    url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=800',
    title: 'Summer Leadership Gala Dinner',
    category: 'Students',
    spanClass: 'md:col-span-2 md:row-span-1'
  },
  {
    url: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&q=80&w=800',
    title: 'Sustainability Tour in Singapore',
    category: 'Group photos',
    spanClass: 'md:col-span-1 md:row-span-1'
  },
  {
    url: 'https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?auto=format&fit=crop&q=80&w=800',
    title: 'Cruising the Fjords of Norway',
    category: 'Cruises',
    spanClass: 'md:col-span-1 md:row-span-2'
  },
  {
    url: 'https://images.unsplash.com/photo-1483168527879-c66136b56105?auto=format&fit=crop&q=80&w=800',
    title: 'Arctic Snow Expedition Group',
    category: 'Snow',
    spanClass: 'md:col-span-2 md:row-span-1'
  }
];
