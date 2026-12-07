export interface Speaker {
  name: string;
  designation: string;
  event: string;
  image: string;
  /** true for founders / investors / business leaders */
  entrepreneurial?: boolean;
}

export const speakersData: Speaker[] = [
  {
    name: "Aman Dhattarwal",
    designation: "Founder, Apna College & Apni Kaksha",
    event: "Consortium",
    image: "/assets/speakers/aman_dhattarwal.webp",
    entrepreneurial: true,
  },
  {
    name: "Anup Gupta",
    designation: "Managing Director, Nexus Venture Partners",
    event: "Consortium",
    image: "/assets/speakers/anup_gupta.webp",
    entrepreneurial: true,
  },
  {
    name: "Tharun Naik",
    designation: "Head of Marketing, Zerodha",
    event: "Consortium",
    image: "/assets/speakers/tharun_naik.webp",
    entrepreneurial: true,
  },
  {
    name: "Akshay Dongarwar",
    designation: "Tech Entrepreneur & Architect, Innovation Labs",
    event: "Consortium",
    image: "/assets/speakers/akshay_dongarwar.webp",
    entrepreneurial: true,
  },
  {
    name: "Ashish Bharatvanshi",
    designation: "Founder & Creative Director, Bharat Media",
    event: "Consortium",
    image: "/assets/speakers/ashish_bharatvanshi.webp",
    entrepreneurial: true,
  },
  {
    name: "Sohrab Sitaram",
    designation: "Co-Founder & Director, Keventer's",
    event: "Consortium",
    image: "/assets/speakers/sohrab_sitaram.webp",
    entrepreneurial: true,
  },
  {
    name: "Parimal Kalikar",
    designation: "Co-Founder, Licksters",
    event: "TEDxVNIT",
    image: "/assets/speakers/parimal_kalikar.webp",
    entrepreneurial: true,
  },
  {
    name: "Piyush Goyal",
    designation: "Union Minister of Commerce & Industry",
    event: "Consortium",
    image: "/assets/speakers/piyush_goyal.webp",
  },
  {
    name: "Dr. Kiran Bedi",
    designation: "First Female IPS Officer & 24th Lt. Governor of Puducherry",
    event: "Consortium",
    image: "/assets/speakers/kiran_bedi.webp",
  },
  {
    name: "Sanjay Arora",
    designation: "Commissioner of Police, Delhi Police / IPS",
    event: "Consortium",
    image: "/assets/speakers/sanjay_arora.webp",
  },
  {
    name: "Vijayashree Parmeshwar",
    designation: "Head of Human Resources, Corporate Leader",
    event: "Consortium",
    image: "/assets/speakers/vijayashree_parmeshwar.webp",
  },
  {
    name: "Simon Taufel",
    designation: "Five-time ICC Umpire of the Year",
    event: "Consortium",
    image: "/assets/speakers/simon_taufel.webp",
  },
  {
    name: "Jatin Sapru",
    designation: "Sports Presenter & Commentator, Star Sports",
    event: "Consortium",
    image: "/assets/speakers/jatin.webp",
  },
  {
    name: "Manya Singh",
    designation: "Femina Miss India",
    event: "TEDxVNIT",
    image: "/assets/speakers/manya.avif",
  },
  {
    name: "Pankhuri Gidwani",
    designation: "Miss Grand India International & Actor",
    event: "Consortium",
    image: "/assets/speakers/pankhuri.webp",
  },
  {
    name: "Tridha Choudhury",
    designation: "Actress & Model",
    event: "Consortium",
    image: "/assets/speakers/tridha.webp",
  },
  {
    name: "Ketakee Mateygaonkar",
    designation: "Marathi Singer & Actress",
    event: "TEDxVNIT",
    image: "/assets/speakers/ketakee_mateygaonkar.webp",
  },
];
