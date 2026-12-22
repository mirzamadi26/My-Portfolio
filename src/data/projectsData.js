import affiliateChatBox from "../Assets/Projects/Affiliate_Chat_Box.png";
import tazwedco from "../Assets/Projects/Tazwedco.png";
import Up4Grabs from "../Assets/Projects/Up4Grabs.png";
import SkillzMember from "../Assets/Projects/Skillz-Member.png";
import SkillzProvider from "../Assets/Projects/Skillz-Provider.png";
import wod from "../Assets/Projects/wod.png";
import neurobridge from "../Assets/Projects/neurobridge.png";
import makanai from "../Assets/Projects/makanai.png";
import vantage from "../Assets/Projects/12.png";
import global from "../Assets/Projects/13.png";
import etb from "../Assets/Projects/14.png";
import kaepa from "../Assets/Projects/15.png";
import olive from "../Assets/Projects/16.png";
import talaamu from "../Assets/Projects/17.png";
import xbrikol from "../Assets/Projects/18.png";
import cartowuser from "../Assets/Projects/19.png";
import cartowcaptain from "../Assets/Projects/20.png";

export const PROJECT_CATEGORIES = [
  "All",
  "On-Demand & Mobility",
  "Sports & Lifestyle",
  "Business & Fintech",
  "Media, Social & AI",
];

