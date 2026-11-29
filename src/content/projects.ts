// Case studies. Copied from the Framer CMS ("Work" collection).
// Gallery GIFs are still served from Framer's CDN until the originals are added to /public/images.

const fr = (file: string) => `https://framerusercontent.com/images/${file}`

export type Img = { src: string; alt: string }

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
  // Prototype buttons shown under the "Design response" heading
  prototypes?: ProtoLink[]
}

const c = (file: string, alt: string): Img => ({ src: `/images/cases/${file}.jpg`, alt })

const PROTO = {
    msil: "https://www.figma.com/proto/iiEpP10ffiSLUxU7umoMfm/MSIL-Ambient-Lighting-UI?node-id=657-65764&p=f&t=YUvfl0LLYgReRXIB-1&scaling=scale-down&content-scaling=fixed&page-id=365%3A17668&starting-point-node-id=637%3A58747",
    vida: "https://www.figma.com/proto/Knuy8HLT5kfggA4NopifoY/VIDA-HMCL-Ideation?node-id=287-3131&p=f&t=EbRw4ZTT9jUqAy1y-1&scaling=scale-down-width&content-scaling=fixed&page-id=5%3A62&starting-point-node-id=292%3A3547&show-proto-sidebar=1",
    visionaari: "https://www.figma.com/proto/ComY9ytn0rHNYDd721D0Hd/Finance-Edtech?page-id=0%3A1&node-id=43-6302&p=f&viewport=-1112%2C-1297%2C0.24&t=XdxJL72Njqd7t937-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=43%3A6302",
    safegatherDashboard: "https://tanupriya07.github.io/Safe_Gather/",
    safegatherSos: "https://www.figma.com/proto/CzbaHrhKzd5UodCEsGIDLo/SafeGather?page-id=0%3A1&node-id=1103-2032&p=f&viewport=1499%2C596%2C0.14&t=VXh3ycAucDDZ3A7v-1&scaling=contain&content-scaling=fixed&starting-point-node-id=1103%3A2032",
}

