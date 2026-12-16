import heroVillas from "@/assets/hero-villas-night.jpg.asset.json";
import hedgewoodsVilla from "@/assets/hedgewoods-villa.jpg.asset.json";
import hedgewoodsClubhouse from "@/assets/hedgewoods-clubhouse.jpg.asset.json";
import hedgewoodsStreet from "@/assets/hedgewoods-street.jpg.asset.json";
import bhongir from "@/assets/bhongir-resort.jpg.asset.json";
import capitol from "@/assets/chavala-capitol.jpg.asset.json";
import exciga from "@/assets/exciga.jpg.asset.json";
import technopolis from "@/assets/technopolis.jpg.asset.json";
import galada from "@/assets/galada-towers.jpg.asset.json";
import ville from "@/assets/ville-babuji.jpg.asset.json";
import sreyas from "@/assets/sreyas.jpg.asset.json";
import srivas from "@/assets/srivas.jpg.asset.json";
import srikar from "@/assets/srikar.jpg.asset.json";
import krishna from "@/assets/krishna.jpg.asset.json";

export type ProjectCategory = "Residential" | "Commercial" | "Hospitality";
export type ProjectStatus = "Ongoing" | "Completed" | "Under Design";

export interface Project {
  slug: string;
  name: string;
  category: ProjectCategory;
  type: string;
  status: ProjectStatus;
  area: string;
  year: string;
  summary: string;
  description: string;
  image: string;
  gallery: { src: string; alt: string }[];
  facts: { label: string; value: string }[];
  features: { title: string; items: string[] }[];
  nearby: string[];
  address: string;
  rera?: string;
  brochureUrl?: string;
}

export const HERO_IMAGE = heroVillas.url;

