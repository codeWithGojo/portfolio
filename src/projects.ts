import { gradepath } from "./data/gradepath";

export type Project = {
  id: string; title: string; tags: string[]; status: string; why: string;
  built: string; learned: string; challenge: string; outcome: string; tech: string[];
  links: { label: string; href: string }[];
  image?: string; imageCaption?: string; imageWidth?: number; imageHeight?: number;
  previewNote?: string; role: string; summary?: string;
  companion?: { title: string; description: string; href: string; github: string; image?: string };
  media?: ProjectMedia[];
  flagship?: Flagship;
};

/** Extra depth for the one flagship project. Its presence is what turns on the gold treatment and the longer case study. */
export type Flagship = {
  icon: string;
  category: string;
  /** `image` names a pair of files: /media/<project id>/<image>-640.webp and -1280.webp. */
  products: { name: string; audience: string; state: string; copy: string; image: string; alt: string; link?: { label: string; href: string } }[];
  capabilities: { title: string; copy: string; source: { label: string; href: string } }[];
  contributions: string[];
  credit: string;
  stack: { name: string; items: string[] }[];
  screens: { image: string; alt: string; caption: string; phone?: boolean }[];
};

export type ProjectMedia =
  | { kind: "image"; src: string; width: number; height: number; alt: string; caption: string }
  | { kind: "video"; src: string; poster: string; width: number; height: number; alt: string; caption: string };

/** A next step that matches what the visitor just read, instead of one generic sign-off. */
export type ProjectCTA = { label: string; title: string; copy: string; action: string; href: string };
const quote = (service: string) => `/contact?service=${service}`;
export function projectCTA(project: Project): ProjectCTA {
  switch (project.id) {
    case "gradepath": return { label: "Running a school or training centre?", title: "Need one system your staff will trust?", copy: "Records, results, payments and approvals, built around how your institution already works.", action: "Discuss a school system", href: quote("custom-software") };
    case "wedding": return { label: "Planning an event?", title: "Need an invitation guests will actually use?", copy: "Event websites start with a landing page from ₦150,000: details, story, directions and an Add to Calendar button.", action: "Plan my event website", href: quote("website-development") };
    case "dev-boyz": return { label: "Running a small team or studio?", title: "Want a site that sends people to the right next step?", copy: "Company websites with services, team profiles and an enquiry flow, quoted to your scope.", action: "Discuss a company website", href: quote("website-development") };
    case "cantica": return { label: "Launching a brand?", title: "Need a storefront before you need a warehouse?", copy: "Product discovery, brand direction and a clear path to checkout for a small label.", action: "Discuss an online shop", href: quote("ecommerce-development") };
    case "expenseai": case "nairascope": return { label: "Tracking money or stock?", title: "Need a dashboard your team will open every day?", copy: "Naira-first dashboards, budgets and internal tools, built around how your business already works.", action: "Discuss a business dashboard", href: quote("erp-inventory") };
    case "firesafe": case "squadhub": return { label: "Connecting devices or teams?", title: "Need hardware, an API and an app to agree?", copy: "End-to-end systems from sensor or form to database to phone notification.", action: "Discuss a connected system", href: quote("custom-software") };
    default: return { label: "Have data worth showing?", title: "Want a tool that explains its numbers?", copy: "Data products, trackers and web apps where every figure has a source and a reason.", action: "Discuss a custom web app", href: quote("custom-software") };
  }
}

export function projectKind(project: Project) {
  switch (project.id) {
    case "gradepath": return "Flagship product · Dev Boyz";
    case "wedding": return "Commissioned family project";
    case "dev-boyz": return "Team project";
    case "firesafe": return "Academic team project";
    case "cantica": return "Personal storefront experiment";
    default: return "Personal project";
  }
}

