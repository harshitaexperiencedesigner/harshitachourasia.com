import { swatches, stats, chain, chips, steps, tiles, columns, table, quotes, statement, tree, timeline, senses, join } from "./graphics"

// Case studies. Copied from the Framer CMS ("Work" collection).
// Gallery GIFs are still served from Framer's CDN until the originals are added to /public/images.

const fr = (file: string) => `https://framerusercontent.com/images/${file}`

// crop: show only rows y0..y1 of a tall source image (source pixel units, w × h = full image size)
export type Img = {
  src: string
  alt: string
  // show only part of a large board (source pixels; w × h = full board size)
  crop?: { w: number; h: number; y0: number; y1: number; x0?: number; x1?: number }
  // a graphic drawn in code instead of an image
  html?: string
  // half width: two sit side by side on desktop
  half?: boolean
  // show inside an animated device mockup
  device?: "macbook"
}

export type ProtoLink = { href: string; label: string; kind: "figma" | "web" }

export type Project = {
  slug: string
  rollNo: string
  title: string
  category: string
  year: string
  cover: Img
  description: string
  largeTitle: string
  heading1: string
  body1: string
  heading2: string
  body2: string
  heading3: string
  title1: string
  text1: string
  title2: string
  text2: string
  gallery: Img[]
  // Images placed directly under a paragraph: key = paragraph/list index inside body1 or body2
  figures1?: Record<number, Img[]>
  figures2?: Record<number, Img[]>
  // "side" puts each paragraph and its images next to each other on desktop
  figureLayout?: "below" | "side"
  // The case study as its original visual deck: shown full width, in place of the text sections
  slides?: { dir: string; count: number; alt: string; seamless?: boolean; ratio?: string; prefix?: string }
  // Prototype buttons shown under the "Design response" heading
  prototypes?: ProtoLink[]
  // Embedded walkthrough videos (iframe URLs) shown after "Design response"
  videos?: { src: string; title: string }[]
}

const BE = "https://mir-s3-cdn-cf.behance.net/project_modules/1400/"
// A section of a long Behance board: y0..y1 in the board's original pixels
const bc = (file: string, w: number, h: number, y0: number, y1: number, alt: string): Img => ({ src: BE + file, alt, crop: { w, h, y0, y1 } })
const MT = (y0: number, y1: number, alt: string) => bc("1fd501209557869.6701952ddc26b.png", 1920, 21772, y0, y1, alt)
const ICL = (y0: number, y1: number, alt: string) => bc("b50d1b199116655.664c83d5adc89.jpg", 1920, 32374, y0, y1, alt)
const ICS = (y0: number, y1: number, alt: string): Img => ({ ...ICL(y0, y1, alt), crop: { w: 1920, h: 32374, y0, y1, x0: 360, x1: 1590 }, half: true })
const CCV = (id: string) => `https://www-ccv.adobe.io/v1/player/ccv/${id}/embed?api_key=behance1&bgcolor=%23111111`

// A graphic drawn in code (styled in globals.css under "case-study graphics")
const g = (id: string, alt: string, html: string): Img => ({ src: "#" + id, alt, html })

const ANOVA_STATS = `<div class="viz-stats">
  <div><span class="n">17%</span><span class="l">of platelet units discarded over three years across 50 Telangana blood banks</span></div>
  <div><span class="n">58%</span><span class="l">of those discards caused by expiry before use</span></div>
  <div><span class="n">5–7</span><span class="l">days of shelf life, only with constant agitation at 20–24°C</span></div>
</div>
<div class="viz-chain"><span>No agitation in transit</span><i>→</i><span>Platelets clot within hours</span><i>→</i><span>Unit discarded</span></div>`

const ANOVA_SPECS = `<div class="viz-specs">
  <div><span class="n">5.5 kg</span><span class="l">Backpack form, carried on foot or by bike</span></div>
  <div><span class="n">60 CPM</span><span class="l">Continuous, counter-balanced agitation</span></div>
  <div><span class="n">20–24°C</span><span class="l">Held by passive aerospace-grade insulation</span></div>
  <div><span class="n">22 h</span><span class="l">Battery life for the longest rural routes</span></div>
</div>`

const ANOVA_BALANCE = `<div class="viz-balance"><svg viewBox="0 0 560 220" role="img" aria-label="Two platforms moving in opposite directions">
  <rect x="140" y="20" width="280" height="180" rx="10" fill="none" stroke="rgba(232,240,247,.25)"/>
  <rect x="190" y="58" width="180" height="34" rx="4" fill="rgba(232,240,247,.08)" stroke="#e8f0f7"/>
  <rect x="190" y="128" width="180" height="34" rx="4" fill="rgba(232,240,247,.08)" stroke="#e8f0f7"/>
  <path d="M230 75h90m-12-8 12 8-12 8" fill="none" stroke="#e8f0f7" stroke-width="2"/>
  <path d="M330 145h-90m12-8-12 8 12 8" fill="none" stroke="#e8f0f7" stroke-width="2"/>
  <text x="20" y="80" fill="rgba(232,240,247,.6)" font-size="13">Platform A →</text>
  <text x="20" y="150" fill="rgba(232,240,247,.6)" font-size="13">← Platform B</text>
  <text x="440" y="105" fill="#e8f0f7" font-size="14">Forces cancel:</text>
  <text x="440" y="125" fill="rgba(232,240,247,.6)" font-size="13">bags move,</text>
  <text x="440" y="143" fill="rgba(232,240,247,.6)" font-size="13">backpack stays still</text>
</svg></div>`

const c = (file: string, alt: string): Img => ({ src: `/images/cases/${file}.jpg`, alt })

const PROTO = {
    visionaari: "https://www.figma.com/proto/ComY9ytn0rHNYDd721D0Hd/Finance-Edtech?page-id=0%3A1&node-id=43-6302&p=f&viewport=-1112%2C-1297%2C0.24&t=XdxJL72Njqd7t937-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=43%3A6302",
    safegatherDashboard: "https://tanupriya07.github.io/Safe_Gather/",
    safegatherSos: "https://www.figma.com/proto/CzbaHrhKzd5UodCEsGIDLo/SafeGather?page-id=0%3A1&node-id=1103-2032&p=f&viewport=1499%2C596%2C0.14&t=VXh3ycAucDDZ3A7v-1&scaling=contain&content-scaling=fixed&starting-point-node-id=1103%3A2032",
}

