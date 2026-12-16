import founder from "@/assets/founder-ce-gupta.jpg.asset.json";
import jaikumar from "@/assets/jaikumar-gupta.jpg.asset.json";
import anirudh from "@/assets/anirudh-gupta.jpg.asset.json";
import prem from "@/assets/prem-kumar-gupta.jpg.asset.json";
import sharma from "@/assets/laxminiwas-sharma.jpg.asset.json";
import cyret from "@/assets/infra-cyret-interior.jpg.asset.json";
import vishnu from "@/assets/infra-vishnu-cements-office.jpg.asset.json";
import vidyut from "@/assets/infra-vidyut-soudha-court.jpg.asset.json";
import valueTrust from "@/assets/value-trust.jpg.asset.json";
import valueQuality from "@/assets/value-quality.jpg.asset.json";
import valueDelivery from "@/assets/value-delivery.jpg.asset.json";
import valueSatisfaction from "@/assets/value-satisfaction.jpg.asset.json";
import { getProject } from "./projects";

/** Company story, people, services and openings, as written on chavalaventures.com. */

const img = (slug: string) => getProject(slug)?.image ?? "";

export const FOUNDER = { name: "Late C. E. Gupta", role: "Founder", photo: founder.url };

export const MISSION =
  "To ensure our customers enjoy the journey of owning a space by applying our vast experience coupled with innovative and technologically-advanced solutions.";
export const VISION =
  "To become the best real estate firm in the country that meets the requirements of customers built on the pillars of trust, quality, and innovative projects.";

export const REASONS = [
  {
    title: "We are YOU-centric",
    text: "Your home must vibe with your personality. That is why we build homes that live up to your specific expectations and needs.",
    image: valueSatisfaction.url,
  },
  {
    title: "We don't compromise",
    text: "From the foundation on which we erect your dream home to the last faucet and inch, every material and resource we use is of the highest quality.",
    image: valueQuality.url,
  },
  {
    title: "We keep our promise",
    text: "In a world where development projects are almost always delayed, we guarantee timely delivery and handover. Say goodbye to wait, stress, and distress!",
    image: valueDelivery.url,
  },
  {
    title: "We spread happiness",
    text: "The 3-generation Chavala legacy prides itself in keeping customer needs and satisfaction at the forefront. It is one of the pillars that has enabled us to establish a strong foothold in this highly competitive market.",
    image: valueTrust.url,
  },
] as const;

export interface Service {
  slug: "residential" | "commercial" | "infrastructure";
  title: string;
  quote: string;
  text: string;
  image: string;
  /** Slugs of the projects shown under this service. */
  projects: string[];
}

export const SERVICES: Service[] = [
  {
    slug: "residential",
    title: "Residential Development",
    quote: "Home is where the heart is.",
    text: "With this understanding, we create living spaces tailored to client needs and requirements. The smart blend of quality materials, architectural detail and carefully considered layouts enable us to provide our esteemed customers with living spaces that they can proudly call HOME.",
    image: img("chavala-hedgewoods"),
    projects: [
      "chavala-hedgewoods",
      "ville-babuji-residency",
      "sreyas-apartments",
      "srivas-apartments",
      "srikar-apartments",
      "krishna-apartments",
    ],
  },
  {
    slug: "commercial",
    title: "Commercial Development",
    quote: "First impression is the last impression.",
    text: "Your workspace is the first thing a client or business associate would see as they walk in. We believe in creating the best impression for our clients. All our spaces have the Chavala Signature — a design-led approach that is practical in all aspects.",
    image: img("exciga"),
    projects: ["chavala-capitol", "exciga", "technopolis-it-park", "galada-towers", "bhongir-resort"],
  },
  {
    slug: "infrastructure",
    title: "Infrastructure Development",
    quote: "Performing beyond the client's expectations.",
    text: "Since the inception, the needs and requirements of clients have been our topmost priority. We offer our clients the flexibility and support them in including changes and alterations, if any. Decades of dedicated hard work, the zeal to improve and customer centricity have earned us multiple laurels.",
    image: vishnu.url,
    projects: [],
  },
];

