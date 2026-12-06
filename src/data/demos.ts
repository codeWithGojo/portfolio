/** Sample sites built to show what a business in each trade could launch with. Not client work. */
export type Demo = { id: string; name: string; trade: string; copy: string; href: string; image: string };

export const demos: Demo[] = [
  { id: "motors", name: "Dev Boyz Motors", trade: "Car dealership", copy: "A showroom with model stories, build-and-price, comparisons and a car finder.", href: "https://dev-boyz-motors.vercel.app/", image: "demo-motors-2026-12-06" },
  { id: "school", name: "MasterCare International School", trade: "School", copy: "Admissions, academics and student life for a day and boarding school, with a visit request.", href: "https://mcis-school-sample-ntf6.vercel.app/", image: "demo-school-2026-12-06" },
  { id: "hotel", name: "Devboy Hotel", trade: "Boutique hotel", copy: "Rooms, suites and events with a booking bar that checks dates and guests up front.", href: "https://devboy-hotel.vercel.app/", image: "demo-hotel-2026-12-06" },
];