export const projects: Project[] = [
  {
    slug: "jiosaavn-refresh",
    slides: { dir: "js", count: 12, alt: "JioSaavn homepage refresh case study" },
    rollNo: "(01)",
    title: "JioSaavn, Re-tuned",
    category: "Visual Design · Art Direction",
    year: "2026",
    cover: { src: "/images/saavn-cover.jpg", alt: "Refreshed JioSaavn mobile homepage" },
    description: `<p>A homepage refresh for a generation raised on Bollywood and Billie Eilish: the mobile homepage, its desktop adaptation and the process between them.</p><p><strong>Context:</strong> Jr. Art Director assignment, December 2026. A concept, not affiliated with JioSaavn. <strong>Tools:</strong> Figma.</p>`,
    largeTitle: "Bolder, more alive, more Indian: a JioSaavn homepage where colour carries meaning.",
    heading1: "(Brief & approach)",
    body1: `<p><strong>The brief.</strong> Make the JioSaavn homepage bolder, more alive and more Indian. Deliverables: three key homepage sections on mobile, a desktop adaptation and a short, honest note.</p><p><strong>Process.</strong> I mapped the client wireframe as one continuous homepage, read the references for rules rather than looks, explored a loud first version, then built a system: foundations, components, real content and finally the desktop layout.</p><p><strong>Reading the moodboard.</strong> It wasn’t asking for more colour. It was asking for colour that means something: night is the stage, colour is light, and India lives in faces, languages and festivals, not ornament.</p><p><strong>Wireframe to visual.</strong> Same structure, a new soul. All nine wireframe sections stay in order, top to bottom, now carried by real chart songs, real covers and artist photos.</p>`,
    heading2: "(Design response)",
    body2: `<p><strong>V1 was loud. V2 means something.</strong> My first pass used aurora gradients, illustrated imagery and heavy glass. It was energetic, but colour stopped meaning anything. V2 gives every choice a job.</p><p><strong>Foundations.</strong> One action colour and a whole country of content colours: Saavn Teal is reserved for play, selection and highlights, while an Indian palette (Rani, Genda, Peacock, Jamun, Sindoor, Haldi) carries cards and moods. Urbanist type scale, 8pt grid, 44pt touch targets, WCAG AA contrast.</p><p><strong>Components.</strong> Every block is a component with variants, from the notch nav bar and glass category tiles to scalloped artist cards, regional cards and a festive banner.</p><p><strong>Micro-interactions.</strong> Motion that confirms, never decorates: the tab bubble drops out of the old tab and rises in the new one, play and like give instant feedback, and artist cards breathe with a waveform loop. 24 prototype interactions in total.</p><p><strong>Mobile homepage.</strong> One continuous scroll true to the wireframe: header, top picks, categories, trending, a wedding-season festive moment, mood playlists, top 10 artists, regional picks and Sound Circle.</p><p><strong>Desktop adaptation.</strong> Not the phone made wider. The same components and tokens, with new layout judgement for a wide screen.</p>`,
    heading3: "(Reflection)",
    title1: "Trade-off",
    text1: "Urbanist stands in for JioSaavn’s Gilroy; on desktop, only the layout changes, never the components.",
    title2: "Design lesson",
    text2: "Colour only works when it has a job: one action colour, and a whole palette for content.",
    gallery: [],
    figures1: {
      0: [g("js-brief", "Who it’s for", join(statement("Bolder, more alive, more Indian.", "The brief"), tiles([
        { k: "Primary", t: "Gen Z", d: "Feels interface quality like a track. Bold type, real depth, colour that carries meaning." },
        { k: "Secondary", t: "Millennials", d: "Same energy, a little more structure. Needs to find what they want fast and trust the hierarchy." },
        { k: "Throughline", t: "India", d: "Not decoration. In the colours, the languages, the festivals and the faces we actually listen to." },
      ], 3)))],
      1: [g("js-process", "From reading references to real content", steps([
        { t: "Map the wireframe", d: "9 sections, one continuous homepage" },
        { t: "Read the references", d: "Pull out rules, not looks" },
        { t: "V1 exploration", d: "Loud: aurora, illustration, heavy glass" },
        { t: "Own direction", d: "Pastel gradients, duotones, posters" },
        { t: "Foundations", d: "Type scale, palette, 8pt grid, AA" },
        { t: "Components", d: "Variants and 24 interactions" },
        { t: "Real content", d: "Chart songs, covers, artist photos" },
        { t: "Desktop", d: "Sidebar, grid, right rail" },
      ]))],
      2: [g("js-moodboard", "What the moodboard told me", join(statement("The moodboard wasn’t asking for more colour. It was asking for colour that means something."), chips(["Dark stage", "Colour as light", "Glass only where things float", "India without ornament", "Teal has one job"])))],
      3: [c("saavn-wire2", "Wireframe to curated final UI: the client’s full homepage wireframe (left) rebuilt as the V2 interface (right), every section in the same order")],
    },
    figures2: {
      0: [c("saavn-iter", "V1 (vibrant soul) and V2 (curated direction)"), g("js-v2", "What changed from V1 to V2", tiles([
        { k: "01", t: "Colour with a job", d: "Teal only on play, selected and highlights; the Indian palette carries content." },
        { k: "02", t: "Real content", d: "Real chart songs, covers and artist photos replaced placeholder art." },
        { k: "03", t: "The client wireframe", d: "Rebuilt as one continuous scroll: all 9 sections, in order." },
        { k: "04", t: "Calmer depth", d: "Glass only where things float; soft blurred glows instead of aurora washes." },
      ]))],
      1: [g("js-found", "Foundations: one action colour, a whole country of content colours", join(swatches([
        { name: "Saavn Teal", hex: "#2BC5B4", role: "Action only" },
        { name: "Rani", hex: "#E8358A", role: "Romance" },
        { name: "Genda", hex: "#FF8A3D", role: "Warmth" },
        { name: "Peacock", hex: "#1B8FC9", role: "Calm" },
        { name: "Jamun", hex: "#7B3FE4", role: "Depth" },
        { name: "Sindoor", hex: "#F0532D", role: "Energy" },
        { name: "Haldi", hex: "#FFC14D", role: "Festive" },
        { name: "Night", hex: "#121212", role: "Stage" },
      ]), table(["Type · Urbanist", "Layout & access"], [["Large Title 36 · Title 30 · Title 2 22", "8pt grid · 16pt margins"], ["Headline 17 · Body 15–17 · Caption 11–12", "44pt touch targets · contrast ≥ 4.5:1"]])))],
      2: [c("saavn-comp", "Component library")],
      3: [c("saavn-micro", "All four tab bubble states (Home, Discover, Library, Profile) and the breathing artist card"), g("js-motion", "Motion specs", table(["Interaction", "Transition", "Easing", "Time"], [
        ["Tab switch", "Smart animate", "Gentle spring", "350 ms"],
        ["Play / pause", "Smart animate + glow", "Gentle spring", "300 ms"],
        ["Like on / off", "Smart animate", "Bouncy / ease-out", "450 / 200 ms"],
        ["Chip select", "Dissolve", "Ease-out", "200 ms"],
        ["Artist waveform", "After delay, loop", "Ease in-out", "450 ms"],
      ]))],
      4: [c("saavn-mobile", "The mobile homepage, one continuous scroll")],
      5: [{ src: "/images/cases/saavn-desktop-full.jpg", alt: "Desktop adaptation: the full homepage", device: "macbook" }, g("js-desktop", "Desktop layout calls", tiles([
        { k: "01", t: "Bottom nav → sidebar", d: "Room for your playlists; Home keeps the teal fill, like the mobile bubble." },
        { k: "02", t: "Mini player → right rail", d: "Now Playing, Up next and Sound Circle stay visible while you browse." },
        { k: "03", t: "Swipes → grids", d: "Top picks become a two-up, Trending a ranked five-across row." },
        { k: "04", t: "Paired small sections", d: "Categories and Mood Playlists share one row: half the scroll." },
      ]))],
    },
  },
  {
    slug: "trip-flow",
    slides: { dir: "tf", count: 20, alt: "Trip Flow case study" },
    rollNo: "(02)",
    title: "Trip Flow",
    category: "AI Product · UX Design",
    year: "2026",
    cover: { src: "/images/tripflow-cover3.jpg", alt: "Trip Flow: an AI travel agent that gets a group of friends to agree on one trip" },
    description: `<p>An AI travel agent for the friend who always plans: six friends answer the same short questions, budgets stay private, and nothing is booked until everyone says yes. A concept for MakeMyTrip.</p><p><strong>Tools:</strong> Figma, Claude (working prototype).</p>`,
    largeTitle: "Booking isn’t the hard part. Agreeing is. Trip Flow designs the agreement, not another travel chatbot.",
    heading1: "(Problem & research)",
    body1: `<p><strong>The problem.</strong> Group trips die in the chat. Most Indian planners say their trip only happened because they took charge, and coordinating schedules and budgets is what they find most stressful.</p><p><strong>The gap.</strong> MakeMyTrip’s Myra can already book a whole trip by chat, but it listens to one person. Trip Flow adds what a group needs: everyone answers, every budget stays private and still counts, and nothing is booked until all of them agree.</p><p><strong>Who it’s for.</strong> The coordinator, 25 to 35, who plans for four to eight friends and dreads chasing replies and asking about money. And the quiet friend, who says “anything works” when they mean “it’s too much”.</p><p><strong>Three conversations.</strong> I didn’t ask “would you use this?”, I asked what really happened on their last trip. Each answer became a design decision.</p><p><strong>Three directions, two dropped.</strong> A solo planner solved search, not agreement. A split-day planner got too busy past two people. A shared agent, where everyone answers the same questions and sees one plan, scaled, and nobody has to chase.</p>`,
    heading2: "(Design response)",
    body2: `<p><strong>From “where should we go?” to booked.</strong> Six friends in three cities, five days in Mussoorie: invite, vote, answer, walk through the plan, agree, book, with one approval at the very end.</p><p><strong>Ten small questions that never feel like a form.</strong> One thing at a time, mostly taps on real photos. Everyone gets the same questions so the loudest taste doesn’t win, money is asked in private, and a skipped answer never blocks the group.</p><p><strong>It shows its work.</strong> While planning, short status lines say what it’s doing. Then “Why this plan?” explains in five plain lines what it weighed (about 9,000 plans), why this one won, and what it left out.</p><p><strong>“Not yet” is a real answer.</strong> Approval comes last, after every day and the stay. Say what feels off (too costly, too hectic) and only that part changes; changes go to a quick vote, and all six say yes before booking.</p><p><strong>When a train sells out mid-booking</strong>, everything else is held, each alternative shows its real price and time, and limits are flagged as “over a private limit” without saying whose.</p><p><strong>When things go wrong, it offers a way on:</strong> over budget, a late flight, rain on Sunday, or the AI going offline. The plan is saved and quick buttons still work.</p><p><strong>AI proposes, rules check, people decide.</strong> A language model can write a lovely plan with a closed café in it, so it never does the maths: opening hours, drives, fares and limits are checked by rules, and the model only explains the result.</p><p><strong>Where I said no to AI.</strong> I rejected a US money survey as proof for India and an AI flow that asked for approval before people had seen the plan; I changed it to show one day at a time.</p><p><strong>Light for the day, dark for the 11 pm chat.</strong> Same layout and words, only colour changes, built to WCAG 2.2 AA: 44px tap areas, 10.9:1 text contrast, visible focus, reduced motion and spoken updates.</p>`,
    heading3: "(Reflection)",
    title1: "Trade-offs",
    text1: "Everyone answering is slower than one planner; private budgets mean Flow can’t say who is short; approval last means a longer first read.",
    title2: "Next, with one more week",
    text2: "Test with one real group of six phones, handle a dropout after booking, and try Hindi and Hinglish.",
    gallery: [],
    figures1: {
      0: [g("tf-stats", "Klook travel planner survey, India, August 2026", join(statement("Booking isn’t the hard part. Agreeing is."), stats([
        { n: "64%", l: "say their trips left the chat only because they took charge" },
        { n: "64%", l: "find coordinating everyone’s schedules stressful" },
        { n: "59%", l: "find managing everyone’s budgets stressful" },
      ]), stats([{ n: "60%+", l: "spend over ten hours organising one trip" }], 3)))],
      1: [g("tf-gap", "Myra today vs what Trip Flow adds", join(columns([
        { t: "Myra today", items: ["One traveller describes the trip", "Books flights and hotels end to end, in chat", "Answers questions midway, without starting over"] },
        { t: "What Trip Flow adds", items: ["Six people answer the same ten questions", "Every budget stays private, and still counts", "Nothing is booked until all of them say yes"] },
      ]), statement("So I didn’t design another travel chatbot. I designed the agreement.")))],
      2: [g("tf-personas", "Two people the design is for", tiles([
        { k: "The group coordinator", t: "“Get 6 friends to agree on one trip.”", d: "Needs one plan everyone said yes to, not forty messages. Dreads chasing replies and asking friends about money." },
        { k: "The quiet friend", t: "Says “anything works”. Means “it’s too much”.", d: "Invited, not organising. Needs to say a number once, without the group seeing it." },
      ]))],
      3: [g("tf-interviews", "What they said, and what I designed", tiles([
        { k: "Aditi, 26 · plans", t: "“Keeping everyone on the same page is so tough.”", d: "→ The same short questions for everyone" },
        { k: "Rahul, 23 · follows", t: "“Why spend extra? A simple guesthouse works too.”", d: "→ A private budget the plan always obeys" },
        { k: "Varun, 29 · trip never happened", t: "“Let’s plan it some other time…”", d: "→ A clear yes or no from each person" },
      ], 3))],
      4: [c("tf-directions", "Three directions explored; the shared agent was chosen")],
    },
    figures2: {
      0: [c("tf-flow", "The full flow: invite, vote, answer, walk through, agree, book")],
      1: [c("tf-questions", "One question at a time, money asked in private")],
      2: [c("tf-work", "The plan, and “Why this plan?”")],
      3: [c("tf-notyet", "“Not yet” changes only what feels off")],
      4: [c("tf-train", "A train sells out halfway through booking")],
      5: [c("tf-wrong", "Recovery for the four most likely failures")],
      6: [g("tf-arch", "How the AI is split", steps([
        { t: "Friends give", d: "Votes, tastes, dates, a pace and a private budget" },
        { t: "Planner checks", d: "Hours, drives, fares and limits are rules, never guesses" },
        { t: "Flow explains", d: "Turns the best plan into a few words and answers questions" },
        { t: "Friends approve", d: "Everyone says yes, or it goes back with a reason" },
      ]))],
      7: [c("tf-ai", "Before and after my notes on the AI’s first map")],
      8: [c("tf-themes", "Light and dark themes"), g("tf-a11y", "Accessibility, by the numbers", stats([
        { n: "44px", l: "smallest tap area (AA asks for 24px)" },
        { n: "10.9:1", l: "main text contrast (AA asks for 4.5:1)" },
        { n: "5.5:1", l: "helper text contrast" },
      ]))],
    },
    prototypes: [{ href: "https://claude.ai/artifact/U4hchodR5Z3xtwpCMyr6Hk", label: "Open the working prototype", kind: "web" }],
  },
  {
    slug: "vespera-ev-cockpit",
    slides: { dir: "vp2", count: 35, alt: "Vespera, an EV cockpit case study" },
    rollNo: "(03)",
    title: "Vespera · EV Cockpit",
    category: "Automotive HMI · UX & UI Design",
    year: "2026",
    cover: { src: "/images/vespera-cover.jpg", alt: "Vespera: cluster, infotainment and assistant screens for a premium EV cockpit" },
    description: `<p>One wide screen for a premium EV, set over a calm horizon: an instrument cluster behind the wheel, infotainment for both front seats, and a voice assistant in the seam between them. Six months at CREAT, INITIA Designs (Uno Minda), from benchmarks to final UI.</p><p><strong>Role:</strong> UX & UI designer, research through final UI and prototype. <strong>Tools:</strong> Figma.</p>`,
    largeTitle: "A cockpit that stays quiet until you need it: speed and warnings where the eyes already are, and the rest by voice.",
    heading1: "", body1: "", heading2: "", body2: "", heading3: "",
    title1: "", text1: "", title2: "", text2: "",
    gallery: [],
  },
  {
    slug: "visionaari",
    rollNo: "(04)",
    title: "VisioNaari",
    category: "Gamified EdTech · Figma",
    year: "Appnova 2026",
    cover: { src: "/images/visionaari.jpg", alt: "VisioNaari gamified financial-literacy app shown on a phone" },
    description: `<p>Women own 39.2% of India’s bank accounts and contribute 39.7% of deposits. Women held DEMAT accounts grew fourfold, from 6.67 million in 2021 to 27.71 million in 2024. Yet 21% of India’s female population is financially illiterate.</p><p><strong>Team:</strong> Tanupriya Das and Harshita Chourasia.</p>`,
    largeTitle: "A gamified EdTech app that builds financial knowledge for Indian millennial women.",
    heading1: "(Research & framing)",
    body1: `<p><strong>Persona 1: Pinky Kaur, 35, homemaker.</strong> Manages household finances with no fixed personal income and relies on kitty parties and small savings. She lacks confidence in investment decisions, fears making mistakes with family money and depends on male family members. Conservative profile: gold ETFs, post office RD, PPF and fixed deposits.</p><p><strong>Persona 2: Seema Sharma, 28, working woman.</strong> A salaried professional seeking wealth creation who struggles with time, too many investment options and information overload. Moderate to aggressive profile: SIPs, ELSS, mutual funds and stocks.</p><p><strong>Gaming trends.</strong> Millennial women are the largest audience for Candy Crush Saga in India (Lumikai, State of India Gaming FY24), so learning could meet them where they already play.</p><p><strong>Gaps found.</strong> </p><ul><li>Complex financial jargon creates a steep learning curve.</li><li>Fear of loss prevents experimenting with real money.</li><li>Passive videos and blogs fail to engage.</li><li>Generic advice ignores women’s life stages and goals.</li><li>Working women and homemakers lack time for traditional courses.</li></ul>`,
    heading2: "(Design response)",
    body2: `<p><strong>The solution.</strong> A story driven learning app with Candy Crush style mechanics and familiar Indian games. Users create an avatar, complete quests, compete in challenges and earn rewards.</p><p><strong>Main story quests.</strong> Concepts are introduced level by level through real life scenarios: Banking &amp; Savings (levels 1 to 20), Mutual Funds &amp; SIPs (21 to 40) and Market Basics (41 to 50).</p><p><strong>Daily challenges.</strong> Quizzes hidden inside Tambola, Ludo and card games, with progressive learning and risk and loss simulation based on each player’s progress.</p><p><strong>Rewards.</strong> Gold bars earned by completing levels buy story hints, skins and accessories, with a leaderboard for friendly competition.</p><p><strong>Visual system.</strong> Warm pink #E67099 with deep plum #46313D, Baloo typography and friendly AI generated character illustrations. High fidelity screens cover choosing a buddy, registering, setting a goal, daily quests and daily reports of earnings and losses.</p>`,
    heading3: "(Result & future)",
    title1: "Result",
    text1: "2nd place at APPNOVA, the designathon at Cognizance IIT Roorkee 2026, one of Asia’s largest technical festivals.",
    title2: "Future scope",
    text2: "Investment races with friends, an AI financial buddy that explains market news simply, regional UI skins and 30 second panic challenges based on real market events.",
    gallery: [],
    prototypes: [{ href: PROTO.visionaari, label: "Figma prototype", kind: "figma" }],
    figures1: {
      0: [c("viso-3", "Persona 1: Pinky Kaur, homemaker")],
      1: [c("viso-4", "Persona 2: Seema Sharma, working woman")],
      2: [c("viso-6", "Gaming trends: Candy Crush and Ludo King audiences in India")],
      4: [c("viso-5", "Market analysis of existing finance learning apps"), g("viso-gaps", "Gaps found in how women learn about money", join(columns([{ t: "Learning", items: ["Educational gap at school and college level", "Complex financial jargon creates a steep learning curve", "Passive learning through videos and blogs fails to engage", "Generic advice ignores women’s specific life stages and goals"] }, { t: "Life", items: ["Fear of loss prevents experimenting with real money", "Working women and homemakers lack time for traditional courses", "Generational gaps leave women without financial role models"] }]), statement("Women need a fun and engaging way of learning about finance and investment so they can manage their own finances independently.", "Insight")))],
    },
    figures2: {
      0: [g("viso-solution", "The solution: a story-driven learning journey", join(statement("A story-driven learning app for Indian millennial women with low or no financial literacy, using Candy Crush-style game mechanics and familiar Indian games to make financial education engaging, accessible and relevant.", "Solution"), steps([{ t: "Create your avatar" }, { t: "Learn step by step" }, { t: "Earn rewards and prizes" }, { t: "Complete quests" }, { t: "Compete in challenges" }])))],
      1: [c("viso-10", "Information architecture"), c("viso-11", "Gaming mechanics: story quests, levels and rewards")],
      2: [c("viso-12", "Daily challenges, progressive learning and risk and loss simulation")],
      4: [c("viso-13", "Visual system: logo, Baloo type, colours, components and characters"), c("viso-14", "High fidelity screens"), c("viso-15", "Working prototype"), c("viso-17", "2nd place at APPNOVA, Cognizance IIT Roorkee 2026")],
    },
  },
  {
    slug: "ocean-flip-flap-book",
    slides: { dir: "bo", count: 8, alt: "Illustrated Learning: flip flap books for Bologna Children’s Book Fair 2024", seamless: true, prefix: "g" },
    rollNo: "(05)",
    title: "Ocean Flip Flap Book",
    category: "Book Illustration · Illustrator",
    year: "Bologna Fair, Italy 2024",
    cover: { src: "/images/ocean.jpg", alt: "A child reading illustrated flip flap books" },
    description: `<p>A concept based learning tool for Adarsh Publication’s thematic book series. The first edition is built on ocean animals, designed for children aged 2 to 7 and tailored for European aesthetic preferences.</p><p><strong>Role:</strong> Freelance Illustrator &amp; Concept Designer. <strong>Skills:</strong> children’s book illustration, visual storytelling, colour psychology for kids, character design, layout &amp; print design.</p>`,
    largeTitle: "Designed animal flip flap books for the Bologna Children’s Book Fair 2024.",
    heading1: "(Challenge & concept)",
    body1: `<p><strong>The challenge.</strong> Striking a visual balance across cultures. Indian children’s books often feature saturated colours and bold illustration, while European markets, especially Italy, prefer subtle, low contrast visuals with more breathing space. The flipbook had to be playful and humorous for children, yet align with European taste.</p><p><strong>Audience.</strong> Little minds with curious eyes, who expect visually interactive experiences, friendly characters and imaginative engagement. Design goals: simple recognisable forms, humour through mismatched body parts and pastel, clutter free environments.</p><p><strong>Concept.</strong> Each page splits vertically so children combine the front and back halves of 10 ocean animals, creating up to 100 combinations that support memory, recognition and early storytelling. Every page had to be self contained and align perfectly with the others through consistent anchor points.</p>`,
    heading2: "(Process)",
    body2: `<p><strong>Phase 1: Planning &amp; wireframes.</strong> Sketched layouts to test vertical alignment on a 26 × 20 cm artboard, built a custom grid in Illustrator and fixed two interaction points, the neck and belly, for smooth mix and match.</p><p><strong>Phase 2: Illustration.</strong> Drew every element with a pen tablet in Adobe Illustrator using smooth vector shapes: octopus, turtle, clownfish, prawn, dolphin, shark, whale, seal, seahorse and pufferfish.</p><p><strong>Phase 3: Feedback &amp; iteration.</strong> Shared batches of 3 to 5 characters with the client and refined anatomy, alignment, expressions and palette before approval.</p><p><strong>Phase 4: Cover design.</strong> A concept driven cover with room left for typography, delivered after a few rounds of feedback.</p><p><strong>Outcome.</strong> Delivered print ready Illustrator files with alignment baked into the grid and bleed. The book was submitted to the Bologna Children’s Book Fair 2024 (31 March to 3 April).</p>`,
    heading3: "(Impact & reflection)",
    title1: "Impact",
    text1: "Strong interest and purchase requests from international, especially Italian, publishers. It led to Wild, Farm and Bird editions and new Color Magic books.",
    title2: "Reflection",
    text2: "Designing joy for tiny hands and curious minds: thoughtful play can travel and connect across borders.",
    gallery: [],
    figureLayout: "side",
    figures1: {
      0: [c("ocean-challenge-hd", "Reference: European flip books with subtle, low contrast visuals")],
      1: [c("ocean-audience-hd", "Designing for little minds with curious eyes")],
      2: [c("ocean-concept-hd", "Mix and match: front and back halves combine into new animals")],
    },
    figures2: {
      0: [c("ocean-phase1-hd", "Wireframe grid with fixed intersection points for the neck and belly")],
      1: [c("ocean-phase2-hd", "Illustrating the ocean series in Adobe Illustrator")],
      2: [c("ocean-phase3-hd", "Client feedback rounds on each character")],
      3: [c("ocean-phase4-hd", "Cover design: Flip the Flap, Sea Animals")],
      4: [c("ocean-outcome-hd", "The finished flip flap books"), c("ocean-impact-hd", "A mix and match spread"), c("ocean-books-hd", "Follow-up Color Magic books: Wild Animals, Monsters and Farm Animals")],
    },
  },
  {
    slug: "safegather-ai",
    rollNo: "(06)",
    title: "SafeGather AI",
    category: "Responsible AI / Public Safety",
    year: "2025",
    cover: { src: "/images/safegather.jpg", alt: "SafeGather AI crowd management dashboard with a live density heatmap" },
    description: `<p>An AI crowd-safety system for Indian mega-events and religious gatherings, built with Tanupriya Das for AI for India at Designaari, IIT Roorkee. It pairs a live authority dashboard with a multilingual voice SOS app.</p><p><strong>Team:</strong> Harshita Chourasia, Tanupriya Das.</p><p><strong>Focus:</strong> Problem framing, ecosystem mapping, user flows, dashboard and SOS app UI, and a working prototype on Azure AI.</p>`,
    largeTitle: "Turning live crowd footage into early warnings authorities can act on, and an SOS anyone can trigger.",
    heading1: "(Research & framing)",
    body1: `<p><strong>The challenge.</strong> Undetected crowd surges cause preventable tragedies, like the Kumbh Mela 2025 stampede that left 30+ dead, because authorities have no early warning.</p><p><strong>The gap.</strong> Enterprise tools from NEC and PruTech cost millions, need stable internet, struggle with legacy systems and offer no local language support.</p><p><strong>The users.</strong> Attendees who speak only Hindi cannot use English-only police helplines and have no simple SOS in a crush. Police rely on delayed radio calls with zero live view of density.</p><p><strong>The urgency.</strong> India hosts 40+ mega-events a year. Manual radio monitoring will keep failing at that scale.</p>`,
    heading2: "(Design response)",
    body2: `<p><strong>The ecosystem.</strong> Drones, CCTV, IoT devices and the SOS app feed Azure. Computer vision reads crowd density per frame, an AI agent refines the signal, and alerts reach a central dashboard.</p><p><strong>For authorities.</strong> A live venue map with heatmaps over camera feeds, risk scores per zone, severity-ranked alerts and AI suggestions for de-escalation.</p><p><strong>For attendees.</strong> One-tap or voice SOS, live safety alerts, emergency contact and location sharing, all in a simple multilingual interface.</p><p><strong>Built, not just designed.</strong> Live Azure Function APIs analyse footage and return density heatmaps to an authority dashboard built in Angular 21, alongside a clickable Hindi voice SOS prototype.</p>`,
    heading3: "(Reflection)",
    title1: "Intentional choices",
    text1: "Crowd-level density instead of facial recognition, zone-level SOS tracking to prevent surveillance misuse, voice SOS for panicked users who cannot type, and a minimal dashboard for decisions under pressure.",
    title2: "What comes next",
    text2: "Live analysis was scoped to recorded footage and edge hardware is simulated. Next comes IoT support for low-connectivity sites, Hindi voice SOS testing and field pilots at 2 to 3 festivals.",
    gallery: [],
    prototypes: [{ href: PROTO.safegatherDashboard, label: "Live dashboard", kind: "web" }, { href: PROTO.safegatherSos, label: "SOS app prototype", kind: "figma" }],
    figures1: {
      1: [g("sg-framing", "Challenge, urgency, gap and opportunity", join(tiles([
        { t: "Challenge", d: "Undetected crowd surges lead to preventable tragedies (Kumbh Mela 2025 stampede, 30+ dead) because authorities lack early warning." },
        { t: "Urgency", d: "India hosts 40+ mega-events a year; manual radio monitoring will keep failing at scale." },
        { t: "Gap", d: "Enterprise AI (NEC, PruTech) costs millions, needs pristine internet and lacks local-language support." },
        { t: "Opportunity", d: "Azure AI and edge computing make predictive crowd intelligence possible on a grassroots budget." },
      ]), columns([
        { t: "Attendees in dense crowds", items: ["Often speak only Hindi; can’t navigate English-only helplines", "No simple way to trigger an SOS when trapped in a crush"] },
        { t: "Police and authorities", items: ["Rely on delayed, manual radio updates", "No real-time view of crowd density, so rerouting is reactive"] },
      ])))],
    },
    figures2: {
      0: [c("safegather-3", "The SafeGather AI ecosystem: drones, CCTV, IoT and the SOS app feeding Azure")],
      2: [c("safegather-4", "Dashboard prototype, SOS app prototype and both user flows")],
      3: [c("safegather-5", "System architecture on Azure")],
    },
  },
  {
    slug: "a-nova",
    rollNo: "(07)",
    title: "A-NOVA",
    category: "Medical Device · Product Design (in progress)",
    year: "2026",
    cover: { src: "/images/anova.jpg", alt: "A-NOVA portable platelet agitator backpack" },
    description: `<p>A portable, battery-powered platelet agitator that keeps platelets alive on the road, from blood banks to hospitals, camps and remote villages. Built at IIT Roorkee with Syed Habeeb Ur Rehman and Shivansh Gupta; currently in clinical validation.</p><p><strong>My role:</strong> Product engineering, industrial design &amp; thermal management.</p>`,
    largeTitle: "Platelets die in transit. A-NOVA is a backpack-sized agitator built to fix that, on any road.",
    heading1: "(Problem)",
    body1: `<p><strong>Platelets need constant, gentle motion at 20–24°C</strong> and last only 5–7 days. Blood banks agitate them on bench machines, but in transit they sit still in passive coolers, start clotting within hours and are thrown away. In one Telangana study, 17% of platelet units were discarded over three years, and the rate is rising.</p>`,
    heading2: "(Design response)",
    body2: `<p><strong>A-NOVA</strong> is a 5.5 kg backpack with continuous counter-balanced agitation at 60 cycles per minute, passive aerospace-grade insulation that holds 20–24°C, and a 22-hour battery, so a courier on a bike or on foot can carry a working “blood bank” anywhere.</p><p><strong>Counter-balanced motion.</strong> Two platforms oscillate in opposite directions, so the platelets keep moving while the backpack itself stays still and stable on rough roads.</p><p><strong>Status.</strong> Proof of concept completed (60 CPM, 22-hour battery and 21–23°C held in testing). Now in clinical validation, with regional blood banks lined up for field trials in Roorkee and Haridwar.</p>`,
    heading3: "(Next)",
    title1: "In progress",
    text1: "Clinical validation with blood banks, design for manufacture and the first field pilots.",
    title2: "Why it matters",
    text2: "68% of India is rural while blood banks sit in cities; safe transit decides whether a donation reaches the patient.",
    gallery: [],
    figures1: {
      0: [g("anova-stats", "Rai et al., Cureus, Dec 2025 (50 blood banks, Telangana)", ANOVA_STATS), c("anova-bloodbank", "Inside a blood bank, platelets rest on a powered agitator. On the road, they don’t.")],
    },
    figures2: {
      0: [g("anova-specs", "Prototype targets, validated in proof-of-concept testing", ANOVA_SPECS)],
      1: [g("anova-balance", "Counter-balanced dual-platform agitation", ANOVA_BALANCE), c("anova-cad", "Mechanism CAD: gear-driven dual platforms on bearings")],
      2: [c("anova-build", "Assembling the agitation mechanism"), c("anova-backpack", "Mechanism fitted inside the backpack")],
    },
  },
  {
    slug: "immersicall",
    rollNo: "(08)",
    title: "ImmersiCall",
    category: "AR/VR · Interaction Design",
    year: "2024",
    cover: { src: "https://mir-s3-cdn-cf.behance.net/projects/original/224346199116655.Y3JvcCw4MDgsNjMyLDAsMA.jpg", alt: "ImmersiCall: the future of VR calling" },
    description: `<p>A VR calling concept for people living away from home. ImmersiCall recreates the caller’s real surroundings with a 360° camera so a call feels like being in the same room, not looking at a flat screen.</p><p><strong>Tools:</strong> Figma, ProtoPie, Illustrator, Photoshop.</p>`,
    largeTitle: "Turning a video call into a visit home: an immersive VR calling concept for people living away from family.",
    heading1: "(Research & framing)",
    body1: `<p><strong>Overview.</strong> The brief was to pick an industry, explore where emerging technology could take it, and carry one idea from research to prototype. I chose telecommunication: calls connect people across any distance, yet still feel distant.</p><p><strong>The problem.</strong> Students and young professionals who move away for study or work often feel homesick. It affects 63% of people and shows up as sadness, anxiety, poor sleep, appetite changes and trouble focusing. Its roots sit where nostalgia, attachment to a place and attachment to people meet.</p><p><strong>Survey insights.</strong> What people miss most is not information but presence: 73% miss family gatherings, 54% miss emotional support and 42% miss familiar surroundings and pets. Homesickness also hurt sleep (30%) and concentration (34%).</p><p><strong>Attitudes.</strong> Most respondents said voice and video calls are still their main way to stay close, and open responses showed real interest in VR experiences that feel comforting and close to home.</p>`,
    heading2: "(Design response)",
    body2: `<p><strong>Design question.</strong> How might we ease homesickness and loneliness for people living away from home by nurturing emotional connection through immersive technology?</p><p><strong>Opportunity.</strong> Today’s calls engage only two senses, sight and hearing. I mapped emerging technology, from haptic “epidermal VR” to holo-tile floors, AR and VR calling, to see which could add presence without adding friction.</p><p><strong>Concept.</strong> ImmersiCall pairs a VR headset with a 360° camera on the other end. The caller’s room is reconstructed around you in real time, and a holo-tile floor lets you walk through it while staying in place.</p><p><strong>Four pillars.</strong> Human imitation (a lifelike presence of the other person), environment replication (their real space, not a generic avatar world), sensory simulation (adding touch through haptics) and free movement on the holo-tile floor.</p><p><strong>Design system &amp; structure.</strong> A calm navy-and-pink palette, Roboto for clear, legible text, and a shallow information architecture (setup, contacts, calls, settings) that keeps every control a step or two away inside VR.</p><p><strong>Low-fidelity wireframes.</strong> Before visual design, I worked out layout and hierarchy for the floating panels: the contact grid, the dialing screen and the in-call controls.</p><p><strong>Final flow.</strong> From the headset home screen, the user opens ImmersiCall, picks a contact from the floating grid, waits on the dialing screen, and the call connects inside the other person’s room.</p>`,
    heading3: "(Reflection)",
    title1: "What I’d test next",
    text1: "Comfort over long calls, privacy for the person being captured, and whether presence actually reduces homesickness compared with a video call.",
    title2: "Design lesson",
    text2: "Lead with the emotional need, then choose technology that serves it, not the other way round.",
    gallery: [],
    figures1: {
      1: [g("ic-problem", "Homesickness at a glance", join(
        stats([{ n: "63%", l: "of people say they have felt homesick" }], 1),
        columns([
          { t: "Causes", items: ["Unable to visit family", "Heavy workload", "Unmet expectations of campus life", "Little control over their environment"] },
          { t: "Symptoms", items: ["Low energy and motivation", "Trouble sleeping", "More drug or alcohol use", "Changes in appetite"] },
        ])))],
      2: [g("ic-survey", "Survey responses", join(
        `<p class="viz-title">What do you miss most about home?</p>` + stats([{ n: "73%", l: "family gatherings" }, { n: "54%", l: "emotional support from family" }, { n: "42%", l: "familiar surroundings and pets" }]),
        `<p class="viz-title">How does homesickness affect you?</p>` + stats([{ n: "30%", l: "sleep problems" }, { n: "34%", l: "trouble concentrating" }], 3)))],
      3: [g("ic-voices", "Open responses to “Can VR ease your homesickness?”", quotes(["VR is a good choice", "I need an app with live holographic visuals and recording features", "It would be a crazy experience", "Fostering closer connections", "Help alleviate feelings of loneliness", "Providing comfort and support to those in need"]))],
    },
    figures2: {
      0: [g("ic-hmw", "Design question", statement("How might we address homesickness and loneliness among bachelors living away from home by nurturing emotional connections and support through immersive technology?", "How might we"))],
      1: [g("ic-senses", "Senses engaged by today’s calls, and the technology explored", join(
        `<p class="viz-title">Senses a voice or video call reaches</p>` + senses(["Sight", "Hearing"]),
        tiles([
          { t: "Epidermal VR", d: "A thin haptic layer on the skin that simulates touch." },
          { t: "Holo-tile floor", d: "An omnidirectional treadmill floor for walking in VR without moving." },
          { t: "AR calls", d: "Holographic projections of family members in your own room." },
          { t: "VR calls with simulations", d: "Real-time surroundings plus sensory cues to make distance feel smaller." },
        ])))],
      2: [ICL(18470, 20170, "Introducing ImmersiCall")],
      3: [g("ic-pillars", "The four pillars", tiles([
        { k: "01", t: "Human imitation", d: "A lifelike presence of the other person." },
        { k: "02", t: "Environment replication", d: "Their real room, rebuilt from a 360° camera." },
        { k: "03", t: "Sensory simulation", d: "Touch added through haptics." },
        { k: "04", t: "Holo-tile floor", d: "Walk through the space while staying in place." },
      ]))],
      4: [ICL(22900, 24990, "Design system and information architecture")],
      5: [ICL(25150, 26900, "Low-fidelity wireframes")],
      6: [ICS(27200, 28230, "1. Headset home screen: open ImmersiCall"), ICS(28570, 29590, "2. Contacts: pick who to call"), ICS(29940, 30960, "3. Dialing: wait for them to join"), ICS(31300, 32374, "4. Connected inside their room")],
    },
    prototypes: [{ href: "https://cloud.protopie.io/p/d80d9213df2aea649e530c23", label: "View ProtoPie prototype", kind: "web" }],
    videos: [
      { src: CCV("KDCeB8EbL7e"), title: "ImmersiCall walkthrough 1" },
      { src: CCV("2hwPMD64gP-"), title: "ImmersiCall walkthrough 2" },
    ],
  },
  {
    slug: "amazon-minitv",
    rollNo: "(09)",
    title: "Amazon miniTV",
    category: "Interaction Design · Micro-interactions",
    year: "2024",
    cover: { src: "https://mir-s3-cdn-cf.behance.net/projects/original/1cee70209557869.Y3JvcCwxMzU5LDEwNjIsMCwxMw.png", alt: "Amazon miniTV micro-interaction redesign" },
    description: `<p>We evaluated Amazon miniTV’s interface, especially its micro-interactions, and redesigned them with user-centred principles to make the experience friendlier and more engaging.</p><p><strong>Team:</strong> Harshita Chourasia with Tilak Verma. <strong>Tools:</strong> Figma, ProtoPie, Illustrator.</p>`,
    largeTitle: "Redesigning Amazon miniTV’s micro-interactions so every tap gives clear, delightful feedback.",
    heading1: "(Research & framing)",
    body1: `<p><strong>Brief.</strong> Study a digital interface, especially its micro-interactions, and use design principles to make them more user-friendly and creative. The journey ran from app selection and micro-interaction mapping to an as-is task flow, usability testing, a problem statement, ideation, a final task flow and the prototype.</p><p><strong>The app.</strong> Amazon miniTV, launched in May 2021, is a free, ad-supported video platform inside the Amazon app and website, with the latest web series and content across genres.</p><p><strong>Existing design system.</strong> We documented its buttons, Amazon Ember typography, icon set and colour palette of hot pink on deep purples and blacks, as the base for the redesign.</p><p><strong>Micro-interactions</strong> are actions built around one single task. We analysed each one through its trigger, rules, feedback, and loops &amp; modes.</p><p><strong>As-is task flow.</strong> Scenario: Pulkit, a high-school student, wants to watch “Gutar Gu” after a friend recommends it, but can’t watch right now, so he plans to read about it and add it to his watchlist. We mapped every screen from splash to search, results, video page and watchlist.</p><p><strong>Usability testing.</strong> Users kept asking where the back button and watchlist were, how to add a series, why autofill didn’t work, and why they couldn’t read the details.</p><p><strong>Data.</strong> The watchlist task took 53 seconds, 10 taps and 2 errors (difficulty 2/5). Secondary research showed people want family-friendly content, recommendations from watch history, better watchlist management, subtitles and audio tracks, more variety and a better media player.</p>`,
    heading2: "(Design response)",
    body2: `<p><strong>Ideation.</strong> We redesigned the interactions behind the failed tasks, starting with a playful splash animation of the miniTV set and the Amazon smile, and a pop-up that highlights new series on the home screen.</p><p><strong>Watchlist with feedback.</strong> Tapping + adds a title to the watchlist: the icon turns into a tick, changes colour and travels to the watchlist tab in the navigation bar, so users always know where it went.</p><p><strong>Video page.</strong> Swipe down to get back to the video, feedback while scrubbing the timeline, and messages that drop in from the top replace hidden controls.</p><p><strong>Navigation.</strong> A hamburger menu in the header lists every category, and the watchlist page gets its own fun interaction.</p><p><strong>Outcome.</strong> By prioritising user feedback, the redesign makes miniTV’s micro-interactions intuitive and engaging, setting a new standard for engagement on the platform.</p>`,
    heading3: "(Reflection)",
    title1: "What changed",
    text1: "Clear feedback on every key action: adding to the watchlist, going back, scrubbing and browsing categories.",
    title2: "Next test",
    text2: "Re-run the watchlist task on the prototype and compare time, taps and errors with the 53-second baseline.",
    gallery: [],
    figures1: {
      0: [g("mt-journey", "Project journey", timeline(["App selection", "Micro-interactions", "As-is task flow", "Usability testing", "Problem statement", "Ideation", "Final task flow", "Prototype"]))],
      2: [MT(3290, 4280, "Existing design system")],
      3: [g("mt-model", "How we analysed each micro-interaction", tiles([
        { k: "01", t: "Trigger", d: "What starts it: a tap, a swipe or a system event." },
        { k: "02", t: "Rules", d: "What happens once it starts." },
        { k: "03", t: "Feedback", d: "How the user knows it worked." },
        { k: "04", t: "Loops & modes", d: "How it behaves over time or in other states." },
      ], 4))],
      4: [MT(5460, 9720, "As-is task flow: splash to watchlist")],
      5: [g("mt-voices", "What users said during testing", quotes(["Where is the back button!?", "How should I add this to watchlist!?", "Where is Watchlist page!?", "Why is it not filling by itself?", "Why Autofill not working here!", "I can’t read info!", "How to access details of this series!?"]))],
      6: [g("mt-data", "Usability test (watchlist task) and secondary research", join(
        stats([{ n: "53 s", l: "time taken" }, { n: "10", l: "taps" }, { n: "2", l: "errors" }, { n: "2/5", l: "difficulty" }], 4),
        chips(["Family-friendly content", "Watch-history recommendations", "Watchlist management", "Subtitles & audio tracks", "More content variety", "Better media player"], "What users want")))],
    },
    figures2: {
      0: [MT(13440, 15490, "Splash animation and new-series pop-up")],
      1: [MT(15500, 17450, "Add to watchlist: tick, colour change and fly to the nav")],
      2: [MT(17520, 19550, "Video page: swipe down, timeline feedback, top messages")],
      3: [MT(19690, 21772, "Category menu and watchlist")],
    },
    prototypes: [{ href: "https://cloud.protopie.io/p/2d7e1806c3892327ff9b4c4f", label: "View ProtoPie prototype", kind: "web" }],
    videos: [
      { src: CCV("U4PFjLWTzfR"), title: "Amazon miniTV prototype walkthrough 1" },
      { src: CCV("TutKYSCyKxX"), title: "Amazon miniTV prototype walkthrough 2" },
    ],
  },
]

export const getProject = (slug: string) => projects.find((p) => p.slug === slug)

// Home page "Selected work" shows the first four, in this order.
export const featured = projects.slice(0, 4)
