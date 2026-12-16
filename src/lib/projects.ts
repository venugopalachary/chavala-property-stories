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
import hwClubDusk from "@/assets/hedgewoods-clubhouse-dusk.jpg.asset.json";
import hwEntrance from "@/assets/hedgewoods-entrance.jpg.asset.json";
import hwLawn from "@/assets/hedgewoods-lawn.jpg.asset.json";
import hwAerial from "@/assets/hedgewoods-aerial-courts.jpg.asset.json";
import hwBasketball from "@/assets/hedgewoods-basketball.jpg.asset.json";
import hwBadminton from "@/assets/hedgewoods-badminton.jpg.asset.json";
import planEastAlt from "@/assets/plan-east-alternate.jpg.asset.json";
import planEast711 from "@/assets/plan-east-7-11.jpg.asset.json";
import planEastTypical from "@/assets/plan-east-typical.jpg.asset.json";
import planEast31 from "@/assets/plan-east-31.jpg.asset.json";
import planWest1315 from "@/assets/plan-west-13-15.jpg.asset.json";
import planWestTypical from "@/assets/plan-west-typical.jpg.asset.json";
import planWest1216 from "@/assets/plan-west-12-16.jpg.asset.json";
import planClub from "@/assets/plan-clubhouse.jpg.asset.json";
import capitolStreet from "@/assets/chavala-capitol-street.jpg.asset.json";
import capitolSide from "@/assets/chavala-capitol-side.jpg.asset.json";
import clientLakshmi from "@/assets/client-lakshmi-kanth.jpg.asset.json";
import clientIyer from "@/assets/client-jv-iyer.jpg.asset.json";
import clientBhaskar from "@/assets/client-bhaskar-dutt.jpg.asset.json";
import clientSiddharth from "@/assets/client-siddharth-ruparel.jpg.asset.json";
import clientDepur from "@/assets/client-depur-hara-prasad.jpg.asset.json";
import clientGalla from "@/assets/client-galla-mohan-kumar.jpg.asset.json";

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
  /** Floor plans, opened full screen from the project page. */
  plans?: { src: string; label: string; detail: string }[];
  facts: { label: string; value: string }[];
  features: { title: string; items: string[] }[];
  nearby: string[];
  address: string;
  rera?: string;
  brochureUrl?: string;
}

