/* =========================================================
   AI in a Diverse World — all site content lives here.
   Change a field and save: the overview page and the episode
   pages update automatically.
   ========================================================= */

const SITE = {
  title: "AI in a Diverse World",
  tagline: "Expert conversations on diversity, everyday life and the future of AI",
  slogan: "No hype. No doom.",
  // TODO: fill in the real show links once the feed is live. Empty = hidden.
  platforms: [
    { name: "Spotify", url: "" },
    { name: "Apple Podcasts", url: "" },
    { name: "YouTube", url: "" },
    { name: "RSS", url: "" },
  ],
};

// Order = order on the site: Elena always first.
const HOSTS = [
  {
    name: "Elena Nuñez Castellar",
    initials: "EN",
    photo: "assets/hosts/elena.jpg",
    role: "Co-host",
    bio: "Elena Nuñez Castellar is an Assistant Professor of Intelligence Augmentation at Eindhoven University of Technology. A psychologist by training, with a PhD from Ghent University, she studies the human side of AI: how attention, trust and cognition shape the way we use AI tools, and what effective human oversight of AI requires.",
    // How people reach this host (there is no separate podcast inbox).
    // Shown under "Get in touch" and on the host card. Leave empty to hide.
    contact: {
      email: "",    // e.g. "name@example.com"
      linkedin: "https://www.linkedin.com/in/elena-nunez-castellar-126b2ab2/",
      website: "https://www.tue.nl/en/research/researchers/elena-nunez-castellar", // optional, shown on the host card only
      websiteLabel: "TU/e profile", // optional: link text (default: the site's name)
      newsletter: "", // optional, shown on the host card only
    },
  },
  {
    name: "Wim Casteels",
    initials: "WC",
    photo: "assets/hosts/wim.jpg",
    role: "Co-host",
    bio: "Wim Casteels is a lecturer and researcher in IT and AI at AP University of Applied Sciences and Arts Antwerp. A physicist by training, he focuses on the impact of AI on society, a theme he explores in his book “Het masker van AI” (The Mask of AI) and in a weekly newsletter of the same name on LinkedIn and Substack.",
    contact: { email: "", linkedin: "https://www.linkedin.com/in/wim-casteels-213720b4/", website: "https://wimcasteels.be", newsletter: "https://maskofai.substack.com/" },
  }
];

/* Behind the scenes: shown as a thank-you under the hosts.
   photo: e.g. "assets/crew/fe.jpg" (square). Empty = coloured circle with initials.
   linkedin: full URL of their profile (optional): their name becomes a link.
   Only add a photo with the person's permission. */
const CREW_INTRO = "This podcast would not have been possible without the technical support of Fé, Tom and Sebastian, journalism students at AP University of Applied Sciences and Arts Antwerp.";
const CREW = [
  { name: "Fé Salden", initials: "FS", photo: "assets/crew/fe.jpg", role: "Journalism student", linkedin: "https://www.linkedin.com/in/f%C3%A9-salden-b87a87358/" },
  { name: "Tom Hens", initials: "TH", photo: "assets/crew/tom.jpg", role: "Journalism student", linkedin: "https://www.linkedin.com/in/tom-hens-0aa533332/" },
  { name: "Sebastian Migliaccio", initials: "SM", photo: "assets/crew/sebastian.jpg", role: "Journalism student", linkedin: "https://www.linkedin.com/in/sebastian-migliaccio-ba7b3a294/" },
];

/* Guest `role` is shown in full in the guest box on the episode page.
   Optional `roleShort` replaces it in Meet the guests and the episode header.

   Season 1: 6 episodes, every Tuesday from 19 January to 23 February 2027.
   `date` is the release date (YYYY-MM-DD). Until that date the site shows
   "Out on <date>" and no player. Empty fields are simply not shown.

   Still to fill in per episode: summary, duration, audio, the guest's
   role, bio and photo, and afterwards takeaways, tryThis, chapters,
   sources and transcript.
   `keywords`: shown as labels on the episode.
   `color`: the episode's colour (coral, amber, teal, indigo, rose or green). */