export const INFRA_WORKS = [
  {
    title: "Interior Design",
    client: "Cyret Technologies, Hitec City",
    text: "With our customer-centric philosophy and love to follow the client's needs, we create unique spaces with elegant functionality and innovation. We have successfully planned and executed the interiors of Cyret Technologies, a multi-national company located in Hitec City.",
    image: cyret.url,
  },
  {
    title: "Head Office",
    client: "Vishnu Cements, Nallagandla",
    text: "While we work towards rendering professional services for various residential, hospitality, institutional and retail design projects, we had a great opportunity of building the Vishnu Cements office in Nallagandla with timeless quality and simple use of materials.",
    image: vishnu.url,
  },
  {
    title: "Renovation",
    client: "Vidyut Soudha, Hyderabad",
    text: "Our team of dedicated professionals with unique skills in conceptual development and space planning were able to complete the renovation and soundproofing of Vidyut Soudha's indoor auditorium cum badminton court.",
    image: vidyut.url,
  },
] as const;

export const JOURNEY = [
  { year: "1984", title: "Krishna Apartments", place: "Banjara Hills", text: "Inaugural residential project, marking the beginning of Chavala Ventures' journey in real estate development in Hyderabad.", image: img("krishna-apartments"), slug: "krishna-apartments" },
  { year: "1984", title: "Srikar Apartments", place: "Tarnaka", text: "Another milestone project, demonstrating Chavala Ventures' early adoption of innovative construction methods in Tarnaka, Hyderabad.", image: img("srikar-apartments"), slug: "srikar-apartments" },
  { year: "1988", title: "Sreyas Apartments", place: "Sindhi Colony", text: "Built with state-of-the-art design and technology, showcasing Chavala Ventures' commitment to innovation.", image: img("sreyas-apartments"), slug: "sreyas-apartments" },
  { year: "1991", title: "Srivas Apartments", place: "Tarnaka", text: "One of the first multi-storied buildings constructed with innovative technologies, reflecting Chavala Ventures' pioneering spirit in Tarnaka, Hyderabad.", image: img("srivas-apartments"), slug: "srivas-apartments" },
  { year: "1991", title: "Galada Towers", place: "Begumpet", text: "A significant step into commercial development, showcasing Chavala Ventures' confidence and expansion into new ventures in Begumpet, Hyderabad.", image: img("galada-towers"), slug: "galada-towers" },
  { year: "2001", title: "Technopolis IT Park", place: "Begumpet", text: "A completed commercial project with Cellar + 5 floors and 25,000 sq ft.", image: img("technopolis-it-park"), slug: "technopolis-it-park" },
  { year: "2010", title: "Cyret Technologies", place: "Hitech City", text: "Entry into infrastructure contracts, executing prestigious projects for both government and private contracts, highlighting Chavala Ventures' versatility.", image: cyret.url, slug: null },
  { year: "2011", title: "Exciga", place: "Jubilee Hills", text: "Creation of commendable commercial projects in prime locations, showcasing Chavala Ventures' commitment to quality and strategic positioning in Jubilee Hills.", image: img("exciga"), slug: "exciga" },
  { year: "2023", title: "Chavala Capitol", place: "Guttala Begumpet", text: "Located in a prime area, Chavala Capitol stands out with its four floors and spacious layout spanning 12,000 square feet. Completed on 10.04.2023.", image: img("chavala-capitol"), slug: "chavala-capitol" },
  { year: "2024", title: "Chavala Hedgewoods", place: "Kompally", text: "A venture into creating new-generation residential spaces with the launch of a gated community villa boutique project, promising a stylish living experience in Kompally.", image: img("chavala-hedgewoods"), slug: "chavala-hedgewoods" },
  { year: "2025", title: "Chavala's Bhongir Resort", place: "B.N. Thimmapur", text: "Construction of elite spaces for a luxurious retreat away from the city's hustle and bustle, highlighting Chavala Ventures' commitment to creating unique experiences.", image: img("bhongir-resort"), slug: "bhongir-resort" },
] as const;