export const PROJECTS_DATA = [
  {
    id: "cartow",
    title: "CarTow",
    category: "On-Demand & Mobility",
    featured: true,
    tags: ["Flutter", "Live Maps", "Real-Time Tracking"],
    imgPath: [cartowuser],
    description:
      "CarTow is your trusted companion whenever your car breaks down. Whether you’re stuck on the highway, need emergency towing, or want to transport your vehicle safely, CarTow connects you instantly with nearby professional tow truck drivers. Built for speed, reliability, and safety, CarTow ensures you get help when you need it most — no phone calls, no waiting on hold, and no guessing where your tow truck is.",
    googlePlayLink: "",
    appStoreLink: "",
  },
  {
    id: "cartow-captain",
    title: "CarTow Captain",
    category: "On-Demand & Mobility",
    featured: true,
    tags: ["Flutter", "Driver Dispatch", "Earnings Dashboard"],
    imgPath: [cartowcaptain],
    description:
      "CarTow Captain is the official driver app for tow truck owners and operators across the UAE. It connects captains with thousands of users who need towing or roadside assistance every day. Built with simplicity and reliability in mind, CarTow Captain helps you manage your towing business efficiently — from receiving requests to tracking your earnings.",
    googlePlayLink: "",
    appStoreLink: "",
  },
  {
    id: "vantage-tennis",
    title: "Vantage Tennis",
    category: "Sports & Lifestyle",
    featured: true,
    tags: ["Flutter", "Video Coaching", "iOS & Android"],
    imgPath: [vantage],
    description:
      "Unlock Your Full Tennis Potential with Expert Coaching and Tailored Feedback! Take your tennis skills to the next level with personalized coaching, feedback, and a range of tools designed for players of all levels. Our app connects you with expert coaches who provide valuable insights, support, and customized training to help you improve every aspect of your game.",
    googlePlayLink:
      "https://play.google.com/store/apps/details?id=com.mycompany.vantagetennis&hl=en",
    appStoreLink:
      "https://apps.apple.com/us/app/vantage-tennis/id6742150048",
  },
  {
    id: "kaepa",
    title: "Kaepa",
    category: "Business & Fintech",
    featured: true,
    tags: ["Flutter", "Association Platform", "iOS & Android"],
    imgPath: [kaepa],
    description:
      "In a world where fair work, transparency, and collaboration are more essential than ever, KAEPA Association emerges as a modern solution rooted in timeless values. KAEPA stands for Kuwait Airways Engineers and Pilots Association, and the Association is a collective platform where Pilots and Engineers unite to create a better, more sustainable work environment.",
    googlePlayLink:
      "https://play.google.com/store/apps/details?id=com.app.kaepa&hl=en",
    appStoreLink: "https://apps.apple.com/us/app/kaepa/id6751051106",
  },
  {
    id: "global-live",
    title: "Global Live",
    category: "Media, Social & AI",
    featured: false,
    tags: ["Flutter", "Events & Merch", "Community"],
    imgPath: [global],
    description:
      "Global Live is the all-in-one app for event enthusiasts, designed to make your event experience seamless and engaging. Whether you're looking for upcoming events, joining event communities, purchasing exclusive merchandise, or tracking your orders, Global Live has you covered.",
    googlePlayLink:
      "https://play.google.com/store/apps/details?id=com.globalcheer.app&hl=en",
    appStoreLink: "https://apps.apple.com/us/app/global-live/id6738582854",
  },
  {
    id: "etb-exchange-rate",
    title: "ETB Exchange Rate",
    category: "Business & Fintech",
    featured: false,
    tags: ["Flutter", "Live FX Rates", "REST APIs"],
    imgPath: [etb],
    description:
      "Stay informed with the latest Ethiopian Dollar to Birr exchange rates, including rates from parallel markets and popular local banks. With our app, you can: Track Live Rates: Access real-time exchange rates for the Ethiopian Birr against the Dollar. Compare Rates: View and compare rates from parallel markets and trusted local banks.",
    googlePlayLink:
      "https://play.google.com/store/apps/details?id=com.etbexchange.app&hl=en",
    appStoreLink: "",
  },
  {
    id: "olive-christian-radio",
    title: "Olive Chrisian Radio",
    category: "Media, Social & AI",
    featured: false,
    tags: ["Flutter", "Audio Streaming", "iOS & Android"],
    imgPath: [olive],
    description:
      "Listen to the music you know and love wherever you go. We play newly released songs, the popular in recent times and a little of the timeless. With this app you’ll enjoy Christian inspirational & worship songs. Let the Olive Radio app be your companion for encouragement and spiritual growth every day.",
    googlePlayLink:
      "https://play.google.com/store/apps/details?id=com.oliveradio.app&hl=en",
    appStoreLink:
      "https://apps.apple.com/us/app/olive-christian-radio/id6532618778",
  },
  {
    id: "taalamu-news",
    title: "Taalamu News",
    category: "Media, Social & AI",
    featured: false,
    tags: ["Flutter", "News Feed", "REST APIs"],
    imgPath: [talaamu],
    description:
      "Download the Taalamu News App for free and stay updated on the top business, national and property sector news being reported in Kenya, without the noise of politics or celebrity content. The Taalamu News App features include: Daily posts on the top business, national and property sector news in Kenya.",
    googlePlayLink:
      "https://play.google.com/store/apps/details?id=com.taalamu.news.android&hl=en",
    appStoreLink:
      "https://apps.apple.com/us/iphone/search?term=Talaamu%20News",
  },
  {
    id: "xbrikol",
    title: "XBrikol",
    category: "On-Demand & Mobility",
    featured: false,
    tags: ["Flutter", "Geolocation", "Real-Time Chat & Pay"],
    imgPath: [xbrikol],
    description:
      "XBrikol is an on-demand service provider app that connects customers with professionals for home cleaning, electrical work, car wash, and more. Customers can send service requests to nearby providers, and providers can accept or reject offers in real time. Once an offer is accepted, the customer can track the provider’s location, communicate directly, and complete payments securely through the app. The app supports internal order tracking, provider status management (online/offline), and seamless request handling to make service delivery efficient and transparent for both customers and providers.",
    googlePlayLink: "",
    appStoreLink: "",
  },
  {
    id: "affiliate-chat-box",
    title: "Affiliate Chat Box",
    category: "Media, Social & AI",
    featured: false,
    tags: ["Flutter", "Real-Time Chat", "Push Notifications"],
    imgPath: [affiliateChatBox],
    description:
      "A platform for affiliates to share business opportunities. This online community connects industry experts and merchants for networking on CPL, CPS, CPM, CPA, and PAY PER CALL models.",
    googlePlayLink:
      "https://play.google.com/store/apps/details?id=com.project.omd&hl=en",
    appStoreLink: "",
  },
  {
    id: "tazwedco",
    title: "Tazwedco",
    category: "Business & Fintech",
    featured: false,
    tags: ["Flutter", "Firebase", "Stripe Payments"],
    imgPath: [tazwedco],
    description:
      "Connects wholesale companies directly to customers. Find the best wholesalers, add products to your cart, place orders, and track deliveries efficiently.",
    googlePlayLink:
      "https://play.google.com/store/apps/details?id=com.yaaks.tazwedcom&hl=en",
    appStoreLink: "https://apps.apple.com/pk/app/tazwedco/id6479000822",
  },
  {
    id: "up4grabs",
    title: "Up4Grabs",
    category: "On-Demand & Mobility",
    featured: false,
    tags: ["Flutter", "Job Bidding", "iOS & Android"],
    imgPath: [Up4Grabs],
    description:
      "The first free, immediate job posting app connecting users directly with local landscaping and handyman pros. Post jobs, set prices, and get fast bids for affordable services.",
    googlePlayLink:
      "https://play.google.com/store/apps/details?id=com.upfourgrab&fbclid=PAZXh0bgNhZW0CMTEAAaa03Y7DBOh9fjHje_drPONPc8sp5EeCE-5XQdzP9bqefUVA7mSv5mMmNB8_aem_T0UJjY4KQRrcLW9ERvSRQA",
    appStoreLink: "https://apps.apple.com/us/app/up4grabs/id6444911808",
  },
  {
    id: "neighbstor",
    title: "Neighbstor",
    category: "On-Demand & Mobility",
    featured: false,
    tags: ["Flutter", "Firebase", "Stripe + Radius Search"],
    imgPath: [SkillzMember, SkillzProvider],
    description:
      "A location-based service provider platform, allowing users to request services within a 3000-meter radius. Features include chat, notifications, Stripe payment integration, and robust profile management (Firebase backend).",
    googlePlayLink: "",
    appStoreLink: "",
  },
  {
    id: "wod-pro-league",
    title: "Wod Pro League",
    category: "Sports & Lifestyle",
    featured: false,
    tags: ["Flutter", "Fitness League", "iOS & Android"],
    imgPath: [wod],
    description:
      "The first online Cross Training league in Spain. Designed for athletes of all levels, the app provides tools and motivation for enjoying a full season of competition.",
    googlePlayLink:
      "https://play.google.com/store/apps/details?id=com.webrangesolutions.wod_pro_league",
    appStoreLink:
      "https://apps.apple.com/pk/app/wod-pro-league/id6538719686",
  },
  {
    id: "neurobridge",
    title: "Neurobridge",
    category: "Sports & Lifestyle",
    featured: false,
    tags: ["Flutter", "EdTech", "Progress Tracking"],
    imgPath: [neurobridge],
    description:
      "Designed to support individuals with autism through educational lessons, reinforcing quizzes, and comprehensive exercise progress tracking to assist with development and growth.",
    googlePlayLink: "",
    appStoreLink:
      "https://apps.apple.com/us/app/neurobridge/id6511249364",
  },
  {
    id: "makanai",
    title: "Makanai (AI Food Assistant)",
    category: "Media, Social & AI",
    featured: false,
    tags: ["Flutter", "AI Chat", "Multi-Language"],
    imgPath: [makanai],
    description:
      "Your AI-powered food assistant. Find the best nearby restaurants and cafes instantly with a chat. Get location-based, top-rated recommendations seamlessly, with multi-language support for hassle-free food discovery.",
    googlePlayLink: "",
    appStoreLink: "",
  },
];

