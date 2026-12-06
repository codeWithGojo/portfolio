/**
 * Short build notes drawn from the case studies. Drafted for Favour to edit:
 * every factual claim here already appears in src/projects.ts.
 */
export type Post = {
  slug: string;
  title: string;
  dek: string;
  date: string; // ISO
  readMinutes: number;
  project: string; // project id
  body: { heading?: string; paragraphs: string[] }[];
};

export const posts: Post[] = [
  {
    slug: "ranking-artists-across-eras",
    title: "How do you rank artists whose biggest songs came before Spotify?",
    dek: "Building Afri Index taught me that streaming numbers are evidence, not a verdict.",
    date: "2026-12-06",
    readMinutes: 4,
    project: "afri-index",
    body: [
      { paragraphs: [
        "Afri Index started with an argument. My roommates didn’t agree that Omah Lay deserved a place in the Afrobeats top 10, and I wanted to win with evidence instead of volume. So I started collecting streaming totals, chart runs, awards and certifications.",
        "The problem showed up quickly. If I ranked artists by Spotify alone, the list would quietly erase anyone whose biggest work came out before streaming took over, however big that work was at the time.",
      ] },
      { heading: "Numbers with dates and sources", paragraphs: [
        "The first rule I set was that every number needed a date and a source. Monthly listeners move every day, and catalogue totals differ between trackers. A figure with no date is just an opinion that looks official.",
        "The second rule was to keep streaming as one signal among several. The Current 50 uses ten weighted metrics, and artist files also record awards, touring history, official Gold, Platinum and Diamond certifications, and placements on FIFA and EA FC soundtracks.",
      ] },
      { heading: "Make the method the thing people argue about", paragraphs: [
        "I can’t make a ranking everyone agrees with. What I can do is publish the method, so disagreement starts with the weighting instead of the hype. If you think a metric counts too much, you can see it and say so.",
        "That also keeps me honest. Loving Omah Lay doesn’t mean quietly moving him up the list. If the method doesn’t put him there, he doesn’t go there.",
      ] },
      { heading: "What I’d tell anyone building with public data", paragraphs: [
        "Public data is messier than a polished chart suggests. Plan for numbers that disagree, sources that change, and comparisons that need context a single figure can’t carry. The interface should show that mess clearly instead of hiding it.",
      ] },
    ],
  },
  {
    slug: "testing-a-prediction-model-honestly",
    title: "The easiest way to fool yourself with a prediction model",
    dek: "PredictArena got better when I stopped judging it on the same matches I tuned it on.",
    date: "2026-12-06",
    readMinutes: 3,
    project: "predictarena",
    body: [
      { paragraphs: [
        "I follow football closely, and I wanted predictions that show their working. A percentage means more when you can see the fixtures, the form and the model behind it. That is what PredictArena is for.",
        "The football model began with basic scoring rates and a Poisson model. The trap appeared the moment I started improving it.",
      ] },
      { heading: "Tuning and grading on the same games", paragraphs: [
        "Every time I adjusted the model, I checked whether it predicted recent matches better. It usually did. But I was adjusting it using those same matches, so of course it looked good on them. That is grading your own exam with the answer sheet open.",
        "The fix is simple to say and annoying to do: keep the matches you judge with separate from the matches you learn from, and test across different seasons and leagues.",
      ] },
      { heading: "More complicated isn’t automatically better", paragraphs: [
        "Some of my more elaborate versions looked brilliant on one set of results and fell apart on another. Testing across seasons showed which improvements were real and which were just memorising.",
        "Getting dependable match data is the other half of the work. A model is only as honest as the fixtures and results it is checked against.",
      ] },
      { heading: "Where it stands", paragraphs: [
        "The interface is live and the prediction engine is still evolving. Fixture entry, the connected backend and subscriptions are in progress. I would rather ship that honestly than claim a finished product.",
      ] },
    ],
  },
  {
    slug: "why-the-buzzer-works-offline",
    title: "Why FireSafe’s buzzer doesn’t wait for the internet",
    dek: "Our final-year project taught me to design for the moment the network fails.",
    date: "2026-12-06",
    readMinutes: 3,
    project: "firesafe",
    body: [
      { paragraphs: [
        "For our final-year project we didn’t want another app built only for presentation day. A fire in a hostel room is easy to understand and hard to ignore, so we built a fire and gas detector where a fast alert could genuinely matter.",
        "FireSafe pairs an ESP32 with MQ-2 gas and DHT11 temperature sensors. It sends a reading every five seconds through a Flask API into Supabase, and a React Native app shows the readings and receives Expo push alerts.",
      ] },
      { heading: "The cloud can’t be the only way to raise the alarm", paragraphs: [
        "On paper the flow was neat: sensor to API to database to phone. In practice, connections drop and phones go quiet. If the alert depended on every step working, it would fail exactly when someone needed it.",
        "So the device makes its own decision. When readings cross the danger threshold, the local buzzer, LED and LCD respond straight away, with or without a connection. The phone alert is a second channel, not the only one.",
      ] },
      { heading: "End-to-end is a different skill", paragraphs: [
        "Each piece worked on its own long before the whole system did. The circuit, the API, the database, the app and the notifications all had to agree on what “dangerous” meant before the demo meant anything.",
        "We built it, demonstrated it and successfully defended it. The lesson I kept is to ask what happens when each link in the chain breaks, and make sure the most important job still gets done.",
      ] },
    ],
  },
];

export const postPath = (slug: string) => `/writing/${slug}`;
export const formatDate = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