export const MD_MESSAGE = [
  "It gives me immense pleasure to address you about our eventful journey across the past three decades. With a motto to become a world class construction company, we took our nascent steps with the inception of Chavala Ventures Pvt Ltd back in 1986.",
  "With the grace of God and the best wishes of our well-wishers, we soon became a noticeable name in our business segment. What's more, we continue to tap the opportunities and face the challenges lying ahead.",
  "The commitment to provide world class residential properties has been the driving force behind our success. Our determination, hard-working attitude and the zeal to innovate has enabled us to climb the ladder of success and stand tall as a valuable and admired realtor in Hyderabad. We have been applauded for our unsurpassed strengths, which include quality assurance and timely delivery. We believe in catering to the unique needs of our customers across various segments. This is the secret recipe of our success.",
  "The founding philosophy to become an innovative and valuable real estate company in India has driven us to this level today. Moreover, we move ahead with the belief of making every home a pleasurable place to live in. Loyal and happy customers are our biggest assets. We continue to work with the objective of building spaces that are beyond the client expectations and manage to spread a smile on their happy and content faces.",
  "With these policies and values driving us, we aim at moving ahead successfully.",
] as const;

export const BOARD = [
  {
    name: "Chavala Jaikumar Gupta",
    role: "Managing Director",
    photo: jaikumar.url,
    bio: [
      "Armed with great knowledge in financial strategy and business development, our MD sets the direction for the company. He comes with almost 5 decades of real estate experience and expertise, which shows in every project he undertakes right from layouts to the construction of IT buildings, residential complexes, and Government contracts.",
      "Alongside, Jaikumar Gupta is an active member of the Rotary Club of Jubilee Hills. He was also the President of the club on two different occasions. He led the District 3150 Group Study Exchange Team to Indiana, USA.",
    ],
  },
  {
    name: "Chavala Anirudh Gupta",
    role: "Director",
    photo: anirudh.url,
    bio: [
      "Having grown up in a household with its roots in real estate, Chavala Anirudh Gupta was steered into the industry at a very early age. Greatly inspired by his grandfather and father, he stepped into the world of real estate as an employee at Babuji Estates. He learned the tricks of the trade and worked his way up the ladder, grasping the care and passion that goes into every project. Ensuring high quality, on-time delivery, and understanding customer needs are his biggest strengths and he makes use of innovative technologies to facilitate this.",
      "His passion lies in enabling the biggest dream families have – to own a house. The look of pure joy on clients' faces during handover is the strongest motivator and keeps pushing him to deliver excellence.",
      "When he is not strategizing new ways to advance the field of real estate, Anirudh is spending time with his family and engaging in his interests such as sports and social activities.",
    ],
    highlight: "INR 500 cr. in sales & execution",
  },
  {
    name: "CA Laxminiwas Sharma",
    role: "Advisory Director",
    photo: sharma.url,
    bio: [
      "Shri CA Laxminiwas Sharma is a Founding Partner of LnCo and the Senior Partner of Laxminiwas & Jain, Chartered Accountants. He has an illustrious career spanning over 5 decades from 1973. He was elected to be the Central Council Member of ICAI from 1985-1995 and also served as the President of the FTAPCCI and AP Tax Bar Association. The prestigious coffee table book, Jewels of Rajasthan, has covered him among the 102 influential people from Rajasthan.",
      "Shri Laxminiwas Sharma has been our financial guide and mentor for over 20 years now. His expertise is of great value to Chavala Ventures.",
    ],
  },
  {
    name: "Chavala Prem Kumar Gupta",
    role: "Director",
    photo: prem.url,
    bio: [
      "Mr. Prem Kumar has unparalleled business acumen and marketing expertise. He is a 2nd generation entrepreneur, actively assisted by his father Late Sri. C. E. Gupta. He has overseen multiple construction projects executed by family construction companies.",
      "In the year 1988, he shifted his focus to manufacturing of PTFE components and stock shapes by joining M/s. Babuji Teknoflon Pvt Ltd (BTPL) as its Managing Director. BTPL is a member of industrial bodies such as FTCCI, TAAPMA and TAVIF; he is also on the GST committee at FTCCI and an EC member of TAVIF.",
      "Mr. Prem Kumar is a sports enthusiast and enjoys playing cricket, basketball and table tennis. He is a staunch believer of Bhagavan Sri Ramana Maharshi and is a regular visitor to the pilgrimage town of Tiruvannamalai.",
    ],
  },
] as const;

