/*
 * PAGE BLOCKS
 * Give a project a `blocks` array to build its page from these pieces, in any order.
 * Projects without `blocks` keep using the classic layout (video → text → skills → gallery).
 *
 * width: "text" (narrow reading column) | "wide" (default for media) | "full" (edge to edge)
 * In text bodies, a blank line ("\n\n") starts a new paragraph.
 *
 * Showing many images:
 *   "flow"   – one screen at a time with numbered steps + captions (product walkthroughs)
 *   "mosaic" – loose grid, click to enlarge (artwork). Masonry by default;
 *              order: "rows" keeps left-to-right sequence (book pages, screens)
 */
export type BlockWidth = "text" | "wide" | "full"

export type Block =
  | { type: "overview"; items: { label: string; value: string }[] }
  | { type: "text"; heading?: string; body: string; width?: BlockWidth }
  | {
      type: "image"
      src: string
      alt: string
      caption?: string
      width?: BlockWidth
      /** Max height on screen: "small" (45%), "medium" (65%), "large" (80%, default). */
      size?: "small" | "medium" | "large"
      /** Optional exact display width in pixels (e.g. 260 for a phone-sized GIF). */
      displayWidth?: number
    }
  | { type: "imageRow"; images: { src: string; alt: string; caption?: string }[]; caption?: string; width?: BlockWidth }
  | { type: "gallery"; images: string[]; heading?: string; width?: BlockWidth }
  | {
      type: "mosaic"
      images: { src: string; alt: string; caption?: string }[]
      columns?: 1 | 2 | 3
      /** "columns" (default): masonry. "rows": reads left to right, keeps sequence order. */
      order?: "columns" | "rows"
      /** Optional fixed cell shape, e.g. "2/1". Images are fitted inside. */
      aspect?: string
      heading?: string
      width?: BlockWidth
    }
  | {
      type: "flow"
      steps: { src: string; alt: string; title: string; caption?: string }[]
      heading?: string
      width?: BlockWidth
      /** true for phone screenshots: shown at phone size on a soft panel */
      phone?: boolean
    }
  | {
      /** Short screen recording (.mp4 in /public/videos) that plays silently on a loop, like a GIF. */
      type: "loopVideo"
      src: string
      alt: string
      caption?: string
      heading?: string
      /** true for phone recordings: phone size, rounded corners, soft panel */
      phone?: boolean
      width?: BlockWidth
    }
  | { type: "video"; url: string; heading?: string; caption?: string; width?: BlockWidth }
  | { type: "videoRow"; videos: { url: string; caption?: string }[]; heading?: string; width?: BlockWidth }
  | { type: "embed"; html?: string; url?: string; aspect?: string; heading?: string; caption?: string; width?: BlockWidth }
  | { type: "stats"; items: { value: string; label: string }[] }
  | { type: "quote"; text: string; attribution?: string }
  | { type: "skills"; heading?: string; items?: string[] }
  | { type: "links"; links: { label: string; href: string }[] }

export interface Project {
  id: string
  title: string
  category: string
  description: string
  longDescription?: string
  image: string
  galleryImages?: string[]
  videoUrl?: string
  videoUrls?: string[]
  liveUrl?: string
  embedCode?: string
  skills: string[]
  year: string
  status: "completed" | "in-progress"
  /** Optional: build this page from blocks instead of the classic layout. */
  blocks?: Block[]
}

