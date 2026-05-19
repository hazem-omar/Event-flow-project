export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  venue: string;
  price: number | 'Free';
  category: string;
  tags: string[];
  image: string;
  organizer: string;
  ticketsLeft: number;
  status: 'Active' | 'Draft' | 'Past';
  revenue?: number;
  capacity: number;
  sold: number;
}

export const mockEvents: Event[] = [
  {
    id: '1',
    title: "Neon Velocity: The 2024 Tech-Music Fusion",
    description: "Experience the intersection of bleeding-edge synthesis and immersive digital architecture in the heart of the city. Neon Velocity isn't just a concert; it's a sensory immersion designed for the modern explorer.",
    date: "August 24, 2024",
    time: "20:00 - 02:00",
    location: "Neo City Metro",
    venue: "Grand Horizon Pavilion",
    price: 149.00,
    category: "Technology & Electronic Music",
    tags: ["Digital Art", "Concert"],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC2aRX9StZsP9xp0a36NXKG48TxK-MAFdUXznWkz8lSj9qOE65uf7S3isOMj3OiAsWpMTyL4eI9mfDz37xBDz4e5algn59XJkVPCHZpIIU6C-W3w8cCy8dTPV5EBD4__FYMwUQFGk69kWENjK0PCJa6RELkAcKQoh4ABOzOf5we_MJ7BL9oUVILNqI4F88kB_70J8IhirRTYREvTUoU-QMTD_NVr0vN-rRC2CJPR_MU5zUlqSSgOkKmLcS1iqbQW-XSGGSj-O9VlN7L",
    organizer: "Sarah Mitchell",
    ticketsLeft: 84,
    status: 'Active',
    revenue: 12450.00,
    capacity: 500,
    sold: 450
  },
  {
    id: '2',
    title: "Global Tech Summit 2024",
    description: "Connect with industry leaders and explore the latest in AI, Blockchain, and Sustainable Tech.",
    date: "Oct 15 - 17, 2024",
    time: "09:00 - 18:00",
    location: "New York, NY",
    venue: "Javits Center",
    price: 299.00,
    category: "Tech",
    tags: ["AI", "Networking"],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDXcLrbHg6uBoLj5g2RTI2hIcmQCzko-s8wn8hHa8UzavIIGpDKaqz5cFeuWqB5e04jl09XFqb-V8q1hL2fl5LPcNpGSk7DpbXz4V1Y3ICVd2oizDPnrh_VE9BA19xaVSiMdsFIXC_Gs63eV3eyU1NKidEq6rQYBw4e-ZQcQ_sf1en-5T3U4NWxkkHqFML9u3B6kY3W5Zl1NcUvZlCDJNyU_4HfWxiGMbOMvCx_Dip7NDjTBVnXTO5RbLrSVd3N5-5NTdwlXxZfYSFN",
    organizer: "TechVentures Pro",
    ticketsLeft: 120,
    status: 'Active',
    revenue: 45000.00,
    capacity: 1000,
    sold: 880
  },
  {
    id: '3',
    title: "Neon Symphony Night",
    description: "An ethereal indoor music performance with thousands of tiny suspended glowing lights.",
    date: "Nov 02, 2024",
    time: "20:00 PM",
    location: "London, UK",
    venue: "Royal Hall",
    price: 85.00,
    category: "Music",
    tags: ["Classical", "Immersive"],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCmZ7G8HTWNUn5AInJTzVOZVW5ZMueyVAzeo7HeXhyfx0LgSNFrGm3RlM1qKvF8TeEoOzIyYg_2LSS6NNEg1SCXJBMAYpMoYKvG5Pml3a1z_jT8h7WmbnbHVvg2sqPxsMUgWkBzJ1m1bozEmxWS5XrnH-jsvcoC33jFoK51AxDvTKg48P36gC3qvxuwgAvbUzjDq9NKFA5AtZvGGqarc_owDdeJSljXEpcids_-QQLO3xtzq5Bqg4gNBAujCsAeLXtdF1Y1_MGBZYjb",
    organizer: "LuxeLiving Events",
    ticketsLeft: 24,
    status: 'Active',
    revenue: 8210.00,
    capacity: 200,
    sold: 176
  },
  {
    id: '4',
    title: "Design Thinking Lab",
    description: "A collaborative workshop focusing on user-centric design methodologies.",
    date: "Oct 28, 2024",
    time: "10:00 AM",
    location: "San Francisco, CA",
    venue: "Creative Loft",
    price: 150.00,
    category: "Workshop",
    tags: ["Design", "UI/UX"],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuARgUQ_s58lTPLtmxDX14_3I1PP08jpLHf0CYxfd6_yeQbNxWeWL6KaO2ltBI-Ua-ertCjNJ9fVRQjrVAlh_fdAbDGLiKSGS9_BpuejhQl9ADRsAiMiu9ZiOvsFONlgQWf6BnI4RpFz91pY2MdN9VC3qBlFfUX1FRg8rlkkJdNMU168lxhaEcuSJXllFcIFCIxCXq8quF7W0kfCOUkHwMAJsA-L65iFnqiro0Zd5LELNOcI8fViX3s-O4ovtihmUE-nJHhi6fNteAcq",
    organizer: "Design Collective",
    ticketsLeft: 5,
    status: 'Active',
    revenue: 3750,
    capacity: 30,
    sold: 25
  },
  {
    id: '5',
    title: "Urban Food Festival",
    description: "A celebration of global cuisines and local street food culture.",
    date: "Sep 30, 2024",
    time: "12:00 PM",
    location: "Brooklyn, NY",
    venue: "Brooklyn Piers",
    price: 'Free',
    category: "Social",
    tags: ["Food", "Festival"],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBhk6fDZ1TX8lqbQhwpWuisJclIx6lLUyL0hXGRcm3FA-IE7buxUNEghhW8Nqj8ipOX3066BmutB1VWkAGC7dxzdMQs3CPDDLfbeysX09P34l0IejUAfNDM7x7iESUbz-ACvrUMj_pLyv9g8aQjTgWvvxmlDYe93UyC5eDPYWUw1_QYOHw4cVLj9xvtgsg4kiAjaoACFKiXfMjMWuiT4zLvuTVzoR3_nweYr5Bf6cb2ivGHESAc5zGtilVW70pVw_bg8Bj2hMPnFhRt",
    organizer: "Community Events Hub",
    ticketsLeft: 500,
    status: 'Active',
    revenue: 0,
    capacity: 2000,
    sold: 1500
  }
];