export const CSR = [
  "Since inception, every team member at Chavala Ventures Pvt. Ltd. has dedicated time and effort in helping the society. Our association with Rotary International has helped us accomplish our mission to give back with an overwhelming response.",
  "Our Founder, Late C. E. Gupta, was a very active participant in Rotary activities. The torch passed on to his son and our MD, Chavala Jaikumar Gupta, and his grandson and our Director, Chavala Anirudh Gupta. Together, they are carrying the company's vision forward and undertaking multiple projects that benefit the weak members of our society.",
  "Chavala Jaikumar has served as the President of the Rotary Club of Jubilee Hills twice so far and is actively involved in the various CSR activities conducted by the club. Chavala Anirudh served as the District Rotaract Representative in 2014-15 and is currently an active member as well.",
  "Our partnership with Rotary International is multi-generational and we aim to continue the good work, helping the society in every way possible.",
] as const;

export const JOBS = [
  {
    title: "Project Manager",
    openings: "1 opening",
    duties: [
      "Experience in conception, planning, estimation and monitoring of high rise buildings and township projects.",
      "Ability to handle Govt. clients and Project Management Consultants.",
      "Managing all kinds of work in coordination with HO and putting up manpower & resource requirements with detailed justifications.",
      "Establishing effective project governance, processes and systems to be utilized throughout the project.",
      "Ability to lead and guide a team of motivated experienced engineers and accomplish the tasks.",
      "Preparing formal project progress and other reports.",
    ],
    qualification:
      "B.E. / Diploma; preference to PG in Construction Management & Civil with 12-15 years of relevant experience.",
  },
  {
    title: "Site Supervisor",
    openings: "2 openings",
    duties: [
      "To supervise and coordinate activities among workers engaged at site.",
      "Schedules work, assigns duties to workers, inspects work in progress and when completed to determine conformance to specifications.",
      "Ordering & arranging delivery of material, keeping record of stock in our yard.",
      "Flexible to visit sites at different locations.",
      "Communication skills, written and oral, with the ability to liaise effectively with construction managers, quantity surveyors, subcontractors and other engineers.",
    ],
    qualification: "Diploma – Civil with minimum 10 years of relevant experience.",
  },
  {
    title: "MEP Engineer",
    openings: "1 opening",
    duties: [
      "Oversee the MEP work (electrical, plumbing, mechanical, HVAC, fire safety and other services) from start to completion.",
      "Execution of the MEP work involving installation, commissioning, QC and testing.",
      "Follow up and coordinate with the Architect, Project Manager and our other team members to ensure timely completion of works with norms and specifications.",
      "Provide technical advice to staff designer, supervisor, inspector and contracting service provider regarding installation and maintenance of MEP systems.",
      "Analyze mechanical, electrical and plumbing engineering problems and formulate solutions.",
    ],
    qualification: "B. Tech. / B.E. Mechanical or Diploma with minimum 10 years of relevant experience.",
  },
] as const;