export const projects: Project[] = [
  gradepath,
  {
    id: "wedding",
    image: "/previews/wedding-2026-12-06.jpg",
    imageCaption: "Wedding welcome page · Captured 6 December 2026",
    imageWidth: 1348, imageHeight: 926,
    title: "#BlessingFoundHerBlessing — Wedding Website",
    tags: ["Event website", "Design & development"],
    status: "Live invitation website",
    role: "Visual design, responsive pages & event information",
    why: "The families needed one place guests could find the traditional marriage details, read the couple's story and plan their visit. The invitation had to feel personal while making the practical information easy to reach.",
    built: "A multi-page invitation with supplied photography, the couple's story, a countdown, programme, aso ebi information, venue directions and an Add to Calendar download. Burgundy, peach, champagne and ivory connect the pages to the celebration.",
    learned: "An event website has two jobs: carry the family's voice and help a guest make a plan. Clear dates, readable names and direct navigation matter as much as the opening photograph.",
    challenge: "Balancing the long hashtag, photographs and event information on small screens, while keeping navigation and the calendar action within easy reach.",
    outcome: "A live invitation for the 12 December 2026 traditional marriage in Ughelli, with event details and calendar access across the public pages.",
    tech: ["Next.js", "React", "TypeScript", "Responsive design", "Calendar integration", "Vercel"],
    links: [{ label: "View invitation", href: "https://blessingfoundherblessing.com" }],
    previewNote: "Explore the live pages for the photographs, story, programme and directions. The calendar button downloads the event to your calendar app.",
  },
  {
    id: "dev-boyz",
    image: "/previews/dev-boyz-2026-12-06.jpg",
    imageCaption: "Dev Boyz company website · Captured 6 December 2026",
    imageWidth: 1348, imageHeight: 926,
    title: "Dev Boyz — Company & Project Library",
    tags: ["Team project", "Company website", "Catalogue"],
    status: "Live website · enquiry catalogue",
    role: "Frontend & cloud engineering · Dev Boyz team",
    why: "My team needed a clear introduction to our services and a place for students to explore software project ideas. The site connects those two audiences without making either hunt for the right next step.",
    built: "A company website with services, selected work, team profiles and an enquiry flow, alongside a searchable library of 100 Computer Science and Software Engineering project topics. Visitors can filter topics and discuss the scope through WhatsApp.",
    learned: "A catalogue needs useful categories and clear deliverables. The company pages explain who we are; the project library helps visitors narrow their idea before they speak to us.",
    challenge: "Making 100 topics easy to browse on a phone while keeping the company website focused. The catalogue uses enquiries rather than presenting topics as ready-to-download purchases.",
    outcome: "A live company presence and project enquiry catalogue. Scope, price and delivery are agreed with the team; automated checkout and instant project downloads are not part of the current site.",
    tech: ["HTML", "CSS", "JavaScript", "JSON catalogue", "Responsive design", "Vercel"],
    links: [{ label: "Visit Dev Boyz", href: "https://dev-boyz.vercel.app" }, { label: "Browse project topics", href: "https://dev-boyz.vercel.app/projects.html" }],
    previewNote: "The company site introduces the team and services. The project library supports searching, filtering and a direct enquiry about a chosen topic.",
  },
  {
    id: "squadhub",
    role: "Mobile player workflows and cloud architecture for the esports platform",
    previewNote: "Mobile player platform and web organizer in development. The previous browser preview requires a Vercel login.",
    title: "CoDM Squad Hub — Cloud-Native Esports Platform",
    tags: ["React Native", "Cloud Engineering", "Esports + AI"],
    status: "In development",
    why: "Bad connections, scattered tournament records, and team management happening across different chats cost African CODM players real matches. I wanted one serious platform where competition, team operations, player history and gaming-specific network tools actually connect.",
    built: "A mobile-first competitive esports platform with Owner HQ, T1–T4 roster management, Tournament Control, Player Passport, rankings, Scrim Finder, scouting, AI Training, VOD workflows and a Connection Check for gaming-focused ping, speed and Nigerian ISP coverage.",
    learned: "Building this pushed me beyond frontend work into event-driven cloud architecture, asynchronous jobs, auditability, player identity, network quality and how Nigerian ISP performance can change heavily by region.",
    challenge: "The hardest part is keeping official competitive history trustworthy while connecting a lot of workflows, and getting useful Nigerian ISP data without pretending limited public coverage data is more precise than it is.",
    outcome: "A clickable Expo/React Native development build backed by FastAPI foundations, cloud infrastructure docs and event-driven workflows, with the Owner HQ and AI Training flows now interactive.",
    tech: ["React Native", "Expo", "FastAPI", "PostgreSQL", "Redis", "Docker", "Terraform", "AWS", "SQS", "S3", "Gemini"],
    links: [
      { label: "GitHub", href: "https://github.com/codeWithGojo/CODM-SQUAD-HUB" },
      
    ],
  },
  {
    id: "firesafe",
    role: "Final-year team member on the sensor-to-mobile alert system. Individual responsibilities are not itemised in the case study.",
    title: "FireSafe — Smart Fire & Gas Detection",
    tags: ["Final Year Project", "IoT + Cloud Full-Stack"],
    status: "Successfully defended",
    why: "I didn’t want my final-year project to be another app made only for presentation day. A fire in a hostel room is easy to understand and hard to ignore, so we chose a problem where a fast alert could genuinely matter.",
    built: "An ESP32 with MQ-2 and DHT11 sensors, a local buzzer, LED and LCD, sending readings every five seconds through Flask into Supabase. A React Native app shows the readings and the backend sends Expo push alerts. The local buzzer still works if the network does not.",
    learned: "How different an end-to-end system feels from separate pieces that work on their own. The circuit, API, database, app, and notifications all had to agree before the demo meant anything.",
    challenge: "Keeping detection useful when connectivity is unreliable. We treated the buzzer as a local failsafe instead of making the cloud the only path to an alert.",
    outcome: "Built, demonstrated, and successfully defended from circuit to cloud to mobile.",
    tech: ["ESP32", "MQ-2", "DHT11", "Flask", "Supabase", "React Native", "Expo Push"],
    links: [],
    image: "/media/firesafe/firesafe-unit.jpg",
    imageCaption: "The FireSafe unit powered on · Team photo",
    imageWidth: 265, imageHeight: 205,
    media: [
      { kind: "video", src: "/media/firesafe/firesafe-defence.mp4", poster: "/media/firesafe/firesafe-defence-poster.jpg", width: 360, height: 642, alt: "Favour in a navy blazer and project ID card holding up the FireSafe unit on defence day", caption: "Defence day. Showing the finished unit before the presentation." },
      { kind: "image", src: "/media/firesafe/firesafe-unit.jpg", width: 265, height: 205, alt: "The FireSafe board with LCD, fan, LEDs and wiring powered on", caption: "The FireSafe unit" },
      { kind: "image", src: "/media/firesafe/firesafe-gas-test.jpg", width: 156, height: 184, alt: "A teammate testing the gas sensor inside the finished enclosure", caption: "Testing the gas sensor" },
      { kind: "image", src: "/media/firesafe/firesafe-esp32.jpg", width: 147, height: 206, alt: "The ESP32 soldered onto stripboard with its red power light on", caption: "The ESP32 at its heart" },
    ],
    previewNote: "Hardware + mobile project. The supplied source includes firmware, a Flask API and four Expo screens. Build photos are shared from the team's own project page.",
  },
  {
    id: "expenseai",
    role: "Finance dashboard, budgeting flows and transaction reporting",
    summary: "A Naira-first business workspace for recording income, reviewing expenses and planning monthly budgets.",
    image: "/previews/expense-2026-12-06.jpg",
    imageCaption: "Business overview · Empty workspace · Captured 6 December 2026",
    imageWidth: 1348, imageHeight: 926,
    title: "ExpenseAI — Business Finance Dashboard",
    tags: ["Business tools", "Finance", "Data interfaces"],
    status: "Live · browser-local workspace",
    why: "Most finance apps make everyday spending feel like accounting homework. I wanted something simpler, built around Naira, that tells you what your numbers mean instead of only listing transactions.",
    built: "A Naira-first business dashboard for recording income and expenses, setting category budgets, reviewing monthly totals and six-month expense history, and exporting filtered CSV reports. The public version starts empty and stores records in the visitor's browser; the private version uses account-scoped D1 storage.",
    learned: "A chart is only helpful when the question behind it is clear. I learned more from writing the budget rules and short financial explanations than I did from adding extra widgets.",
    challenge: "The hard part was making category breakdowns useful instead of decorative, while keeping the mobile view calm and every user’s records properly separated.",
    outcome: "A live business finance workspace with transaction entry, budgets, savings goals and plain-language summaries of recorded activity. Public browser records can be exported and are separate from the private ledger.",
    tech: ["React", "TypeScript", "IndexedDB", "Cloudflare D1", "SQLite", "CSV export", "Responsive UI"],
    links: [
      { label: "GitHub", href: "https://github.com/codeWithGojo/ExpenseAI-redesigned" },
      { label: "Live demo", href: "https://expense-ai-redesigned.vercel.app/" },
    ],
  },
  {
    id: "cantica",
    role: "Storefront design and frontend product discovery",
    image: "/previews/cantica-2026-12-06.jpg",
    imageCaption: "Fashion storefront · Captured 6 December 2026",
    imageWidth: 1348, imageHeight: 926,
    title: "Cantica — Fashion Storefront",
    tags: ["Frontend", "UI/UX"],
    status: "Pre-launch · live",
    why: "I wanted to practise the parts of e-commerce that happen before checkout: brand direction, product discovery, and giving a small fashion label a clear path to launch.",
    built: "A responsive storefront with a full-bleed campaign hero, a six-piece collection, search and filters, a device-local launch bag, waitlist states, and direct contact flows.",
    learned: "A pre-launch store still has to help people browse and remember products. Clear details and saved items matter more than pretending checkout already exists.",
    challenge: "Making the product behaviour believable without inventing stock, prices, or fulfilment for a concept brand.",
    outcome: "A polished pre-launch storefront that communicates the brand honestly and is ready to grow when real inventory arrives.",
    tech: ["HTML", "CSS", "JavaScript", "Responsive Design", "Local Storage", "Vercel"],
    links: [
      { label: "GitHub", href: "https://github.com/codeWithGojo/Cantica" },
      { label: "Live demo", href: "https://cantica.vercel.app" },
    ],
  },
  {
    id: "predictarena",
    role: "Football prediction interface and model explanations",
    image: "/previews/predictarena-2026-12-06.jpg",
    imageCaption: "Match centre · Captured 6 December 2026",
    imageWidth: 1348, imageHeight: 926,
    title: "PredictArena — Sports Prediction Platform",
    tags: ["Next.js", "Sports Analytics", "Prediction Models"],
    status: "Live · model in development",
    why: "I follow football closely, and I wanted predictions that show how they were made. A percentage means more when I can see the fixtures, form, and model behind it.",
    built: "A sports prediction interface for football, basketball, and tennis. The football model has moved beyond basic scoring rates, and I’m working on a backend that can generate predictions from entered fixtures.",
    learned: "A more complicated model is not automatically a better one. Testing across seasons and leagues has been more useful than making one set of results look impressive.",
    challenge: "Getting dependable match data and checking predictions against outcomes without tuning the model to the same matches used to judge it.",
    outcome: "A live interface and an evolving prediction engine. Fixture entry, the connected backend, and subscriptions are still in progress.",
    tech: ["Next.js", "React", "TypeScript", "TheSportsDB API", "Poisson Model", "Local Storage", "Responsive UI"],
    links: [{ label: "Live site", href: "https://predictarena-woad.vercel.app/" }, { label: "GitHub", href: "https://github.com/codeWithGojo/PredictArena" }],
  },
  {
    id: "afri-index",
    role: "Product design, frontend development & editorial data",
    summary: "A sourced Afrobeats index that makes its rankings, artist records and methodology open to inspection.",
    image: "/previews/afri-2026-12-06.jpg",
    imageCaption: "Afri Index homepage and Current 50 · Captured 6 December 2026",
    imageWidth: 1348, imageHeight: 926,
    title: "AFR/INDEX — The Living Afrobeats Index",
    tags: ["Editorial Data", "Music Analytics", "Frontend"],
    status: "Living index · live",
    why: "Most Afrobeats rankings read like fan arguments with numbers added afterwards. I wanted to build one where the method is visible, the data has dates and sources, and disagreement can start with the actual weighting instead of hype.",
    built: "A dark editorial index with an All-Time 50, a researched Current 50, weekly rank movement, side-by-side era comparison, ten weighted Current metrics, and artist files covering biographies, verified Spotify totals, awards, touring history, FIFA/EA FC soundtrack placements, and official Gold, Platinum and Diamond certifications.",
    learned: "Public music data is far messier than a polished chart suggests. Monthly audiences move daily, catalogue totals differ between trackers, and cross-era comparisons need qualitative context as much as platform numbers.",
    challenge: "Ranking real named artists means every position has to be defensible. I had to keep streaming evidence useful without letting Spotify erase the achievements of artists whose biggest work predates it.",
    outcome: "Turned a static ranking into a transparent living index with update history, sourced streaming signals, reliable artist imagery, official certification records, and a methodology readers can inspect.",
    tech: ["HTML", "CSS", "JavaScript", "Editorial Research", "Local Storage", "Spotify Data", "Vercel"],
    links: [
      { label: "GitHub", href: "https://github.com/codeWithGojo/afrobeats-index" },
      { label: "Live demo", href: "https://afrobeats-index.vercel.app/" },
    ],
  },
  {
    id: "afri-studio",
    role: "Graphics editor for sharing Afri Index rankings and stories",
    image: "/previews/generator-2026-12-06.jpg",
    imageCaption: "Social graphics editor · Captured 6 December 2026",
    imageWidth: 1348, imageHeight: 926,
    title: "Afri Index Flier Studio — Social Graphics Tool",
    tags: ["Creative Tool", "Afrobeats", "Frontend"],
    status: "Live tool",
    why: "After building Afri Index, I kept needing graphics to share its rankings. I wanted a way to make those posts without rebuilding the layout every time a chart moved.",
    built: "A browser-based studio for chart cards, artist comparisons, tour dates, Top 5 countdowns and upcoming drops. You can edit the content, switch formats and export the result as an image or a carousel.",
    learned: "The preview has to behave like the exported file. I learned to account for long artist names, different image shapes and the space that social formats actually give you.",
    challenge: "Making flexible templates that still look intentional when the text and photos change, and keeping the export close to what appears on screen.",
    outcome: "A live companion tool that turns Afri Index stories into shareable graphics, with a separate source repository and its own editing flow.",
    tech: ["HTML", "CSS", "JavaScript", "html2canvas", "JSZip", "Responsive UI"],
    links: [
      { label: "GitHub", href: "https://github.com/codeWithGojo/ai-image-generator" },
      { label: "Open studio", href: "https://ai-image-generator-pi-ashy.vercel.app/" },
    ],
  },
  {
    id: "terrascope",
    role: "Product design, frontend development & structured content",
    summary: "An interactive world atlas with country comparisons, travel guides and a practical itinerary planner.",
    image: "/previews/terra-2026-12-06.jpg",
    imageCaption: "Country discovery and interactive atlas · Captured 6 December 2026",
    imageWidth: 1348, imageHeight: 926,
    title: "TerraScope — Living World Encyclopedia",
    tags: ["Next.js", "Interactive Data", "Editorial Research"],
    status: "Redesigned & live",
    why: "I wanted a world atlas that felt worth exploring, not another page of copied country facts. The idea was to connect the numbers to the people, places, sports and stories that make each country recognisable.",
    built: "A 195-country encyclopedia with an interactive political world map, rankings, comparisons, travel guides and detailed profiles. A searchable football archive sits alongside a trip planner for selecting activities, estimating a budget and saving a day-by-day itinerary.",
    learned: "Country data looks clean only after a lot of decisions. Names, borders, population years, currencies and rankings all arrive in different formats. I learned to separate structured records from editorial writing so the facts can update without flattening every country into the same template.",
    challenge: "Keeping the project detailed without turning it into a wall of text. The hardest part was making 195 country records consistent while still giving the deeper profiles and football archive enough personality and context.",
    outcome: "A living atlas with ten ranking lenses, 195 country records and a football archive. The public trip planner saves plans in the visitor's browser and exports itineraries; activity allowances are editable estimates, and the site does not make bookings.",
    tech: ["Next.js", "React", "TypeScript", "SVG Maps", "World Countries", "Responsive UI", "Vercel"],
    links: [
      { label: "GitHub", href: "https://github.com/codeWithGojo/terrascope-world-encyclopedia" },
      { label: "Interactive preview", href: "https://terrascope-world-encyclopedia.vercel.app" },
    ],
  },
  {
    id: "nairascope",
    role: "Market research interface and explainable screening signals",
    image: "/previews/naira-2026-12-06.jpg",
    imageCaption: "Market intelligence dashboard · Captured 6 December 2026",
    imageWidth: 1348, imageHeight: 926,
    title: "NairaScope — Nigerian Markets & Stock Signals",
    tags: ["Markets", "NGX + Crypto", "Explainable Signals"],
    status: "Live · market research dashboard",
    why: "I wanted Nigerian stock research to be easier to follow, with signals that explain the factors behind them instead of just telling people what to buy.",
    built: "An NGX and crypto dashboard with sector heatmaps, market breadth, searchable equities, watchlists and a five-factor signal model. Saved market snapshots remain visible when the live feed is unavailable.",
    learned: "Market research needs clear distinctions between a current quote, a saved session and a model estimate. Showing the source and age of the data matters as much as the chart.",
    challenge: "Maintaining useful coverage when feeds are delayed, while making model uncertainty and the limits of confidence scores clear.",
    outcome: "A deployed market research interface with explainable rise, hold and fall signals, company screening and snapshot fallback.",
    tech: ["NGX", "Crypto", "Market Data", "Five-factor Model"],
    links: [{ label: "Live demo", href: "https://nairascope-market.vercel.app/" }],
  },
  {
    id: "fpl",
    role: "Squad planning and transfer decision tools",
    image: "/previews/fpl-2026-12-06.jpg",
    imageCaption: "Squad planning workspace · Public start screen · Captured 6 December 2026",
    imageWidth: 1348, imageHeight: 926,
    title: "FPL — Squad Command Centre",
    tags: ["Football", "Data Tools", "Decision Support"],
    status: "Deployed · in development",
    why: "I wanted transfer and captain decisions to start with my actual squad, upcoming fixtures and available budget.",
    built: "A Fantasy Premier League assistant bringing squad planning, fixture difficulty and transfer analysis into one workspace.",
    learned: "Useful advice needs context: free transfers, fixture swings, availability and the difference between a forecast and a result.",
    challenge: "Keeping squad and fixture data fresh while explaining uncertainty in player recommendations.",
    outcome: "A deployed squad planning project with its own source repository.",
    tech: ["Next.js", "FPL Data", "TypeScript"],
    links: [{ label: "GitHub", href: "https://github.com/codeWithGojo/fpl-squad-command-centre" }, { label: "Live demo", href: "https://fpl-squad-command-centre.vercel.app" }],
  },
];

// Keep the featured work first without discarding the rest of the project archive.
const projectOrder = ["gradepath", "afri-index", "terrascope", "expenseai", "wedding", "dev-boyz", "firesafe", "squadhub", "cantica", "afri-studio", "nairascope", "fpl", "predictarena"];
projects.sort((a, b) => projectOrder.indexOf(a.id) - projectOrder.indexOf(b.id));
export const featuredProjects = projects.slice(0, 3);