export const mockUser = {
  name: "Alex Thompson",
  role: "Participant", // Participant, Organizer, Admin
  email: "alex@example.com",
  avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBjt2nxO2DlgnRPw05le7Xr1krPXCsI-6eDj3-OZLBQj4s9YUF8tkUTrLqbNz_x9misGyYZ64QFu5atCy_cjh8umwndbQm-CA4szF82FpMHMDUfvnNjzGACNYa6NlERho5oA-vRPopRSXE1qA6PYtvNxqh_STA8XcltZnMbwT8XJzUDGcZoNaKT_6d5UO7WLYG-5nwoKKNgy04v2hTYm_rOCmAvBaPrS0YnOVYRHoHRaB37-M2SKp5Fsy-vkl37vVf5dJcCiM8vRcFC",
  tickets: [
    { id: '1', eventId: '1', type: 'Standard', seat: 'A2 / 14 / 08', qrCode: 'QR_123' },
    { id: '2', eventId: '2', type: 'VIP Pass', seat: 'VIP-05', qrCode: 'QR_456' }
  ],
  favorites: ['3', '4', '5'],
  notifications: [
    { id: '1', title: 'Ticket Purchased', message: 'Alex Johnson bought a VIP pass for Neon Summer', time: '2 mins ago', type: 'ticket' },
    { id: '2', title: 'Event Approved', message: 'Your Tech Summit 2024 is now live and public.', time: '1 hour ago', type: 'success' }
  ]
};

export interface ManagedUser {
  id: string;
  name: string;
  email: string;
  role: 'Organizer' | 'Participant';
  status: 'Pending' | 'Approved' | 'Rejected';
  joinedDate: string;
  avatar?: string;
}

export const mockUsers: ManagedUser[] = [
  {
    id: 'u1',
    name: 'Sarah Mitchell',
    email: 'sarah.m@events.com',
    role: 'Organizer',
    status: 'Approved',
    joinedDate: 'Jan 12, 2024',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 'u2',
    name: 'Marcus Chen',
    email: 'marcus.c@tech.io',
    role: 'Organizer',
    status: 'Pending',
    joinedDate: 'May 01, 2024',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 'u3',
    name: 'Emma Wilson',
    email: 'emma.w@design.com',
    role: 'Participant',
    status: 'Approved',
    joinedDate: 'Mar 15, 2024',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 'u4',
    name: 'David Okafor',
    email: 'david.o@community.org',
    role: 'Organizer',
    status: 'Rejected',
    joinedDate: 'Feb 20, 2024',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 'u5',
    name: 'Elena Rodriguez',
    email: 'elena.r@music.co',
    role: 'Participant',
    status: 'Pending',
    joinedDate: 'May 04, 2024',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'
  }
];