export const HERO_IMAGE = heroVillas.url;
export const HERO_IMAGE_SECOND = hwClubDusk.url;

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
      { src: hwClubDusk.url, alt: "Chavala Hedgewoods club house at dusk" },
      { src: hedgewoodsStreet.url, alt: "Chavala Hedgewoods villa elevation" },
      { src: hwEntrance.url, alt: "Entrance gate of Chavala Hedgewoods" },
      { src: hedgewoodsClubhouse.url, alt: "Chavala Hedgewoods club house" },
      { src: hwLawn.url, alt: "Landscaped lawn between the villas" },
      { src: hwAerial.url, alt: "Aerial view of the courts and landscape" },
      { src: hwBasketball.url, alt: "Basketball half court" },
      { src: hwBadminton.url, alt: "Outdoor badminton court" },
    ],
    plans: [
      { src: planEastTypical.url, label: "Typical east facing", detail: "Plot 300 sq. yds · Built-up 4,681 sq. ft" },
      { src: planEast31.url, label: "East facing — plot 31", detail: "Plot 300 sq. yds · Built-up 4,700 sq. ft" },
      { src: planEastAlt.url, label: "East facing (alternate) — plots 8, 9, 10", detail: "Plot 346.66 sq. yds · Built-up 5,276 sq. ft" },
      { src: planEast711.url, label: "East facing — plots 7, 11", detail: "Plot 400 sq. yds · Built-up 6,132 sq. ft" },
      { src: planWestTypical.url, label: "Typical west facing", detail: "Plot 300 sq. yds · Built-up 4,600 sq. ft" },
      { src: planWest1315.url, label: "West facing — plots 13, 14, 15", detail: "Plot 346.66 sq. yds · Built-up 5,341 sq. ft" },
      { src: planWest1216.url, label: "West facing — plots 12, 16", detail: "Plot 400 sq. yds · Built-up 6,132 sq. ft" },
      { src: planClub.url, label: "Club house", detail: "Ground to terrace floor plans" },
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
    gallery: [
      { src: capitolStreet.url, alt: "Chavala Capitol seen from the street" },
      { src: capitolSide.url, alt: "Chavala Capitol side elevation" },
    ],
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

export interface Testimonial {
  name: string;
  role: string;
  /** Short pull quote for the home page. */
  quote: string;
  /** The full letter, one paragraph per entry. */
  letter: string[];
  photo?: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Lakshmi Kanth Maddali",
    role: "Project Lead, IBM India Pvt Ltd",
    photo: clientLakshmi.url,
    quote:
      "Chavala Ventures is the one which we have chosen and we never regretted for that. They handed over the apartment within the time and always delivered the things and brands they promised.",
    letter: [
      "Hi Anirudh! I'm very much happy here to share my experience with you. We really had the pleasure of having our “Petals Apartment” constructed and headed by Mr. Anirudh Gupta.",
      "As everyone knows, owning a house is everyone's dream and to get the dream fulfilled we need a torch bearer who should be loyal, dedicated and an experienced professional builder. Chavala Ventures is the one which we have chosen and we never regretted for that.",
      "The Chavala Ventures team is very much supportive and they handed over the apartment within the time and they always committed to deliver the things and brands that they promised during booking of our flat. They are always open to our thoughts and give value to them.",
      "Mr. Anirudh in particular was more like a friend and we could reach him any time to seek clarifications or advice. We have no hesitation in recommending Chavala Ventures to anyone interested to fulfill their dream house.",
      "Thanks once again to Mr. Anirudh Gupta and the team of Chavala Ventures, further I wish them all the success in their future projects.",
    ],
  },
  {
    name: "J V Iyer",
    role: "CFO, Cyret Technologies (India) Pvt Ltd",
    photo: clientIyer.url,
    quote:
      "The entire matter was handled very professionally, and we had very few problems during our stay of around five years at the premises. We could focus on our business and expansion in Hyderabad.",
    letter: [
      "We are a 20 year old software solutions multinational company dealing in Oracle ERP.",
      "As part of expanding our presence in India, we decided to open an office in Hyderabad in 2009. After extensive search, we were able to locate a good office in Begumpet, a prime locality belonging to Babuji Estates. Mr Jai Gupta, the owner, extended all possible courtesies to us and showcased the available options. We concluded the agreement with them, and we wish to mention that we could focus on our business and expansion in Hyderabad based on the comfort that we had a sustainable office premises which could help us to grow our business.",
      "The entire matter was handled very professionally, and we had very few problems during our stay of around five years at the premises. But for the fact that we purchased our own office, we would have been happy to continue with them.",
      "Wishing Mr Jai Gupta and his family and colleagues the very best.",
    ],
  },
  {
    name: "Bhaskar Dutt Burra",
    role: "Retired Banker",
    photo: clientBhaskar.url,
    quote:
      "In today's day and age, your commitment to quality has been very unique and it is what sets you apart from other builders. We absolutely love our new home.",
    letter: [
      "I have a few moments, to write an appreciation and thanks to you for all that you did to bring our dreams to reality, in the form of an apartment at Petals, Manikonda.",
      "In today's day and age, your commitment to quality has been very unique and it is what sets you apart from other builders. We absolutely love our new home and we will be proud to say that you made it all possible.",
      "Thank you for building our wonderful home, while we look forward to many great memories here. You're a wonderful team and you've made this experience a totally positive one in delivering the structure in time and on time bound completion with perfection.",
      "At the closure, the process of registration of the sale deed has been very surprisingly a pleasant experience. The coordination between the sales team and the registration team has been very good. We did not feel any strain, which is the norm in most cases, when we went to the registration office.",
      "All in all an outstanding project by you, an outstanding developer. From the negotiations for the purchase price of the house through the closing process and the punch list, you were a pleasure to work with.",
      "I am a very happy resident in this property and recommend the same to anyone prospecting to live in your future projects. Your after sale services have also been commendable.",
    ],
  },
  {
    name: "Siddharth Harshad Ruparel",
    role: "Project Consultant",
    photo: clientSiddharth.url,
    quote:
      "Respect, integrity, transparency, logic and astute business sense are just a few traits that make up Anirudh. One can learn and grow with him not just professionally but also personally.",
    letter: [
      "I share a very special relationship with Anirudh. He is a dear friend and a wise professional. Anirudh and I gel so well because we both grew up in an environment conducive to business and technology. Future oriented and future ready.",
      "We have worked together on important projects that not only provided us freedom to exercise our skills and knowledge, but also explore our ambitions and vision.",
      "Anirudh is one of those very few people I have met in my life who face everything with a smile — a quality I most admire in him. His technical know-how, skills, abilities, expertise and his excellent attitude make him irresistible to work with.",
      "Respect, integrity, transparency, logic and astute business sense are just a few traits that make up Anirudh. He has grown leaps and bounds in his domain of expertise and I believe that the sky truly is the limit for him.",
      "I wish we cross paths again and possibly work together in delivering projects that redefine business and communities in our markets. I wish him all the luck and lots of love.",
    ],
  },
  {
    name: "Depur Hara Prasad IFS",
    role: "Principal Chief Conservator of Forests & HOFF, Assam",
    photo: clientDepur.url,
    quote:
      "Thanks to him the building came into being floor by floor like a well orchestrated symphony under a master composer. Despite the pandemic, the project was completed on time.",
    letter: [
      "It all started with my accidental visits to Paris, architectural capital of the world. The serene facades, exquisite balconies with captivating grill motifs and pleasant painting schemes overwhelmed me. Needless to say, they would eventually be amalgamated into my residential building near Apollo Hospitals, Jubilee Hills. But the exercise needed an adroit and astute builder with an imagination.",
      "Anirudh, endowed with the capabilities of translating the fascinations into reality without forgoing the principles of robust structural engineering and living comforts, ended the search. It helped that he is a quintessential builder with integrity and commitment.",
      "Diligent planning from conceptualization to the end and strict adherence to the sacred timelines are the hallmarks of Anirudh's enterprise. Despite the constraints arising out of the pandemic, the project was completed on time due to his untiring efforts.",
      "He put up with my nuanced demands of perfection and finer detailing and yet came out with a pragmatic end product owing to unlimited patience, receptivity and innovativeness.",
      "It is no overstatement to admit that the building upon completion was the closest to my fascination. Thanks to him the building came into being floor by floor like a well orchestrated symphony under a master composer.",
      "Anirudh commands a team of committed skilled persons working willfully and faithfully on account of his empathy and honesty in the dealings. In all, we enjoyed working with him during and after the project and sincerely wish that he would grow higher and stronger in future projects.",
    ],
  },
  {
    name: "Galla Mohan Kumar",
    role: "RM-SME, State Bank of India",
    photo: clientGalla.url,
    quote:
      "After hearing the nightmarish experiences of my friends while buying a house, I was very skeptical. Today, my family thanks me for taking the best decision then.",
    letter: [
      "After hearing the nightmarish experiences of my friends and acquaintances while buying a house, I was very skeptical. The horror stories of builders' unfulfilled promises, poor quality material and more always scared me. However, Chavala Ventures is fortunately not one of them.",
      "When my friend gave me the assurance of their credibility, I bought my dream home from Chavala Ventures. Today, my family thanks me for taking the best decision then. Buying a home is one of the most important decisions of a lifetime. Thankfully, I did not ruin it; thanks to Chavala Ventures. The material they used is high in quality and completely satisfactory.",
      "I extend my heartfelt gratitude to them for helping me through the crucial journey of spending my life in a happy and fulfilling living space.",
    ],
  },
  {
    name: "Himmatlal Chowda",
    role: "Businessman",
    quote:
      "High quality construction has saved me from burdening my pocket with undue expenditure on maintenance. I am living and sleeping peacefully under this roof.",
    letter: [
      "I would like to express my heartfelt gratitude to Chavala Ventures, who is the builder of my residence at Sreyas Apartments, Sindhi Colony. High quality construction has saved me from burdening my pocket with undue expenditure on maintenance. I am living and sleeping peacefully under this roof. Thanks to the management for a beautiful and high quality home for my family.",
    ],
  },
  {
    name: "Dr. Seshagiri Sanka",
    role: "General Physician",
    quote:
      "Purchasing a living space in Ville Babuji, Begumpet built by Chavala Ventures has been the best decision of a lifetime. My wife is happy with space and I am happy to be stress-free.",
    letter: [
      "My wife and I nursed a dream of owning a classic, well-built residence. Considering the highly demanding profession that I am in, I rarely have the time for household issues. However, purchasing a living space in Ville Babuji, Begumpet built by Chavala Ventures has been the best decision of a lifetime. Everything here is free from undue problems. My wife is happy with space and I am happy to be stress-free.",
    ],
  },
  {
    name: "C. Satya Lakshmi",
    role: "Retired Canara Bank Manager",
    quote:
      "A well organized home built with high quality material is indeed a blessing. The builders have fulfilled all the promises they made.",
    letter: [
      "In this Internet-savvy era, finding a home is not as challenging as it was in the past. However, finding the home of your dreams is certainly challenging. Not all living spaces are as well planned as the one I am residing in at Petals (an apartment built by Chavala Ventures). A well organized home built with high quality material is indeed a blessing. What's more, the builders have fulfilled all the promises they made, unlike others who often fail miserably in keeping up with their words. I sincerely thank the management at Chavala Ventures to have helped me own my dream home.",
    ],
  },
];