export const projectsData: Project[] = [
  // Web & UI/UX Projects
  {
    id: "orchestrator",
    title: "Orchestrator",
    category: "Web & UI/UX",
    description: "Boosha AI's AI-powered investment platform matching client needs with market trends.",
    image: "/images/Orchestrator/Orchestrator.png",
    skills: ["Product Design", "UI Design", "UX Design", "Fintech", "Figma", "Design Systems"],
    year: "2026",
    status: "completed",
    blocks: [
      {
        type: "text",
        heading: "The product",
        body: "Orchestrator is Boosha AI's AI-powered platform that matches client investment needs with market trends. I designed and shipped its UI, taking the product from early Figma concepts to a polished, production interface.",
      },
      {
        type: "overview",
        items: [
          { label: "Role", value: "Frontend Developer & UI Designer" },
          { label: "Company", value: "Boosha AI" },
          { label: "Worked with", value: "Founders" },
          { label: "Year", value: "2026" },
        ],
      },
      { type: "image", src: "/images/Orchestrator/Dashboard.png", alt: "Orchestrator homepage" },
      {
        type: "text",
        heading: "What I did",
        body: "I refined interaction and visual detail across the core user flows, translating fintech requirements into clearer, more intuitive experiences for financial advisors and their clients.\n\nAs the team's sole designer-developer, I worked directly with the founders to shape product and design decisions end to end, and owned UI quality and polish.",
      },
      {
        type: "flow",
        heading: "The onboarding flow",
        steps: [
          {
            src: "/images/Orchestrator/Dashboard.png",
            alt: "Main Dashboard",
            title: "Dashboard",
            caption: "Initial dashboard showing total orchestrations, recent activity, and quick access to key features.",
          },
          {
            src: "/images/Orchestrator/Orchestrations.png",
            alt: "List of orchestrations with status filters",
            title: "All orchestrations",
            caption: "Advisors see every orchestration at a glance and can filter by status: profiling, in progress or completed.",
          },
          {
            src: "/images/Orchestrator/Vault.png",
            alt: "Creating the local encrypted vault",
            title: "Create the vault",
            caption: "On first use, the advisor creates an encrypted vault that lives only on their computer and maps client codes to real names, so no personal data leaves the browser.",
          },
          {
            src: "/images/Orchestrator/Sblocca.png",
            alt: "Unlocking the vault with a passphrase",
            title: "Unlock the vault",
            caption: "Returning advisors unlock the vault with their passphrase.",
          },
          {
            src: "/images/Orchestrator/Importo.png",
            alt: "Onboarding step asking for the investment amount, with a live summary panel",
            title: "Investment amount",
            caption: "Onboarding asks one question at a time, while a live summary on the right fills in as the advisor answers.",
          },
          {
            src: "/images/Orchestrator/VAR.png",
            alt: "Onboarding step asking for the maximum acceptable VaR",
            title: "Risk tolerance",
            caption: "The maximum annual percentage loss the client is willing to accept.",
          },
          {
            src: "/images/Orchestrator/MIFID.png",
            alt: "Uploading the MiFID questionnaire PDF",
            title: "MiFID questionnaire",
            caption: "The MiFID PDF is read and anonymised on the advisor's device; only anonymised text reaches the server.",
          },
          {
            src: "/images/Orchestrator/Registrazione.png",
            alt: "Recording the client's answers by voice",
            title: "Voice answers",
            caption: "The advisor can record the client's answers by voice, or type them instead.",
          },
          {
            src: "/images/Orchestrator/Pipeline.png",
            alt: "Five-level analysis pipeline ready to launch",
            title: "Launch the pipeline",
            caption: "The finished profile runs through a five-level pipeline of specialist reviews, from macroeconomic analysis to fund selection and the final report.",
          },
        ],
      },
      { type: "skills" },
    ],
  },
  {
    id: "portfolio-website",
    title: "This Website",
    category: "Web & UI/UX",
    description: "A personal portfolio website to showcase my projects and skills",
    image: "/images/Portfolio/Portfolio.png",
    skills: ["Next.js", "Tailwind CSS", "Figma"],
    year: "2026",
    status: "completed",
    blocks: [
      {
        type: "embed",
        html: "<iframe style=\"border: 1px solid rgba(0, 0, 0, 0.1);\" width=\"800\" height=\"450\" src=\"https://embed.figma.com/proto/LrfFx4QCmba5Qvg1kykyI8/GG-Portfolio?page-id=0%3A1&node-id=1-105&p=f&viewport=104%2C391%2C0.12&scaling=scale-down&content-scaling=fixed&starting-point-node-id=1%3A105&embed-host=share\" allowfullscreen></iframe>",
        caption: "Figma prototype of the site's design",
      },
      {
        type: "text",
        body: "This website is a personal project to showcase my work and skills in web development and design. I designed and developed the site using Next.js and Tailwind CSS, focusing on creating a clean, modern, and responsive user experience. The project involved selecting a cohesive color scheme, designing custom components, and ensuring accessibility across all devices. I also implemented dynamic routing and server-side rendering to enhance performance and SEO. The end result is a professional portfolio that effectively highlights my projects and capabilities.",
      },
      { type: "skills" },
    ],
  },
  {
    id: "goodpath-refresh",
    title: "Goodpath Website Refresh",
    category: "Web & UI/UX",
    description: "A website redesign project for Goodpath",
    image: "/images/goodpath/Goodpath.png",
    liveUrl: "https://goodpath.com",
    skills: ["React Native", "CSS Tailwind", "Figma"],
    year: "2025",
    status: "completed",
    blocks: [
      {
        type: "overview",
        items: [
          { label: "Company", value: "Goodpath" },
          { label: "Worked with", value: "Marketing, Design & Development" },
          { label: "Year", value: "2025" },
        ],
      },
      {
        type: "text",
        body: "As an extension of my work with Goodpath, I worked with the Marketing, Design and Development teams to refresh the Goodpath website. The project began with brainstorming sessions to outline a clear, refreshed brand identity and user experience goals. From there, I collaborated closely with designers to create wireframes and high-fidelity mockups that aligned with the new vision. After multiple iterations and feedback rounds, the Development team and I implemented the designs using React and Tailwind CSS, ensuring responsiveness and accessibility across devices. The end result was a modern, user-friendly website that effectively communicated Goodpath's mission and services.",
      },
      {
        type: "mosaic",
        columns: 1,
        images: [
          { src: "/images/goodpath/Refresh-1.png", alt: "Goodpath website refresh 1" },
          { src: "/images/goodpath/Refresh-2.png", alt: "Goodpath website refresh 2" },
          { src: "/images/goodpath/Refresh-3.png", alt: "Goodpath website refresh 3" },
        ],
      },
      { type: "links", links: [{ label: "Visit goodpath.com", href: "https://goodpath.com" }] },
      { type: "skills" },
    ],
  },
  {
    id: "fridge-magnets",
    title: "I'm Sorry for the Fridge Magnets",
    category: "Web & UI/UX",
    description: "A web art project exploring the word 'sorry'",
    image: "/images/FridgeMagnets.png",
    liveUrl: "https://ggiann02.github.io/ImSorryForTheFridgeMagnets/",
    skills: ["HTML", "CSS", "P5.js", "JavaScript"],
    year: "2025",
    status: "completed",
    blocks: [
      {
        type: "embed",
        url: "https://ggiann02.github.io/ImSorryForTheFridgeMagnets/",
        aspect: "aspect-video xl:aspect-[16/10]",
      },
      {
        type: "links",
        links: [{ label: "Open in a new tab", href: "https://ggiann02.github.io/ImSorryForTheFridgeMagnets/" }],
      },
      { type: "skills" },
    ],
  },
  {
    id: "shelf-of-time",
    title: "A Shelf of Time",
    category: "Web & UI/UX",
    description: "A web design project focused on reading and time",
    image: "/images/shelfOfBooks.png",
    liveUrl: "https://ggiann02.github.io/aShelfOfTime/",
    skills: ["Web", "Design", "HTML"],
    year: "2025",
    status: "completed",
    blocks: [
      {
        type: "embed",
        url: "https://ggiann02.github.io/aShelfOfTime/",
        aspect: "aspect-video xl:aspect-[16/10]",
      },
      {
        type: "links",
        links: [{ label: "Open in a new tab", href: "https://ggiann02.github.io/aShelfOfTime/" }],
      },
      { type: "skills" },
    ],
  },
  {
    id: "eat-the-metaballs",
    title: "Eat the Metaballs",
    category: "Web & UI/UX",
    description: "An interactive GLSL shader-based game with mesmerizing graphics.",
    image: "/images/metaball-cover.png",
    liveUrl: "https://ggiann02.github.io/EatTheMetaball/",
    skills: ["GLSL", "WebGL", "JavaScript", "HTML5", "CSS3", "Shader Programming"],
    year: "2024",
    status: "completed",
    blocks: [
      {
        type: "embed",
        url: "https://ggiann02.github.io/EatTheMetaball/",
        aspect: "aspect-video xl:aspect-[16/10]",
      },
      {
        type: "links",
        links: [{ label: "Play in a new tab", href: "https://ggiann02.github.io/EatTheMetaball/" }],
      },
      {
        type: "text",
        body: "Eat the Metaballs is an innovative web-based game that combines interactive gameplay with stunning visual effects powered by GLSL shaders. Players navigate through a dynamic environment of colorful metaballs that blend and morph in real-time, creating a mesmerizing visual experience. The game features multiple color themes, adjustable spawn intervals, and score tracking, all rendered using WebGL for optimal performance.",
      },
      {
        type: "text",
        heading: "Key features",
        body: "Metaball Rendering: Implemented metaballs using implicit surfaces and signed distance functions (SDFs). The smooth blending of metaballs was achieved through GLSL shaders, giving the game its organic, fluid visuals.\n\nWebGL Pipeline: Leveraged WebGL to handle vertex and fragment shaders, ensuring efficient real-time rendering in a web browser.\n\nInteractive Gameplay: Designed user interactions where players control a point that \"eats\" smaller metaballs while avoiding larger ones, blending graphics with an engaging game mechanic.\n\nPerformance Optimization: Carefully optimized shader programs to compute metaball visuals dynamically, balancing visual quality and performance.",
      },
      {
        type: "text",
        body: "More than just a project, \"Eat The Metaball\" kickstarted my passion for shaders. It was here that I discovered how powerful code can be—not just for solving problems, but for creating something artistic, interactive, and fun. This project showed me the creative potential behind graphics programming, blending mathematical precision with visual design.\n\n\"Eat The Metaball\" is a milestone that reflects both my technical growth and my excitement for combining code, creativity, and playability.",
      },
      { type: "skills" },
    ],
  },
  {
    id: "ui-ux-case-study",
    title: "UI/UX Case Study",
    category: "Web & UI/UX",
    description: "Comprehensive user experience design and interface optimization project.",
    image: "/images/ux/remodel5.png",
    skills: ["User Research", "Wireframing", "Prototyping", "Figma", "User Testing", "Information Architecture"],
    year: "2024",
    status: "completed",
    blocks: [
      {
        type: "text",
        body: "This comprehensive UI/UX case study explores the complete design process from user research to final implementation. The project involved conducting user interviews, creating personas, wireframing, prototyping, and usability testing. The study demonstrates a systematic approach to solving complex user experience challenges through data-driven design decisions and iterative improvements.",
      },
      {
        type: "mosaic",
        columns: 2,
        order: "rows",
        images: [
          { src: "/images/ux/remodel1.png", alt: "UI/UX case study screen 1" },
          { src: "/images/ux/remodel2.png", alt: "UI/UX case study screen 2" },
          { src: "/images/ux/remodel3.png", alt: "UI/UX case study screen 3" },
          { src: "/images/ux/remodel4.png", alt: "UI/UX case study screen 4" },
          { src: "/images/ux/remodel5.png", alt: "UI/UX case study screen 5" },
        ],
      },
      { type: "skills" },
    ],
  },
  {
    id: "bfriend",
    title: "BFriend",
    category: "Web & UI/UX",
    description: "An app prototype that borrows from dating apps to help people find local events, and the people going to them.",
    image: "/images/BFriend/BFriend.png",
    skills: ["Figma", "Paper Prototyping", "Prototyping", "UI Design", "UX Design", "Mobile Design"],
    year: "2026",
    status: "completed",
    blocks: [
      { type: "image", src: "/images/BFriend/BFriend.png", alt: "BFriend app screens shown on several phones" },
      {
        type: "overview",
        items: [
          { label: "Type", value: "Mobile app prototype" },
          { label: "Course", value: "Human-Computer Interaction (undergrad)" },
          { label: "Tools", value: "Figma, paper prototyping" },
          { label: "Year", value: "2026" },
        ],
      },
      {
        type: "text",
        heading: "The idea",
        body: "BFriend takes inspiration from dating apps, but instead of people you're shown events. Based on your location and preferences, you can accept, save or reject each event, and when you accept one you're automatically placed in a group chat with the other people attending. It's a similar concept to Eventbrite and Meetup.",
      },
      {
        type: "text",
        heading: "Low-fidelity prototype",
        body: "I started on paper, sketching the screens and flows before moving into Figma.",
      },
      {
        type: "image",
        src: "/images/BFriend/PaperPrototype.png",
        alt: "Paper prototype: screens sketched on sticky notes laid out on a table",
        caption: "Paper prototype of the main screens.",
      },
      {
        type: "loopVideo",
        src: "/videos/BFriend-lofi.mp4",
        alt: "Screen recording of the low-fidelity prototype: login, event cards, group chat, calendar and profile",
        caption: "Clicking through the low-fidelity Figma prototype.",
        phone: true,
      },
      {
        type: "flow",
        heading: "High-fidelity design",
        phone: true,
        steps: [
          {
            src: "/images/BFriend/Welcome.png",
            alt: "BFriend welcome screen with the BFriend logo",
            title: "Welcome",
          },
          {
            src: "/images/BFriend/Login (Hidden Password).png",
            alt: "Login screen with username and password fields",
            title: "Log in",
          },
          {
            src: "/images/BFriend/Home Screen.png",
            alt: "Event card for an ice skating open hour at Frog Pond, with location, date and price",
            title: "Discover events",
            caption: "Events near you appear one at a time as cards, with the location, date, price and details.",
          },
          {
            src: "/images/BFriend/Event Accept.png",
            alt: "Event card tilting away with a check mark",
            title: "Accept",
            caption: "Accepting an event automatically adds you to a group chat with the other people attending.",
          },
          {
            src: "/images/BFriend/Event Reject.png",
            alt: "Event card tilting away with a cross",
            title: "Reject",
            caption: "Not interested? Reject the event and the next one appears.",
          },
          {
            src: "/images/BFriend/Event List.png",
            alt: "List of events with Current, Past and Saved tabs",
            title: "Your events",
            caption: "Accepted and saved events are collected in Current, Past and Saved tabs.",
          },
          {
            src: "/images/BFriend/Group Chat w Keyboard.png",
            alt: "Group chat for the ice skating event",
            title: "Group chat",
            caption: "Every accepted event has its own group chat with the other attendees.",
          },
          {
            src: "/images/BFriend/Calendar.png",
            alt: "Calendar showing an upcoming dodgeball tournament",
            title: "Calendar",
            caption: "A calendar view of the events you've signed up for.",
          },
        ],
      },
      {
        type: "embed",
        url: "https://embed.figma.com/proto/zKTOjnjllSEUN7Whx1nmOV/BFriend?node-id=249-2853&viewport=356%2C191%2C0.07&scaling=scale-down&content-scaling=fixed&starting-point-node-id=241%3A1254&page-id=241%3A1161&show-proto-sidebar=1&embed-host=share",
        aspect: "aspect-video",
        caption: "High-fidelity Figma prototype. Click through it here.",
      },
      { type: "skills" },
    ],
  },
  {
    id: "birba-and-the-fly",
    title: "Birba and the Fly",
    category: "Web & UI/UX",
    description: "A charming children's book about a character named Birba and her encounter with a fly.",
    image: "/images/birba/BATF_cover.png",
    skills: ["Children's Book Design", "Storytelling", "Illustration", "Layout Design", "Typography"],
    year: "2024",
    status: "completed",
    blocks: [
      {
        type: "text",
        body: "Birba and the Fly is a delightful children's book that tells the story of Birba's encounter with a buzzing fly. The narrative follows Birba's attempts to catch the clever fly, her eventual frustration, and the surprising conclusion when the fly finally lands on her nose while she sleeps. The book combines simple storytelling with engaging illustrations to create an entertaining tale for young readers.",
      },
      { type: "links", links: [{ label: "Read the full book (PDF)", href: "/BirbaAndTheFly.pdf" }] },
      {
        type: "mosaic",
        columns: 2,
        order: "rows",
        aspect: "2/1",
        images: [
          { src: "/images/birba/BirbaAndTheFly.png", alt: "Birba and the Fly, page 1" },
          { src: "/images/birba/BirbaAndTheFly2.png", alt: "Birba and the Fly, page 2" },
          { src: "/images/birba/BirbaAndTheFly3.png", alt: "Birba and the Fly, page 3" },
          { src: "/images/birba/BirbaAndTheFly4.png", alt: "Birba and the Fly, page 4" },
          { src: "/images/birba/BirbaAndTheFly5.png", alt: "Birba and the Fly, page 5" },
          { src: "/images/birba/BirbaAndTheFly6.png", alt: "Birba and the Fly, page 6" },
          { src: "/images/birba/BirbaAndTheFly7.png", alt: "Birba and the Fly, page 7" },
          { src: "/images/birba/BirbaAndTheFly8.png", alt: "Birba and the Fly, page 8" },
          { src: "/images/birba/BirbaAndTheFly9.png", alt: "Birba and the Fly, page 9" },
          { src: "/images/birba/BirbaAndTheFly10.png", alt: "Birba and the Fly, page 10" },
          { src: "/images/birba/BirbaAndTheFly11.png", alt: "Birba and the Fly, page 11" },
          { src: "/images/birba/BirbaAndTheFly12.png", alt: "Birba and the Fly, page 12" },
          { src: "/images/birba/BirbaAndTheFly13.png", alt: "Birba and the Fly, page 13" },
          { src: "/images/birba/BirbaAndTheFly14.png", alt: "Birba and the Fly, page 14" },
          { src: "/images/birba/BirbaAndTheFly15.png", alt: "Birba and the Fly, page 15" },
          { src: "/images/birba/BirbaAndTheFly16.png", alt: "Birba and the Fly, page 16" },
          { src: "/images/birba/BirbaAndTheFly17.png", alt: "Birba and the Fly, page 17" },
          { src: "/images/birba/BirbaAndTheFly18.png", alt: "Birba and the Fly, page 18" },
        ],
      },
      { type: "skills" },
    ],
  },

  // 3D Projects
  {
    id: "ulam00",
    title: "ulam00",
    category: "3D",
    description: "Senior thesis for my BFA in Interdisciplinary Arts, exploring the intersection of art, textiles, and computational design.",
    image: "/images/ulam00/GeneralView.JPG",
    skills: ["Artist Book", "Python", "Tunisian Crochet", "Risography"],
    year: "2026",
    status: "completed",
    blocks: [
      {
        type: "overview",
        items: [
          { label: "Project", value: "BFA senior thesis, Interdisciplinary Arts" },
          { label: "School", value: "SMFA at Tufts" },
          { label: "Exhibited in", value: "Until We Run Out of Space, 2026 Senior Thesis Show" },
          { label: "Year", value: "2026" },
        ],
      },
      {
        type: "quote",
        text: "I am drawn less to answers than to the act of searching itself.",
      },
      {
        type: "text",
        heading: "My practice",
        body: "My practice sits between art and computation, but it is driven by ideas rather than medium. I start with a concept and then explore different forms until I find the one that can carry it. This approach has led me to work across web-based projects, 3D modeling, game design, animation, print, and textiles, among other things. With a background in computer science, I am drawn to simple rule-based systems, not to solve them, but to follow them closely and see what emerges. I am fascinated by patterns that feel meaningful yet remain ultimately unknowable: a space where structure and uncertainty coexist.",
      },
      {
        type: "text",
        heading: "Planning the space",
        body: "Before making the work, I modelled the gallery in 3D to figure out how the pieces would sit in a physical space. These early mockups show several hanging panels above the book; the final installation became a single tapestry.",
      },
      {
        type: "mosaic",
        columns: 2,
        order: "rows",
        images: [
          { src: "/images/ulam00/ThesisMockupRender_1.png", alt: "3D mockup render of the installation, front view" },
          { src: "/images/ulam00/ThesisMockupRender_2.png", alt: "3D mockup render of the installation, angled view" },
          { src: "/images/ulam00/ThesisMockupRender_4.png", alt: "3D mockup render of the installation, view across the room" },
          { src: "/images/ulam00/ThesisMockupRender_5.png", alt: "3D mockup render of the installation, side view across the room" },
        ],
      },
      {
        type: "image",
        src: "/images/ulam00/GeneralView.JPG",
        alt: "Installation view: the crocheted tapestry hanging above the accordion book",
        caption: "Ulam_90 hanging above Ulam_00 in the gallery.",
      },
      {
        type: "text",
        heading: "Ulam_00",
        body: "This body of work grew from that fascination. Ulam_00, a double accordion book, presents a series of spirals where numbers begin at the center and expand outward, revealing the diagonal alignments of prime numbers described by the Ulam spiral. The book is risograph printed and bound with red thread, with primes in red on the exterior and composites in blue on the interior, splitting the system into two complementary structures.",
      },
      {
        type: "mosaic",
        images: [
          { src: "/images/ulam00/CloseFront.JPG", alt: "Close-up of the accordion book's red printed spiral pages", caption: "Exterior: primes in red." },
          { src: "/images/ulam00/InnerView.JPG", alt: "Looking down the accordion book, blue printed panels inside", caption: "Interior: composites in blue." },
          { src: "/images/ulam00/CloseBack.JPG", alt: "Close-up of the book's blue panels and red printed numbers" },
          { src: "/images/ulam00/Book.JPG", alt: "Linen book cover with an embossed square pattern" },
        ],
      },
      {
        type: "text",
        heading: "Ulam_90",
        body: "Above it, the Tunisian crocheted tapestry Ulam_90 maps prime numbers up to 13,500 in rows of 90. Crocheting is my way of running a machine-like process by hand: repetitive, time-based, and meditative. The front presents a clean, algorithmic surface, while the back exposes knots, threads, and connections, revealing the labor and structure beneath.",
      },
      {
        type: "mosaic",
        order: "rows",
        images: [
          { src: "/images/ulam00/GeneralVertical.JPG", alt: "Front of the crocheted tapestry", caption: "Front: a clean, algorithmic surface." },
          { src: "/images/ulam00/GeneralVerticalBack.JPG", alt: "Back of the crocheted tapestry, dense with red thread", caption: "Back: knots, threads and connections." },
        ],
      },
      {
        type: "text",
        body: "Across both works, patterns appear without resolving. I am drawn less to answers than to the act of searching itself: to repetition, accumulation, and the strange beauty of a system that is both legible and mysterious.",
      },
      {
        type: "text",
        heading: "Exhibition",
        body: "ulam00 was shown in Until We Run Out of Space, the 2026 senior thesis exhibition at SMFA at Tufts, and is featured in the show's catalogue.",
      },
      {
        type: "image",
        src: "/images/ulam00/WithMe.jpeg",
        alt: "Giorgia standing with ulam00 at the senior thesis exhibition",
        caption: "With the work at Until We Run Out of Space.",
        size: "medium",
      },
      {
        type: "links",
        links: [
          {
            label: "View the exhibition catalogue",
            href: "https://issuu.com/smfaattufts/docs/until_we_run_out_of_space_2026_senior_thesis_show",
          },
        ],
      },
      { type: "skills" },
    ],
  },

  {
    id: "radio-towers",
    title: "Radio Towers",
    category: "3D",
    description: "A Unity2D game about a child stranded after a hurricane.",
    image: "/images/radioTowers/radio1.png",
    liveUrl: "https://radiotowers23.itch.io/radio-towers",
    skills: ["3D Modeling", "Environment Design", "Character Design", "Texture Mapping", "Game Development"],
    year: "2026",
    status: "completed",
    blocks: [
      {
        type: "embed",
        html: "<iframe frameborder=\"0\" src=\"https://itch.io/embed/3995907?linkback=true&amp;border_width=0&amp;bg_color=223c49&amp;fg_color=ffffff&amp;link_color=b86f50&amp;border_color=223c49\" width=\"550\" height=\"165\"><a href=\"https://radiotowers23.itch.io/radio-towers\">Radio Towers by RadioTowers23</a></iframe>",
      },
      {
        type: "text",
        body: "Radio Towers is 2D game developed in Unity that centers on interacting with radio towers within a dynamic environment. Built using C# and Unity’s 2D toolset, the project focuses on system-driven gameplay where player actions influence how the space behaves. Through experimentation and movement, players engage with the game’s mechanics directly, making it a study in interactive systems, spatial design, and iterative game development.",
      },
      {
        type: "mosaic",
        columns: 2,
        images: [
          { src: "/images/radioTowers/radio1.png", alt: "Radio Towers screenshot 1" },
          { src: "/images/radioTowers/radio2.png", alt: "Radio Towers screenshot 2" },
          { src: "/images/radioTowers/radio3.png", alt: "Radio Towers screenshot 3" },
          { src: "/images/radioTowers/radio4.png", alt: "Radio Towers screenshot 4" },
          { src: "/images/radioTowers/radio5.png", alt: "Radio Towers screenshot 5" },
          { src: "/images/radioTowers/radio6.png", alt: "Radio Towers screenshot 6" },
          { src: "/images/radioTowers/radio7.png", alt: "Radio Towers screenshot 7" },
        ],
      },
      {
        type: "links",
        links: [{ label: "Play on itch.io", href: "https://radiotowers23.itch.io/radio-towers" }],
      },
      { type: "skills" },
    ],
  },
  {
    id: "follow-the-light",
    title: "Follow The Light",
    category: "3D",
    description: "A Unity2D game that challenges players to navigate through darkness using light.",
    image: "/images/FollowTheLight.png",
    liveUrl: "https://followthelightcs23.itch.io/follow-the-light",
    skills: ["3D Modeling", "Environment Design", "Character Design", "Texture Mapping", "Game Development"],
    year: "2025",
    status: "completed",
    blocks: [
      { type: "image", src: "/images/FollowTheLight.png", alt: "Follow The Light" },
      {
        type: "links",
        links: [{ label: "Play on itch.io", href: "https://followthelightcs23.itch.io/follow-the-light" }],
      },
      { type: "skills" },
    ],
  },
  {
    id: "montessori-trolley-problem",
    title: "Montessori Trolley Problem",
    category: "3D",
    description: "A 3D printed and laser cut children's toy designed to challenge ethical decision-making through play.",
    image: "/images/trolley-cover.jpg",
    skills: ["3D Printing", "Laser Cutting", "Product Design", "Educational Design", "Woodworking"],
    year: "2023",
    status: "completed",
    blocks: [
      { type: "image", src: "/images/trolley-cover.jpg", alt: "Montessori Trolley Problem" },
      {
        type: "text",
        body: "The Montessori Trolley Problem reimagines the classic philosophical thought experiment as an educational toy for children. This project combines 3D printing and laser cutting techniques to create a tactile learning experience that introduces complex ethical concepts through play. The design encourages children to think critically about moral decisions while engaging with beautifully crafted wooden tracks and colorful train components.",
      },
      { type: "skills" },
    ],
  },
  {
    id: "diabolum-in-tabula",
    title: "Diabolum in Tabula",
    category: "3D",
    description: "A laser cut board game design that combines strategy and creativity.",
    image: "/images/diabolum.png",
    skills: ["Laser Cutting", "Game Design", "Graphic Design", "Product Design", "Strategic Thinking"],
    year: "2023",
    status: "completed",
    blocks: [
      {
        type: "text",
        body: "Diabolum in Tabula is an original board game that merges strategic gameplay with striking visual design. Its laser-cut components carry intricate red and black circular patterns that work both as game mechanics and as decoration. Players move through concentric circles, making tactical decisions that balance skill and chance.",
      },
      {
        type: "mosaic",
        images: [
          { src: "/images/diabolum/D4.png", alt: "Diabolum in Tabula board" },
          { src: "/images/diabolum/D2.png", alt: "Diabolum in Tabula pieces" },
          { src: "/images/diabolum/D3.png", alt: "Diabolum in Tabula detail" },
          { src: "/images/diabolum/D1.png", alt: "Diabolum in Tabula detail" },
        ],
      },
      { type: "skills" },
    ],
  },
  {
    id: "recursive-raytracing",
    title: "Recursive Raytracing",
    category: "3D",
    description: "Advanced 3D rendering technique showcasing recursive reflection algorithms.",
    image: "/images/raytracing-cover.png",
    skills: ["Raytracing", "3D Rendering", "Computer Graphics", "Algorithm Design", "Mathematical Modeling"],
    year: "2024",
    status: "completed",
    blocks: [
      { type: "image", src: "/images/raytracing-cover.png", alt: "Recursive Raytracing" },
      {
        type: "text",
        body: "This project explores advanced computer graphics techniques through the implementation of recursive raytracing algorithms. The work demonstrates complex lighting calculations, reflection mapping, and surface material properties to create photorealistic 3D renders. The project showcases multiple iterations of raytraced scenes with increasing complexity, highlighting the mathematical beauty of light simulation.",
      },
      { type: "skills" },
    ],
  },
  {
    id: "mapleworld-maze",
    title: "Mapleworld Maze",
    category: "3D",
    description: "A charming 3D environment featuring pastoral landscapes and interactive elements.",
    image: "/images/mapleworld.png",
    skills: ["3D Modeling", "Environment Design", "Character Design", "Texture Mapping", "Game Development"],
    year: "2024",
    status: "completed",
    blocks: [
      { type: "video", url: "https://drive.google.com/file/d/1jxWORQCS5xMMo3tVVZjkRfBtHycYrTXr/preview" },
      {
        type: "text",
        body: "Mapleworld Maze creates an immersive 3D environment that combines natural beauty with interactive gameplay elements. The project features detailed landscape modeling, character design, and environmental storytelling. Players explore a whimsical world filled with cozy cottages, lush gardens, and hidden pathways, creating a peaceful yet engaging experience that celebrates the beauty of rural life.\n\nMapleworld Maze was the final project of my Virtual Reality class where, within the course of one semester, I learned the basics of Unity- from simple modeling, lighting, animation, to more complex world building, scripting and exporting for use in the Oculus Quest VR headset.\n\nThis project took a little over three weeks. It's fully interactive, as the player can walk around the world, approach the characters, pick up lanterns and glowing mushrooms (all of which was achieved through scripting).\n\nI am very proud of this project as I was able to overcome many challenges, such as compatibility issues, weak GPU, faulty animations and failed interactive elements.",
      },
      { type: "skills" },
    ],
  },
  {
    id: "the-end-of-the-world",
    title: "The End of the World",
    category: "3D",
    description: "A haunting 3D visualization exploring themes of transformation and transcendence.",
    image: "/images/endofworld.png",
    skills: ["3D Modeling", "Lighting Design", "Atmospheric Effects", "Conceptual Art", "Digital Sculpture"],
    year: "2024",
    status: "completed",
    blocks: [
      { type: "video", url: "https://drive.google.com/file/d/1Xv7A9EO5HW21-fFPFfS9EdztjCIIn2O8/preview" },
      {
        type: "text",
        body: "The End of the World is a powerful 3D artwork that explores themes of transformation, transcendence, and renewal. The piece features a luminous human figure set against an urban backdrop, creating a striking contrast between the ethereal and the mundane. Through careful lighting design and atmospheric effects, the work invites contemplation on cycles of ending and beginning.",
      },
      { type: "skills" },
    ],
  },
  {
    id: "skinwalker-city",
    title: "Skinwalker City",
    category: "3D",
    description: "A surreal 3D landscape exploring themes of movement and transformation.",
    image: "/images/skinwalkercity.png",
    skills: ["3D Modeling", "Character Animation", "Terrain Design", "Atmospheric Rendering", "Conceptual Design"],
    year: "2024",
    status: "completed",
    blocks: [
      { type: "video", url: "https://drive.google.com/file/d/1VBFfGThD3EuDT_UXe6JcWTzxw0cBg5PK/preview" },
      {
        type: "text",
        body: "Skinwalker City presents a dreamlike 3D environment where figures move through an otherworldly landscape. The project combines organic terrain modeling with dynamic character animation to create a sense of perpetual motion and transformation. The work explores themes of identity, movement, and the relationship between beings and their environment through stunning visual storytelling.\n\nSkinwalker City was my first ever interactive game and it's made in Unity. It was also my first time world building using terrain tools and various assets.",
      },
      { type: "skills" },
    ],
  },

  // Video Art Projects
  {
    id: "luna",
    title: "Luna",
    category: "Video Art",
    description: "A stop-motion animation exploring celestial themes and miniature worlds.",
    image: "/images/luna.png",
    skills: ["Stop-Motion Animation", "Set Design", "Lighting Design", "Storytelling", "Miniature Crafting"],
    year: "2024",
    status: "completed",
    blocks: [
      { type: "video", url: "https://drive.google.com/file/d/1zS2M8lrY6PZiyL_8FuCbKomFink9OWUt/preview" },
      {
        type: "text",
        body: "Luna is a captivating stop-motion animation that creates intimate narratives within miniature worlds. The project combines handcrafted sets, careful lighting design, and frame-by-frame animation to tell stories of wonder and discovery. Each scene is meticulously crafted to create a sense of magic and possibility, inviting viewers into a world where small moments carry profound meaning.",
      },
      { type: "skills" },
    ],
  },
  {
    id: "rain-rain",
    title: "Rain Rain",
    category: "Video Art",
    description: "An experimental video piece exploring texture, movement, and atmospheric storytelling.",
    image: "/images/rainrain.png",
    skills: ["Video Art", "Digital Effects", "Character Design", "Experimental Animation", "Visual Storytelling"],
    year: "2024",
    status: "completed",
    blocks: [
      { type: "video", url: "https://drive.google.com/file/d/1Fx-efEDD35Wvstxz70wZmA6c2Q1cstXt/preview" },
      {
        type: "text",
        body: "Rain Rain is an experimental video artwork that explores the relationship between character, environment, and narrative through innovative visual techniques. The piece combines traditional animation principles with contemporary digital effects to create a unique aesthetic that blurs the line between reality and imagination. The work investigates themes of isolation, connection, and the stories we tell ourselves.",
      },
      { type: "skills" },
    ],
  },

  // Sound Art Projects
  {
    id: "fragments",
    title: "Fragments",
    category: "Sound Art",
    description: "An experimental sound composition exploring memory and temporal fragmentation.",
    image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='400'%3E%3Crect width='600' height='400' fill='%23000000'/%3E%3C/svg%3E",
    skills: ["Sound Design", "Audio Processing", "Field Recording", "Spatial Audio", "Experimental Music"],
    year: "2024",
    status: "completed",
    blocks: [
      {
        type: "video",
        url: "https://drive.google.com/file/d/1MmtyWhF6PC9pj5XVN5HKDjPAHyu6fGLA/preview",
        caption: "Listen with headphones if you can.",
      },
      {
        type: "text",
        body: "Fragments is an immersive sound art piece that explores the nature of memory through audio manipulation and spatial composition. The work combines field recordings, synthesized sounds, and processed vocals to create a sonic landscape that mirrors the fragmented nature of human recollection. Listeners experience shifting temporal perspectives as sounds emerge, transform, and dissolve.",
      },
      { type: "skills" },
    ],
  },
  {
    id: "self-portrait",
    title: "Self Portrait",
    category: "Sound Art",
    description: "An introspective audio piece using voice and environmental sounds.",
    image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='400'%3E%3Crect width='600' height='400' fill='%23000000'/%3E%3C/svg%3E",
    skills: ["Voice Art", "Audio Composition", "Sound Processing", "Introspective Design", "Vocal Techniques"],
    year: "2024",
    status: "completed",
    blocks: [
      {
        type: "text",
        body: "Self Portrait is an intimate sound art piece that uses the human voice as both instrument and subject. The composition layers spoken word, vocal textures, and environmental recordings to create a sonic self-examination. The work explores themes of identity, introspection, and the ways we understand ourselves through sound and silence.",
      },
      { type: "skills" },
    ],
  },
  {
    id: "portrait-of-my-house",
    title: "Portrait of my House",
    category: "Sound Art",
    description: "A sonic exploration of domestic spaces and architectural acoustics.",
    image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='400'%3E%3Crect width='600' height='400' fill='%23000000'/%3E%3C/svg%3E",
    skills: ["Field Recording", "Acoustic Mapping", "Environmental Sound", "Spatial Audio", "Domestic Soundscapes"],
    year: "2024",
    status: "completed",
    blocks: [
      {
        type: "video",
        url: "https://drive.google.com/file/d/1AW1h052_dJjx6TYqckjiKf-9S91psnjX/preview",
        caption: "Listen with headphones if you can.",
      },
      {
        type: "text",
        body: "Portrait of my House captures the unique acoustic signature of domestic space through careful field recording and sound mapping. The piece documents the subtle sounds that define a living space - creaking floors, humming appliances, settling walls - and transforms them into a musical composition that reveals the hidden rhythms of home.",
      },
      { type: "skills" },
    ],
  },

  // Performance Art Projects
  {
    id: "metamorphosis",
    title: "Metamorphosis",
    category: "Performance Art",
    description: "A live performance exploring themes of transformation and identity.",
    image: "/images/metamorphosis/metamorphosis-img1.jpg",
    skills: ["Performance Art", "Movement Design", "Costume Design", "Live Art", "Conceptual Performance"],
    year: "2024",
    status: "completed",
    blocks: [
      {
        type: "video",
        url: "https://drive.google.com/file/d/1FqaldIa_0_gwxotmLV2opwPQE_xI-v4l/preview",
        width: "wide",
      },
      {
        type: "quote",
        text: "A series of transformations, each revealing a different aspect of the human experience.",
      },
      {
        type: "text",
        body: "Metamorphosis is a live performance piece about the fluid nature of identity, told through movement, costume, and interaction with the space around it. It challenges fixed notions of self and celebrates the continuous process of becoming.",
      },
      {
        type: "mosaic",
        images: [
          { src: "/images/metamorphosis/metamorphosis-img2.jpg", alt: "Metamorphosis performance still" },
          { src: "/images/metamorphosis/metamorphosis-img1.jpg", alt: "Metamorphosis performance still" },
        ],
      },
      {
        type: "videoRow",
        videos: [
          { url: "https://drive.google.com/file/d/1VBpOL73zUMNiBdY5J12R2B4Op0442hm9/preview" },
          { url: "https://drive.google.com/file/d/16iRhoegg7gbZmu8TC5jGLSahd4H_IaAK/preview" },
        ],
      },
    ],
  },
  {
    id: "object-permanence",
    title: "Object Permanence",
    category: "Performance Art",
    description: "An interactive performance examining presence, absence, and memory.",
    image: "/images/objPermanence/object-2.jpg",
    skills: [
      "Interactive Performance",
      "Conceptual Art",
      "Audience Engagement",
      "Ritualistic Design",
      "Psychological Exploration",
    ],
    year: "2024",
    status: "completed",
    blocks: [
      { type: "video", url: "https://drive.google.com/file/d/1PQIcgixFMOFqOdTr6q3RGjUy9S06M6Vy/preview" },
      {
        type: "text",
        body: "Object Permanence is an interactive performance that investigates the psychological concept of object permanence through live art. The piece engages audiences in a exploration of presence and absence, using everyday objects and ritualistic actions to examine how we maintain connections to things and people even when they are not visible. The performance creates a meditative space for contemplating memory and attachment.",
      },
      {
        type: "mosaic",
        columns: 3,
        images: [
          { src: "/images/objPermanence/op1.png", alt: "Object Permanence performance still 1" },
          { src: "/images/objPermanence/object-1.jpg", alt: "Object Permanence performance still 2" },
          { src: "/images/objPermanence/object-2.jpg", alt: "Object Permanence performance still 3" },
        ],
      },
      {
        type: "videoRow",
        videos: [{ url: "https://drive.google.com/file/d/10nSjyT_InX8cMyjpAJ3kIGzj3SRqFha7/preview" }],
      },
      { type: "skills" },
    ],
  },
]

export function getProjectBySlug(slug: string): Project | undefined {
  return projectsData.find((project) => project.id === slug)
}

export function getProjectsByCategory(category: string): Project[] {
  if (category === "All Projects") {
    return projectsData
  }
  return projectsData.filter((project) => project.category === category)
}

export function getNextProject(currentSlug: string): Project | null {
  const currentIndex = projectsData.findIndex((project) => project.id === currentSlug)
  if (currentIndex === -1 || currentIndex === projectsData.length - 1) {
    return null
  }
  return projectsData[currentIndex + 1]
}

export function getPreviousProject(currentSlug: string): Project | null {
  const currentIndex = projectsData.findIndex((project) => project.id === currentSlug)
  if (currentIndex === -1 || currentIndex === 0) {
    return null
  }
  return projectsData[currentIndex - 1]
}