export const PROJECTS: Project[] = [
  {
    slug: "chavala-hedgewoods",
    name: "Chavala Hedgewoods",
    category: "Residential",
    type: "Urban Villas",
    status: "Ongoing",
    area: "Kompally",
    year: "Ongoing",
    summary: "31 exclusive urban villas in a gated, guarded community wrapped in greenery.",
    description:
      "Located at Kompally, your home at Chavala Hedgewoods is one of the 31 exclusive urban villas carefully placed within the natural exuberance of space and foliage. The homes are equipped with every modern facility you'll need, and are surrounded by all the greenery you had ever wished for; not to mention the ultra modern elevations. Within the secured perimeters of this gated and guarded community you'll experience the true extent of luxury living and relish the joy of being blissfully close to nature.",
    image: hedgewoodsVilla.url,
    gallery: [
      { src: heroVillas.url, alt: "Chavala Hedgewoods villa street at night" },
      { src: hedgewoodsClubhouse.url, alt: "Chavala Hedgewoods club house" },
      { src: hedgewoodsStreet.url, alt: "Chavala Hedgewoods villa elevation" },
    ],
    facts: [
      { label: "Type", value: "Villas" },
      { label: "No. of villas", value: "31" },
      { label: "Land extent", value: "3.75 Acres" },
      { label: "Club house", value: "8,000 Sft" },
    ],
    features: [
      {
        title: "Club house",
        items: [
          "Multipurpose Hall",
          "Indoor Games Area",
          "Visitor Suites",
          "Fully Equipped Gym",
          "Terrace Swimming Pool",
          "Maintenance Office Room",
          "Plug N Play Office for Residents",
        ],
      },
      {
        title: "Outdoor features",
        items: [
          "Designer Landscape",
          "Outdoor BBQ Space",
          "Kids Play Area",
          "Outdoor Amphi-Theatre",
          "Basketball Half Court",
          "Outdoor Badminton Court",
        ],
      },
      {
        title: "Amenities",
        items: [
          "100% DG Back Up",
          "STP & WTP",
          "Solar power optional",
          "40 Feet Wide Internal Roads",
        ],
      },
    ],
    nearby: [
      "Hospital – 1.4 km",
      "CGR International School – 1.9 km",
      "Cine-Planet – 4 km",
      "Decathlon – 7 km",
      "Metro Cash N Carry – 8 km",
      "Outer Ring Road (Medchal Exit) – 8 km",
      "Gateway IT Park – 8 km",
    ],
    address: "Survey No: 63/P, Palm Meadows Rd, Hyderabad, Telangana 500014",
    rera: "P02200003964",
    brochureUrl: "https://www.chavalaventures.com/wp-content/uploads/2022/05/Chavala-Hedgewoods.pdf",
  },
  {
    slug: "chavala-capitol",
    name: "Chavala Capitol",
    category: "Commercial",
    type: "Commercial Building",
    status: "Completed",
    area: "Hitech City",
    year: "Completed",
    summary: "High-end office spaces with flexible floor plans at Guttala Begumpet.",
    description:
      "Located at Guttala Begumpet, Hitech City, this commercial space caters to all facets of prospering business. From functional and modern building design to the latest sustainable features, meticulously crafted to suit your business needs in an ideal location. This commercial complex's office spaces come with flexible floor plans, which is ideal for high-end offices.",
    image: capitol.url,
    gallery: [],
    facts: [
      { label: "Type", value: "Commercial Building" },
      { label: "Structure", value: "Stilt Parking + 4 Upper Floors" },
    ],
    features: [
      {
        title: "Amenities",
        items: ["Lift", "DG Power Back up", "Surveillance System", "24x7 Security"],
      },
    ],
    nearby: [
      "DMart – 1 km",
      "Canara Bank – 2 km",
      "NIFT – 2 km",
      "Hitech City Bus Stop – 2 km",
      "Metro Station Hitec City – 3 km",
      "PACE Hospitals, Hitech City – 3 km",
      "RGIA – 35 km",
    ],
    address: "Plot No. 14/P & 15/P, Survey No. 60, Guttala Begumpet, Serilingampally, Hyderabad – 500081",
  },
  {
    slug: "bhongir-resort",
    name: "Bhongir Resort",
    category: "Hospitality",
    type: "Resort",
    status: "Under Design",
    area: "Bhongir",
    year: "Under design",
    summary: "A hilltop lakeside retreat near the revered Yadadri temple.",
    description:
      "Located at the top of a hill at B.N. Thimmapur, Bhongir, this property is being designed on the lines of the famous Jungle Lodges and Resorts, Karnataka, to offer customers a unique experience of relaxation alongside the lake along with meditation facilities. With its close proximity to the revered Yadadri temple, this resort surely will provide customers with a serene experience.",
    image: bhongir.url,
    gallery: [],
    facts: [
      { label: "Type", value: "Resort" },
      { label: "Setting", value: "Hilltop, alongside the lake" },
    ],
    features: [],
    nearby: [],
    address: "B.N. Thimmapur, Bhongir, Telangana",
  },
  {
    slug: "exciga",
    name: "Exciga",
    category: "Commercial",
    type: "Corporate Office",
    status: "Completed",
    area: "Jubilee Hills",
    year: "2011",
    summary: "A commercial corporate office on Road No. 9, Jubilee Hills.",
    description:
      "Exciga is a commercial corporate office building consisting of Stilt + 3 Upper Floors at Road No. 9, Jubilee Hills, Hyderabad – 500 033.",
    image: exciga.url,
    gallery: [],
    facts: [
      { label: "Type", value: "Commercial Building" },
      { label: "Structure", value: "Stilt Parking + 3 Upper Floors" },
      { label: "Handover", value: "Sep 2011" },
    ],
    features: [],
    nearby: [
      "More Supermarket – 600 m",
      "Bus Stand – 1 km",
      "State Bank of India – 3 km",
      "Metro Station Jubilee Check Post – 3 km",
      "Apollo Hospital – 4.5 km",
      "Bharatiya Vidya Bhavan School – 5 km",
      "ORR – 10 km",
      "Airport – 32 km",
    ],
    address: "Exciga, Road No. 9, Jubilee Hills, Hyderabad – 500 033",
  },
  {
    slug: "technopolis-it-park",
    name: "Technopolis IT Park",
    category: "Commercial",
    type: "IT Park",
    status: "Completed",
    area: "Begumpet",
    year: "2001",
    summary: "A commercial office building in the heart of Begumpet.",
    description:
      "Technopolis IT Park is a commercial office building consisting of Cellar + Five Upper Floors at 1-10-74/B, Begumpet, Hyderabad – 500016.",
    image: technopolis.url,
    gallery: [],
    facts: [
      { label: "Type", value: "Commercial Building" },
      { label: "Structure", value: "Cellar Parking + 5 Upper Floors" },
      { label: "Handover", value: "March 2001" },
    ],
    features: [],
    nearby: [],
    address: "1-10-74/B, Begumpet, Hyderabad – 500016",
  },
  {
    slug: "galada-towers",
    name: "Galada Towers",
    category: "Commercial",
    type: "Commercial Building",
    status: "Completed",
    area: "Begumpet",
    year: "2001",
    summary: "Commercial offices with a supermarket at the doorstep in Begumpet.",
    description:
      "Galada Towers is a commercial office building consisting of Cellar + Five Upper Floors at 1-10-74/C, Begumpet, Hyderabad – 500016.",
    image: galada.url,
    gallery: [],
    facts: [
      { label: "Type", value: "Commercial Building" },
      { label: "Structure", value: "Cellar Parking + 5 Upper Floors" },
      { label: "Handover", value: "Aug 2001" },
    ],
    features: [],
    nearby: [
      "Ratnadeep Supermarket – at project",
      "Bus Stand – 1 km",
      "ICICI Bank – 2 km",
      "Metro Station Begumpet – 2 km",
      "Hyderabad Public School – 3 km",
      "Yashoda Hospital, Somajiguda – 4 km",
      "ORR – 15 km",
      "Airport – 33 km",
    ],
    address: "Galada Towers, 1-10-74/C, Begumpet, Hyderabad – 500016",
  },
  {
    slug: "ville-babuji-residency",
    name: "Ville Babuji Residency",
    category: "Residential",
    type: "Deluxe Flats",
    status: "Completed",
    area: "Begumpet",
    year: "1996",
    summary: "Deluxe residential flats in Begumpet, handed over in 1996.",
    description:
      "Ville Babuji Residency consists of Cellar + Five Upper Floors of deluxe residential flats at 1-10-74/E, Begumpet, Hyderabad – 500016.",
    image: ville.url,
    gallery: [],
    facts: [
      { label: "Type", value: "Residential Building" },
      { label: "Structure", value: "Cellar Parking + 5 Upper Floors" },
      { label: "Handover", value: "Nov 1996" },
    ],
    features: [],
    nearby: [
      "Best Supermarket – at project",
      "Bus Stand – 1 km",
      "ICICI Bank – 2 km",
      "Metro Station Begumpet – 2 km",
      "Hyderabad Public School – 3 km",
      "Yashoda Hospital, Somajiguda – 4 km",
      "ORR – 15 km",
      "Airport – 33 km",
    ],
    address: "Ville Babuji Residency, 1-10-74/E, Begumpet, Hyderabad – 500016",
  },
  {
    slug: "sreyas-apartments",
    name: "Sreyas Apartments",
    category: "Residential",
    type: "Apartments",
    status: "Completed",
    area: "Sindhi Colony",
    year: "Completed",
    summary: "48 deluxe flats and one high-end penthouse on Prendergast Road.",
    description:
      "Sreyas Apartments consists of Stilt + Four Upper Floors with 48 deluxe residential flats and one high-end penthouse serving the community there.",
    image: sreyas.url,
    gallery: [],
    facts: [
      { label: "Type", value: "Apartment Building" },
      { label: "Structure", value: "Stilt Parking + 4 Upper Floors" },
      { label: "Homes", value: "48 flats + 1 penthouse" },
    ],
    features: [],
    nearby: [
      "Bus Station – 1 km",
      "ICICI Bank – 2 km",
      "Metro Station Begumpet – 2 km",
      "Ratnadeep Supermarket – 3 km",
      "Hyderabad Public School – 3 km",
      "Yashoda Hospital, Somajiguda – 4 km",
      "ORR – 15 km",
      "RGIA – 33 km",
    ],
    address: "Sreyas Apartments, 80, Prendergast Road, Sindhi Colony, Begumpet, Secunderabad – 500003",
  },
  {
    slug: "srivas-apartments",
    name: "Srivas Apartments",
    category: "Residential",
    type: "Apartments",
    status: "Completed",
    area: "Tarnaka",
    year: "1988",
    summary: "50 residential flats in Tarnaka, close to Osmania University.",
    description:
      "Srivas Apartments consists of Stilt + Four Upper Floors with 50 residential flats at 12-13-262, Street No. 3, Tarnaka, Secunderabad – 500017.",
    image: srivas.url,
    gallery: [],
    facts: [
      { label: "Type", value: "Apartment Building" },
      { label: "Structure", value: "Stilt Parking + 4 Upper Floors" },
      { label: "Homes", value: "50 flats" },
      { label: "Handover", value: "Sep 1988" },
    ],
    features: [],
    nearby: [
      "More Supermarket – 600 m",
      "Innova Hospital – 750 m",
      "State Bank of India – 900 m",
      "Bus Stand – 950 m",
      "Metro Station Tarnaka – 2 km",
      "Osmania University – 2 km",
      "ORR – 24 km",
      "Airport – 33 km",
    ],
    address: "Srivas Apartments, 12-13-262, Street No. 3, Tarnaka, Secunderabad – 500017",
  },
  {
    slug: "srikar-apartments",
    name: "Srikar Apartments",
    category: "Residential",
    type: "Apartments",
    status: "Completed",
    area: "Tarnaka",
    year: "1988",
    summary: "50 residential flats on Street No. 3, Tarnaka.",
    description:
      "Srikar Apartments consists of Stilt + Four Upper Floors with 50 residential flats at 12-13-262, Street No. 3, Tarnaka, Secunderabad – 500017.",
    image: srikar.url,
    gallery: [],
    facts: [
      { label: "Type", value: "Apartment Building" },
      { label: "Structure", value: "Stilt Parking + 4 Upper Floors" },
      { label: "Homes", value: "50 flats" },
      { label: "Handover", value: "Sep 1988" },
    ],
    features: [],
    nearby: [
      "More Supermarket – 600 m",
      "Innova Hospital – 750 m",
      "State Bank of India – 900 m",
      "Bus Stand – 950 m",
      "Metro Station Tarnaka – 2 km",
      "Osmania University – 2 km",
      "ORR – 24 km",
      "Airport – 33 km",
    ],
    address: "Srikar Apartments, 12-13-262, Street No. 3, Tarnaka, Secunderabad – 500017",
  },
  {
    slug: "krishna-apartments",
    name: "Krishna Apartments",
    category: "Residential",
    type: "Apartments",
    status: "Completed",
    area: "Banjara Hills",
    year: "1988",
    summary: "36 deluxe flats on Road No. 4, Banjara Hills.",
    description:
      "Krishna Apartments consists of Cellar + Five Upper Floors with 36 deluxe residential flats at Road No. 4, Banjara Hills, Hyderabad – 500034.",
    image: krishna.url,
    gallery: [],
    facts: [
      { label: "Type", value: "Apartment Building" },
      { label: "Structure", value: "Cellar Parking + 5 Upper Floors" },
      { label: "Homes", value: "36 flats" },
      { label: "Handover", value: "Aug 1988" },
    ],
    features: [],
    nearby: [
      "HDFC Bank – 200 m",
      "Meridian School – 300 m",
      "Ratnadeep Supermarket – 450 m",
      "Bus Stand – 600 m",
      "Star Hospital – 1.3 km",
      "Metro Station Ameerpet – 3 km",
      "ORR – 11 km",
      "Airport – 29 km",
    ],
    address: "Krishna Apartments, Road No. 4, Banjara Hills, Hyderabad – 500034",
  },
];

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export const TESTIMONIALS = [
  {
    quote:
      "I would like to express my heartfelt gratitude to Chavala, who is the builder of my residence at Sreyas Apartments, Sindhi Colony. High quality construction has saved me from burdening my pocket with undue expenditure on maintenance.",
    name: "Himmatlal Chowda",
    role: "Businessman",
  },
  {
    quote:
      "Purchasing a living space in Ville Babuji, Begumpet built by Chavala Ventures has been the best decision of a lifetime. Everything here is free from undue problems. My wife is happy with space and I am happy to be stress-free.",
    name: "Dr. Seshagiri Sanka",
    role: "Ville Babuji Residency",
  },
  {
    quote:
      "The Chavala Ventures team is very much supportive and they handed over the apartment within the time, and they always committed to deliver the things and brands that they promised during booking of our flat.",
    name: "Lakshmi Kanth Maddali",
    role: "Project Lead, IBM India Pvt Ltd",
  },
  {
    quote:
      "In today's day and age, your commitment to quality has been very unique and it is what sets you apart from other builders. We absolutely love our new home and we will be proud to say that you made it all possible.",
    name: "Bhaskar Dutt Burra",
    role: "Retired Banker",
  },
  {
    quote:
      "The entire matter was handled very professionally, and we had very few problems during our stay of around five years at the premises. We could focus on our business and expansion in Hyderabad.",
    name: "J V Iyer",
    role: "CFO, Cyret Technologies (India) Pvt Ltd",
  },
] as const;