const EPISODES = [
  {
    id: "1",
    number: 1,
    title: "Behind the Math: How Human Bias Sneaks Into AI",
    date: "2027-01-19",
    duration: "",   // e.g. "45 min"
    color: "green",
    keywords: ["Fairness", "Responsible AI"],
    summary: "",    // 2–3 sentences about the conversation
    audio: "",      // URL of the mp3 (from your podcast host)
    guest: {
      name: "Toon Calders",
      initials: "TC",
      photo: "assets/guests/calders.jpg",
      role: "Professor, University of Antwerp",
      bio: "",    // 1–3 sentences
      links: [{ name: "LinkedIn", url: "https://www.linkedin.com/in/toon-calders-a98bb144/" }],
    },
    takeaways: [],  // key insights, one sentence each
    tryThis: [],    // practical tips for listeners
    chapters: [],   // e.g. { time: "03:10", title: "..." }
    sources: [],    // e.g. { name: "...", url: "https://..." }
    transcript: "", // full transcript, blank line between paragraphs
  },
  {
    id: "2",
    number: 2,
    title: "What AI Sees, and What It Misses",
    date: "2027-01-26",
    duration: "",   // e.g. "45 min"
    color: "indigo",
    keywords: ["Explainability", "Visual bias"],
    summary: "",    // 2–3 sentences about the conversation
    audio: "",      // URL of the mp3 (from your podcast host)
    guest: {
      name: "José Oramas",
      initials: "JO",
      photo: "assets/guests/oramas.jpg",
      role: "Associate Professor, University of Antwerp (sqIRL/IDLab, imec)",
      bio: "",    // 1–3 sentences
      links: [{ name: "LinkedIn", url: "https://www.linkedin.com/in/jose-oramas/" }],
    },
    takeaways: [],  // key insights, one sentence each
    tryThis: [],    // practical tips for listeners
    chapters: [],   // e.g. { time: "03:10", title: "..." }
    sources: [],    // e.g. { name: "...", url: "https://..." }
    transcript: "", // full transcript, blank line between paragraphs
  },
  {
    id: "3",
    number: 3,
    title: "Square Eyes: Who Builds AI, and Who Gets Left Out?",
    date: "2027-02-02",
    duration: "",   // e.g. "45 min"
    color: "rose",
    keywords: ["Tech culture", "Education"],
    summary: "",    // 2–3 sentences about the conversation
    audio: "",      // URL of the mp3 (from your podcast host)
    guest: {
      name: "Felienne Hermans",
      initials: "FH",
      photo: "assets/guests/hermans.jpg",
      role: "Professor of Computer Science Education, computer science teacher, author, and columnist for de Volkskrant and Onderwijsblad",
      roleShort: "Professor of Computer Science Education, author and columnist",
      bio: "",    // 1–3 sentences
      links: [{ name: "LinkedIn", url: "https://www.linkedin.com/in/felienne/" }],
    },
    takeaways: [],  // key insights, one sentence each
    tryThis: [],    // practical tips for listeners
    chapters: [],   // e.g. { time: "03:10", title: "..." }
    sources: [],    // e.g. { name: "...", url: "https://..." }
    transcript: "", // full transcript, blank line between paragraphs
  },
  {
    id: "4",
    number: 4,
    title: "Warm Technology: Whose Intelligence Are We Augmenting?",
    date: "2027-02-09",
    duration: "",   // e.g. "45 min"
    color: "teal",
    keywords: ["Human agency", "Inclusive design"],
    summary: "",    // 2–3 sentences about the conversation
    audio: "",      // URL of the mp3 (from your podcast host)
    guest: {
      name: "Wijnand IJsselsteijn",
      initials: "WI",
      photo: "assets/guests/ijsselsteijn.jpg",
      role: "Full Professor of Human-Technology Interaction, Co-director ECDT, Distinguished NIAS Lorentz Fellow",
      roleShort: "Full Professor of Human-Technology Interaction",
      bio: "",    // 1–3 sentences
      links: [{ name: "LinkedIn", url: "https://www.linkedin.com/in/ijsselsteijn/" }],
    },
    takeaways: [],  // key insights, one sentence each
    tryThis: [],    // practical tips for listeners
    chapters: [],   // e.g. { time: "03:10", title: "..." }
    sources: [],    // e.g. { name: "...", url: "https://..." }
    transcript: "", // full transcript, blank line between paragraphs
  },
  {
    id: "5",
    number: 5,
    title: "A Seat at the Table: Who Shapes AI at Work?",
    date: "2027-02-16",
    duration: "",   // e.g. "45 min"
    color: "amber",
    keywords: ["AI adoption", "AI literacy"],
    summary: "",    // 2–3 sentences about the conversation
    audio: "",      // URL of the mp3 (from your podcast host)
    guest: {
      name: "Jan Van Looy",
      initials: "JV",
      photo: "assets/guests/vanlooy.jpg",
      role: "Director / Specialist Leader AI at Deloitte, AI Institute Lead",
      bio: "",    // 1–3 sentences
      links: [{ name: "LinkedIn", url: "https://www.linkedin.com/in/janvanlooy/" }],
    },
    takeaways: [],  // key insights, one sentence each
    tryThis: [],    // practical tips for listeners
    chapters: [],   // e.g. { time: "03:10", title: "..." }
    sources: [],    // e.g. { name: "...", url: "https://..." }
    transcript: "", // full transcript, blank line between paragraphs
  },
  {
    id: "6",
    number: 6,
    title: "Deepfakes and Democracy: Who Falls for It, and Who Fights Back?",
    date: "2027-02-23",
    duration: "",   // e.g. "45 min"
    color: "coral",
    keywords: ["Democracy", "Media literacy"],
    summary: "",    // 2–3 sentences about the conversation
    audio: "",      // URL of the mp3 (from your podcast host)
    guest: {
      name: "Alain Goossens",
      initials: "AG",
      photo: "assets/guests/goossens.jpg",
      role: "Managing Partner at Sparkle, Founder of Lantana",
      bio: "",    // 1–3 sentences
      links: [{ name: "LinkedIn", url: "https://www.linkedin.com/in/alain-goossens-35649a/" }],
    },
    takeaways: [],  // key insights, one sentence each
    tryThis: [],    // practical tips for listeners
    chapters: [],   // e.g. { time: "03:10", title: "..." }
    sources: [],    // e.g. { name: "...", url: "https://..." }
    transcript: "", // full transcript, blank line between paragraphs
  },
];