export const projects: Project[] = [
  {
    slug: "msil-footlight-app",
    rollNo: "(01)",
    title: "MSIL Footlight App",
    category: "Automotive UX/UI · Figma",
    year: "Sep to Oct 2026",
    cover: { src: "/images/msil.jpg", alt: "MSIL Footlight App screens for controlling car footlight colours and effects" },
    description: `<p>MSIL was exploring a connected footlight accessory for cars: a single LED unit with 4 bulbs that supports predefined colours and lighting effects. My task was to design the app experience that gives users control over these options.</p><p><strong>Role:</strong> UX/UI Designer. <strong>Focus:</strong> UX research, IA, interaction design, A/B testing and UI.</p>`,
    largeTitle: "Designing a simple lighting control experience for everyday car users.",
    heading1: "(Context & research)",
    body1: `<p><strong>The user.</strong> Maruti Suzuki is India’s “People’s Car” brand, known for affordability, mileage, low maintenance and reliability. The app had to work for everyday drivers, families, cab owners and other car users, so the controls needed to be easy to understand without learning a new system.</p><p><strong>The challenge.</strong> How might we give users enough control without making the experience complicated? The engineering system already defined the controls, so my job was to turn those technical possibilities into a simple, understandable interface.</p><p><strong>Fixed capabilities.</strong> </p><ul><li>64 presets</li><li>5 brightness levels</li><li>Pulse effect with 5 speed levels</li><li>Custom colour wheel</li><li>6 themes</li></ul><p><strong>Benchmarking.</strong> I studied how people already control lights in Suzuki Connect, Philips Hue and other smart lighting apps, and turned each finding into a decision:</p><ul><li>Many colour options felt overwhelming, so I grouped colours into clear presets.</li><li>Different lighting modes need to be instantly distinct, so I separated the IA into Presets, Custom and Themes.</li><li>Everyday users need recognisable controls, so I used familiar control patterns and simple labels.</li></ul>`,
    heading2: "(Design response)",
    body2: `<p><strong>Information flow.</strong> The experience is organised around three simple ways to customise: Presets (predefined colours with brightness and pulse), Custom Wheel (choose your own colour) and Themes (ready made lighting combinations). The main flow runs from opening the app and turning power on, to selecting a colour, adjusting brightness, adding pulse, setting speed and saving.</p><p><strong>Early explorations.</strong> I explored four layouts for the same controls. Layouts 1 and 2 showed everything on one screen, but controls sat far from the touch zone and caused cognitive overload. Layout 3 used progressive disclosure, yet users missed the pulse effect and found transition types confusing. In Layout 4, users voluntarily explored quick settings, pulse and speed controls.</p><p><strong>Testing the structure.</strong> Two UX directions were compared on core tasks: choose a colour, change brightness, turn on pulse, change pulse speed, create a custom colour and select a theme. Version 02 won because it reduced unnecessary steps and made the main controls easier to find and understand.</p><p><strong>UI directions.</strong> Direction A followed Suzuki Connect’s existing dark theme. Direction B explored a modern, premium look. The final direction balances both, with Presets, Custom and Themes screens designed in default, locked, steady, pulse and blend states.</p><p><strong>Handoff.</strong> Components, states and screen behaviour were defined so the design could move straight into development.</p>`,
    heading3: "(Insights)",
    title1: "What changed my approach",
    text1: "Give users control without making them understand the technology behind it. Designing for everyday users changed how I approach complexity.",
    title2: "Design lesson",
    text2: "Test the structure before investing in visual design, and design the system and its interactive states together, not screen by screen.",
    gallery: [],
    prototypes: [{ href: PROTO.msil, label: "Figma prototype", kind: "figma" }],
    figures1: {
      0: [c("msil-3", "Who the app is for: everyday drivers, families, cab owners and other car users")],
      3: [c("msil-5", "The fixed system capabilities: 64 presets, 5 brightness levels, pulse effect, 5 speed levels, custom colour wheel and 6 themes")],
      5: [c("msil-6", "Benchmarking Suzuki Connect and Philips Hue, and the design decision taken from each finding")],
    },
    figures2: {
      0: [c("msil-7", "Information flow: Presets, Custom Wheel and Themes"), c("msil-8", "User flow from opening the app to saving a lighting setup")],
      1: [c("msil-9", "Early UX exploration, Layout 1: everything on one screen"), c("msil-13", "Layout 4: progressive disclosure that users explored on their own")],
      2: [c("msil-15", "Two UX directions compared on core tasks; Version 02 won")],
      3: [c("msil-17", "UI direction A, inspired by Suzuki Connect’s dark theme"), c("msil-18", "UI direction B, Dark FrostGlow mood"), c("msil-20", "Final Home, Presets screen in locked, steady and pulse states"), c("msil-21", "Final Home, Custom colour wheel states"), c("msil-22", "Final Home, Themes in pulse and blend states")],
      4: [c("msil-23", "Components, states and screen behaviour defined for development")],
    },
  },
  {
    slug: "vida-wireless-charging-kiosk",
    rollNo: "(02)",
    title: "VIDA Wireless Charging",
    category: "Kiosk UX · Figma",
    year: "EICMA, Italy 2026",
    cover: { src: "/images/vida.jpg", alt: "Hero VIDA wireless charging kiosk with a scooter on the charging pad" },
    description: `<p>For Hero VIDA’s wireless charging concept, showcased at EICMA in Milan, the largest international motorcycle trade show, I designed the interactive kiosk experience that explains the charging process and system states.</p><p><strong>Focus:</strong> UX research, benchmarking, interaction design, UI and design handoff.</p>`,
    largeTitle: "Designing a simple charging experience for a new technology.",
    heading1: "(Context & research)",
    body1: `<p><strong>The context.</strong> Wireless charging was a new interaction for the Indian EV market. While the automotive team explored the charging hardware, my responsibility was how riders would understand and control it through the kiosk screen. The technology was new. The interaction shouldn’t feel new.</p><p><strong>What riders ask.</strong> Is my scooter connected? Is it aligned? Is charging active? How long will it take? How much charge will I get? How do I stop charging?</p><p><strong>The challenge.</strong> How might we make wireless charging easy to understand and control, even when the technology is unfamiliar?</p><p><strong>Benchmarking.</strong> I studied IONITY and Electrify America’s station lights and HMI progress visuals, Halo WiPowerOne and WiTricity showcases, Porsche’s glowing rim charging at IAA 2025 and Tesla Cybercab’s digital twin charging animation. Four patterns stood out:</p><ul><li>Charging status needs to be visible immediately.</li><li>Alignment is important for wireless charging.</li><li>Riders need clear progress information.</li><li>The system needs clear start, active, pause and completion states.</li></ul>`,
    heading2: "(Design response)",
    body2: `<p><strong>Information to show.</strong> Vehicle connection, alignment status, battery percentage, estimated time, range estimate, charging power, charging status and start, pause or stop controls.</p><p><strong>Designed around the journey.</strong> Instead of isolated screens, the UI follows the real charging journey: arrive, detect, align, confirm, start charging, charging, pause or stop, complete. Every state, from inactive and alignment to ready, charging, paused and complete, says what is happening and what the rider can do next.</p><p><strong>Visual language.</strong> Starting from VIDA’s design language and its #FF5C30 brand orange, I explored bento grids with key information in cards, Z pattern reading and interaction zones, and layouts inspired by VIDA’s iconic headlight. I moved from a funky direction to a minimal one so charging information stays the focus.</p><p><strong>Final states.</strong> Stand by, alignment off error, ready to charge, charging, foreign object detection error and charging completed, all prototyped and handed off with defined components and screen behaviour.</p>`,
    heading3: "(Outcome)",
    title1: "EICMA Milan",
    text1: "Showcased on the global stage at EICMA, Milan, 3 to 8 Nov 2026. Designed as a realistic, implementable scenario and now moving into implementation.",
    title2: "Design lesson",
    text2: "Designing for scale was the guiding principle. New technology does not need a complicated interface. The job of UX is to make technology feel understandable.",
    gallery: [],
    prototypes: [{ href: PROTO.vida, label: "Figma prototype", kind: "figma" }],
    figures1: {
      0: [c("vida-4", "From the hardware team’s scooter to UX decisions and the final kiosk output")],
      1: [c("vida-5", "The questions riders ask while charging")],
      4: [c("vida-7", "Benchmarking IONITY and Electrify America"), c("vida-8", "Benchmarking WiTricity, WiPowerOne and Porsche"), c("vida-10", "Four patterns that stood out from the benchmark")],
    },
    figures2: {
      0: [c("vida-11", "The information the kiosk should communicate")],
      1: [c("vida-12", "The real charging journey, from arrive to complete"), c("vida-13", "Low fidelity states: inactive, alignment, ready, charging, paused, complete")],
      2: [c("vida-14", "Starting from VIDA’s design language"), c("vida-15", "Bento layouts with Z pattern reading and interaction zones"), c("vida-16", "Layouts inspired by VIDA’s iconic headlight"), c("vida-17", "Funky versus minimal direction; minimal chosen")],
      3: [c("vida-18", "Final kiosk states: stand by, alignment error, ready, charging, FOD error and complete"), c("vida-19", "Components, states and screen behaviour for development"), c("vida-21", "The kiosk at EICMA, Milan")],
    },
  },
  {
    slug: "visionaari",
    rollNo: "(03)",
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
      4: [c("viso-5", "Market analysis of existing finance learning apps"), c("viso-7", "Gaps found in how women learn about money")],
    },
    figures2: {
      0: [c("viso-9", "The solution: a story driven learning journey")],
      1: [c("viso-10", "Information architecture"), c("viso-11", "Gaming mechanics: story quests, levels and rewards")],
      2: [c("viso-12", "Daily challenges, progressive learning and risk and loss simulation")],
      4: [c("viso-13", "Visual system: logo, Baloo type, colours, components and characters"), c("viso-14", "High fidelity screens"), c("viso-15", "Working prototype"), c("viso-17", "2nd place at APPNOVA, Cognizance IIT Roorkee 2026")],
    },
  },
  {
    slug: "ocean-flip-flap-book",
    rollNo: "(04)",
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
    rollNo: "(05)",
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
      1: [c("safegather-2", "Challenge, gap, users and opportunity")],
    },
    figures2: {
      0: [c("safegather-3", "The SafeGather AI ecosystem: drones, CCTV, IoT and the SOS app feeding Azure")],
      2: [c("safegather-4", "Dashboard prototype, SOS app prototype and both user flows")],
      3: [c("safegather-5", "System architecture on Azure")],
    },
  },
  {
    slug: "a-nova",
    rollNo: "(06)",
    title: "A-NOVA",
    category: "Healthcare Product Design",
    year: "2025",
    cover: { src: "/images/anova.jpg", alt: "A-NOVA platelet transport backpack concept" },
    description: `<p>A healthcare product–service concept exploring more consistent, traceable platelet-bag handling between blood bank and hospital.</p>`,
    largeTitle: "A portable product–service concept for clearer, more traceable platelet handling during transit.",
    heading1: "(Research & framing)",
    body1: `<p>Objective — Support more consistent platelet-bag handling between blood bank and hospital.</p><p>Research — Participant observation, exploratory user research, service mapping, and handling studies are shown; survey charts do not document a sample or method. Stakeholders include collectors, blood-bank and hospital staff, patients, and families.</p><p>Insight — The transit gap combines handling ambiguity, manual agitation, temperature exposure, and fragmented coordination.</p><p>Problem — How might the journey become clearer and more traceable?</p>`,
    heading2: "(Design response)",
    body2: `<p>Process — Ideation moved from belts and wobble mechanisms to a portable carrier and a rental-return service journey.</p><p>Challenge — Coordinate agitation, temperature intent, traceability, and return logistics without assuming unvalidated clinical performance.</p><p>Solution — A backpack-style concept combines oscillation intent, temperature-management intent, GPS, a display, detachable straps, an internal tray, and return logistics.</p><p>Unique value — It treats transport as a connected product–service system rather than a standalone device.</p>`,
    heading3: "(Reflection)",
    title1: "Trade-off / next test",
    text1: "Appearance model only; clinical, engineering, sanitation, and performance validation remain.",
    title2: "Design lesson",
    text2: "In healthcare design, validation must precede claims of safety or efficacy.",
    gallery: [
      { src: fr("VDVPE7LQJwlVDTW7nQFmEnrcu4g.gif"), alt: "A-NOVA portable platelet-transport context" },
      { src: fr("snqI1Go0XY1IkzVuFJfuIPXhRxM.gif"), alt: "A-NOVA protected carrier-system exploration" },
      { src: fr("Z35eT1CZKpSAwikeJ8F1HTZDxuo.gif"), alt: "A-NOVA compact transport-carrier response" },
      { src: fr("Ou0soILNixys23XjKtp5NQv6c.gif"), alt: "A-NOVA case study progression" },
    ],
  },
  {
    slug: "immersicall",
    rollNo: "(07)",
    title: "ImmersiCall",
    category: "Spatial UX / VR",
    year: "2025",
    cover: { src: "/images/immersicall.jpg", alt: "ImmersiCall shared spatial communication concept" },
    description: `<p>A speculative spatial-UX concept exploring how shared virtual environments could make long-distance family calls feel more embodied.</p>`,
    largeTitle: "A spatial calling concept that treats emotional connection as shared presence, not only a video feed.",
    heading1: "(Research & framing)",
    body1: `<p>Objective — Explore how people living away from family might feel more present with loved ones and familiar places.</p><p>Research — Secondary framing around homesickness, scenario development, and technology exploration; no primary study or usability test is documented. “Bobby” is a design scenario, not a validated persona.</p><p>Insight — Connection may depend on remembered environments and embodied cues as much as seeing a face.</p><p>Problem — How might a call convey shared presence rather than a flat video feed?</p>`,
    heading2: "(Design response)",
    body2: `<p>Process — Storyboarding and speculative system mapping connected a 360° camera, VR headset, phone, locomotion, and optional haptic ideas to a calling interface.</p><p>Challenge — Build emotional presence without letting hardware novelty obscure privacy, comfort, or accessibility constraints.</p><p>Solution — Contact selection, incoming-call flows, environmental reconstruction, shared spatial context, and multisensory cues.</p><p>Unique value — Communication UI becomes an embodied, place-based experience instead of a floating video screen.</p>`,
    heading3: "(Reflection)",
    title1: "Trade-off / next test",
    text1: "Speculative concept; desirability, feasibility, privacy, comfort, and accessibility remain untested.",
    title2: "Design lesson",
    text2: "Separate emotional desirability from technical feasibility before adding hardware.",
    gallery: [
      { src: fr("7xIU6SC1c0ttdW5twOzt6IOrfE.gif"), alt: "ImmersiCall distance and flat calling context" },
      { src: fr("rEP07r0tTQeoYedqmK7RwnPoos.gif"), alt: "ImmersiCall spatial-presence mapping" },
      { src: fr("i1tctGiW59jTbF7X8ptlePhH7Ak.gif"), alt: "ImmersiCall shared volumetric communication environment" },
      { src: fr("DZDLv5NLGMSrnRBIxA2vLUMNfcM.gif"), alt: "ImmersiCall case study progression" },
    ],
  },
]

export const getProject = (slug: string) => projects.find((p) => p.slug === slug)

// Home page "Selected work" shows the first four, in this order.
export const featured = projects.slice(0, 4)
