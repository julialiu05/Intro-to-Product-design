/* ============================================================================
   COURSE DATA — this is the only file you need to edit week to week.

   Quick edits:
     • CURRENT_WEEK ................ which week is highlighted as "this week"
     • weeks[n].status ............. "published" | "draft"  (draft = greyed, no page)
     • weeks[n].slides ............. add a deck; delete it to fall back to the
                                     auto-generated deck built from agenda +
                                     readings + assignment

   Slide layouts available: title, section, statement, points, two, quote,
   exercise, figure.  See SLIDE CHEATSHEET at the bottom of this file.
   ========================================================================== */

const COURSE = {
  code: "DES 198",
  title: "Introduction to Product Design",
  subtitle: "A 2-unit DeCal on how software gets designed — from a vague complaint to a thing people can use.",
  term: "Fall 2026",
  units: 2,
  grading: "Pass / No Pass",
  meets: "Thursdays, 6:00–8:00pm",
  room: "SOCS 104",
  enrollment: "CCN posted on decal.berkeley.edu — no prerequisites, no portfolio required.",
  contact: "julia[dot]liu05[at]berkeley[dot]edu",
  office_hours: "Thursdays 3–4pm, Moffitt 4th floor, or by appointment",

  /* Shown in the Read Me. Emails are written with
     [at] and [dot] so scrapers do not pick them up off a public repo. */
  facilitators: [
    { name: "Julia Liu", role: "Facilitator", email: "julia[dot]liu05[at]berkeley[dot]edu" },
    { name: "Jennifer",  role: "Facilitator", email: "jennifer_tian[at]berkeley[dot]edu" },
    { name: "Inder",     role: "TA",          email: "inderveersingh[at]berkeley[dot]edu" },
    { name: "Niya",      role: "TA",          email: "niyacrowder[at]berkeley[dot]edu" },
  ],

  /* Shown in the Read Me. */
  attendance: [
    "Two unexcused absences are permitted over the semester.",
    "Beyond that, please speak with the teaching staff.",
    "If you need to miss a class, let us know in advance where possible.",
  ],
  sponsor: { name: "TBD", role: "Faculty Sponsor", detail: "Department of Design Innovation" },

  // Which week to surface, AND which theme the whole site wears.
  // Bump this every Wednesday and the site changes its skin.
  CURRENT_WEEK: 8,

  // How many week folders sit on the desktop (index.html), counting from 1.
  // The desktop fills up as the course runs: add one each week you release.
  // Nothing else uses this, so it is safe to keep behind CURRENT_WEEK.
  DESKTOP_WEEKS: 8,

  description: [
    "Most design classes teach you to make things look good. This one is about the part before that: figuring out what to build, for whom, and how you'd know if it worked. We treat design as a sequence of decisions you can defend, not a matter of taste you either have or don't.",
    "No prior design experience is expected. If you have never opened Figma, you are the intended student.",
  ],

  outcomes: [
    "Run a user interview that produces evidence rather than compliments.",
    "Turn scattered research into a problem statement narrow enough to build against.",
    "Move from sketch to clickable prototype without getting stuck on visuals.",
    "Use type, color, and grid deliberately, and say why each choice was made.",
    "Give and take critique that changes the work instead of protecting feelings.",
    "Test a prototype with five people and report what actually broke.",
  ],

  policies: [
    {
      heading: "Attendance",
      body: "This is a studio, so the room is the class. Two unexcused absences are permitted over the semester. Beyond that, please speak with the teaching staff. If you need to miss a class, let us know in advance where possible.",
    },
    {
      heading: "Weekly work",
      body: "Assignments are due Tuesday 11:59pm so we can look at them together on Wednesday. They are graded complete / incomplete. Incomplete means you didn't do it, not that it wasn't good — rough is expected and rough is the point.",
    },
    {
      heading: "Passing",
      body: "Attendance, ten of thirteen weekly assignments complete, and a final project presented in Week 13. That's the whole bar.",
    },
    {
      heading: "Tools",
      body: "Figma (free education plan), paper, and a phone camera. Nothing else is required and nothing else needs to be bought.",
    },
    {
      heading: "Using AI",
      body: "Allowed and expected — we spend Week 12 on it. The one rule: say where you used it. A prototype generated in one prompt with no account of the decisions inside it is not an assignment, it is a screenshot.",
    },
    {
      heading: "Accommodations",
      body: "Tell me what you need and I'll do it. You do not need a DSP letter to ask for an extension or a different format.",
    },
  ],

  // ==========================================================================
  // THE SCHEDULE
  // ==========================================================================
  weeks: [
    {
      week: 1,
      date: "Sep 2",
      title: "What product design actually is",
      status: "published",
      summary: "",
      agenda: [
        "Hellos, and one product you quietly resent",
        "Introductions: your facilitator and your TAs",
        "How the class runs, and the shape of the semester",
        "A brief look at what design even is, starting with six chairs",
        "The nametag brief, which is the homework",
      ],
      readings: [
        {
          title: "Don't trust the design process",
          author: "Jenny Wen",
          kind: "Essay",
          url: "https://jennywen.ca/notes/dont-trust-the-design-process",
          note: "Short. Read it early, because we are about to teach you a process and you should hold it loosely from the start. A process is scaffolding for when you are stuck, not a guarantee that anything good comes out the other end.",
        },
        {
          title: "The design process is dead. Here’s what’s replacing it.",
          author: "Jenny Wen",
          kind: "Video",
          url: "https://www.youtube.com/watch?v=eh8bcBIAAFo",
          note: "The same argument as her essay, made out loud and taken further. Watch it after the essay, not before.",
        },
        {
          title: "Design Engineering at Vercel",
          author: "Glenn Hitchcock and others",
          kind: "Post",
          optional: true,
          url: "https://vercel.com/blog/design-engineering-at-vercel",
          note: "What the third column on the three jobs slide looks like at a company that takes it seriously.",
        },
        {
          title: "Explain it like I’m 5: What is a Product Designer?",
          author: "Henry Wu",
          kind: "Essay",
          url: "https://medium.com/hubspot-product/explain-it-like-im-5-what-is-a-product-designer-121aad98c047",
          note: "The grocery store explanation we go through in class.",
        },
        {
          title: "Product design in 2026: the beginning of a fantastic voyage?",
          author: "Kike Peña",
          kind: "Essay",
          url: "https://uxdesign.cc/product-design-in-2026-the-beginning-of-a-fantastic-voyage-fb6866c907ac",
          note: "We go through this in class. Read it again afterwards, once you have something to argue with.",
        },
        {
          title: "IDEO Shopping Cart",
          author: "ABC Nightline",
          kind: "Video",
          url: "https://www.youtube.com/watch?v=M66ZU2PCIcM",
          note: "Eight minutes, filmed in 1999. A design team is given five days to redesign the shopping cart. Watch how much of it is arguing and watching people, and how little is drawing.",
        },
        {
          title: "The Design of Everyday Things, ch. 1",
          author: "Don Norman",
          kind: "Book chapter",
          note: "About 25 pages, in the course packet. The doors you push when you should pull. Read it once, quickly, and do not take notes.",
        },
        {
          title: "Objectified",
          author: "Gary Hustwit",
          kind: "Film",
          optional: true,
          note: "Feature length. Industrial designers talking about the objects around them. Good background for the whole semester, not homework.",
        },
        {
          title: "A Brief Rant on the Future of Interaction Design",
          author: "Bret Victor",
          kind: "Essay",
          optional: true,
          url: "http://worrydream.com/ABriefRantOnTheFutureOfInteractionDesign/",
          note: "Short and annoyed, in a useful way. Read the rant, skip the responses for now.",
        },
      ],
      assignment: {
        title: "Make your own nametag",
        due: "Wed Sep 23, 11:59pm",
        /* ISO date so the Calendar app can mark it. Keep the two in step. */
        dueDate: "2026-09-23",
        body: "A nametag of your choice. Paper, an object, or digital. Let your creativity run wild.",
        deliverable: "Bring it to class, or send it over if it only exists on a screen.",
      },
      materials: [
        { label: "Nametag template", kind: "Figma" },
        { label: "Class Slack", kind: "Link" },
      ],
      /* Day one. One slide per person for the introductions, the class
         structure, a brief look at what design is, then the homework.

         Slides carry only what goes on the screen. Nothing here explains
         itself to the room: that is what the person standing up is for. */
      slides: [
        { layout: "title" },

        { layout: "section", text: "Introductions", num: "01" },

        /* One slide each. Photos go in img/w1/ under these names; until a file
           exists the slide still renders and leaves the frame empty. Intros are
           reproduced exactly as each person wrote them. */
        {
          layout: "person",
          role: "Facilitator",
          name: "Julia Liu",
          detail: "",
          photo: "img/w1/julia.jpg",
          lines: [
            "Hello! I am Julia and I’m a senior studying Art and Data science. I love baking and anything art related!",
          ],
        },
        {
          layout: "person",
          role: "Facilitator",
          name: "Jennifer",
          detail: "",
          photo: "img/w1/jennifer.jpg",
          lines: [
            "hello ;) I’m Jennifer, a 3rd year studying applied math and ds (+ the design certificate)! Some things I love are jewelry-making, whale sharks, classical cryptography, 30% sugar fruit milk tea, and teaching this decal <3",
          ],
        },
        {
          layout: "person",
          role: "TA",
          name: "Inder",
          detail: "inderveersingh[at]berkeley[dot]edu",
          photo: "img/w1/inder.jpg",
          lines: [
            "Hello everyone! My name is Inder and i’m a 2nd-year majoring in Bioengineering! Some of my favorite hobbies are eating new foods, trying new coffee spots, playing Roblox, working out, and listening to music😎😎",
          ],
        },
        {
          layout: "person",
          role: "TA",
          name: "Niya",
          detail: "",
          photo: "img/w1/niya.jpg",
          lines: [
            "Hi!!! I’m Niya and I am a 2nd year majoring in architecture and minoring in sustainable design + structural engineering! I love doing ceramics, playing tennis, and anything outdoors 😌",
          ],
        },

        { layout: "section", text: "How this class runs", num: "02" },
        {
          layout: "points",
          heading: "Expectations",
          points: [
            "Come to class.",
            "Bring work, finished or not.",
            "Turn in your homework.",
            "Due Wednesdays, 11:59pm.",
            "Have fun and be creative!",
          ],
        },
        {
          layout: "points",
          heading: "Semester at a glance",
          points: [
            "First two weeks are intros into design.",
            "Week 3 to week 10 is project weeks.",
            "Week 10+ is portfolios.",
            "We will have a Midterm and Final Project that are worth quite a bit of your grade.",
          ],
        },

        { layout: "section", text: "What is design?", num: "03" },
        {
          layout: "gallery",
          heading: "All six of these are chairs",
          items: [
            { src: "img/w1/chair-folding.jpg", label: "National Public Seating 50 Series", note: "$18" },
            { src: "img/w1/chair-ikea.jpg",    label: "BALTSAR Ikea Chair",                note: "$169" },
            { src: "img/w1/chair-ulloo.jpg",   label: "ULLOO 42 Chair",                    note: "$1999" },
            { src: "img/w1/chair-bloom.jpg",   label: "Bloom lounge chair",                note: "$3430" },
            { src: "img/w1/chair-up5.jpg",     label: "UP5 “Mama” Chair",        note: "$4145" },
            { src: "img/w1/chair-eames.jpg",   label: "Eames Lounge Chair",                note: "$6495" },
          ],
        },
        {
          layout: "figure",
          src: "img/w1/uncomfortable.jpg",
          caption: "© Katerina Kamprani, The Uncomfortable",
        },

        /* The four principles from the GDP Decal deck, each stated and then
           undercut. Side by side rather than on two slides: the argument is
           the tension between them, so both halves want to be visible at once. */
        { layout: "section", text: "What is good design?", num: "04" },
        {
          layout: "two",
          heading: "Design should be simple.",
          left: {
            label: "The case",
            body: "Good design is as little design as possible. Simple designs are lasting and universal.",
          },
          right: {
            label: "However",
            body: "Good design grabs the user with a wow factor. It should strive for a balance between simplicity and authenticity.",
          },
        },
        {
          layout: "gallery",
          items: [
            { src: "img/w1/apple-card.jpg",    label: "Apple" },
            { src: "img/w1/blandification.jpg", label: "“Blandification”" },
            { src: "img/w1/dropbox-2017.jpg",  label: "Dropbox Redesign", note: "2017" },
            { src: "img/w1/dropbox-2019.jpg",  label: "Dropbox Redesign", note: "2019" },
          ],
        },
        {
          layout: "two",
          heading: "Form follows function.",
          left: {
            label: "The case",
            body: "Design must be driven by the purpose of the object rather than aesthetics. Achieve purity through reduction and restraint.",
          },
          right: {
            label: "However",
            body: "You can argue form IS function. Utilitarian restrictions can stifle innovation and wonder.",
          },
        },
        {
          layout: "gallery",
          items: [
            { src: "img/w1/bauhaus-chess.jpg",   label: "Bauhaus chess set" },
            { src: "img/w1/cut-the-mustard.jpg", label: "“Cut the Mustard” exhibition poster" },
            { src: "img/w1/invite-minimal.jpg",  label: "Utilitarian wedding invitations" },
            { src: "img/w1/invite-andersen.jpg", label: "Wedding invitation", note: "Kelli Andersen" },
          ],
        },
        {
          layout: "two",
          heading: "Ego has no place in design.",
          left: {
            label: "The case",
            body: "You must not design for yourself, you must design solely for the user. Designers are not users.",
          },
          right: {
            label: "However",
            body: "Ego and personal experience are instrumental in crafting sincerity, passion and poignancy. Design as expression.",
          },
        },
        {
          layout: "gallery",
          items: [
            { src: "img/w1/contrast.jpg",      label: "Inaccessible websites" },
            { src: "img/w1/mri-plain.jpg",     label: "A scanner" },
            { src: "img/w1/mri-adventure.jpg", label: "The same scanner, adventure series" },
            { src: "img/w1/casino-city.jpg",   label: "“Casino City”", note: "Suzy Chan" },
            { src: "img/w1/haribo.jpg",        label: "“Haribo Cult”", note: "Suzy Chan" },
          ],
        },
        {
          layout: "two",
          heading: "Design should be instinctive.",
          left: {
            label: "The case",
            body: "Anticipate how people will use it and make it seamless. Never make the user work.",
          },
          right: {
            label: "However: design should be distinctive.",
            body: "There can be delight in working through a design, and in navigating new experiences.",
          },
        },
        {
          layout: "gallery",
          items: [
            { src: "img/w1/push-pull.jpg",   label: "Which one is it" },
            { src: "img/w1/glass-doors.jpg", label: "Or this one" },
            { src: "img/w1/guardian.jpg",    label: "Guardian Puzzle Special", note: "Mariane Batjes" },
          ],
        },
        {
          layout: "statement",
          text: "There is no universally good design approach.",
          sub: "A design approach can only be considered good with respect to some particular niche.",
        },
        {
          layout: "figure",
          src: "img/w1/nonlinear.jpg",
          caption: "Design is nonlinear and iterative. Each iteration makes your design better, and you can always return to the previous step.",
        },
        { layout: "statement", text: "So what does that mean for product design?" },
        { layout: "section", text: "What is product design?", num: "05" },
        {
          layout: "statement",
          text: "A Product Designer, at its core, is a problem solver.",
          sub: "Henry Wu, HubSpot",
        },
        {
          layout: "points",
          heading: "A product designer has many names",
          points: [
            "Experience Designer (XD)",
            "Information Architect (IA)",
            "Interaction Designer (IX)",
            "Experience Architect (XA)",
            "User Interface (UI) Designer",
            "User Experience (UX) Designer",
            "A product designer may be responsible for some or all of the above.",
          ],
        },
        {
          layout: "statement",
          text: "We don’t just use design to make things look pretty. We use design to solve problems.",
        },
        {
          layout: "points",
          heading: "Let’s say I’m hungry",
          points: [
            "A grocery store is one answer.",
            "So are delivery, restaurants, food trucks and vending machines.",
            "So are Netflix, books and going to sleep.",
          ],
        },
        {
          layout: "columns",
          heading: "Three core types of design",
          items: [
            {
              label: "System design",
              body: "The whole thing, and how its parts work together.",
            },
            {
              label: "Process design",
              body: "The steps someone moves through to get something done.",
            },
            {
              label: "Interface design",
              body: "The part a person actually sees and touches.",
            },
          ],
        },
        {
          layout: "points",
          heading: "What a product designer (used to) make",
          points: [
            "Journey map. A diagram of the steps a person takes to complete a task, and what they need at each one.",
            "Wireframe. A low-fidelity layout showing structure and content, before any visual design.",
            "Prototype. A version made to be tested, from paper to fully clickable.",
            "High-fidelity design. The final visual design: layout, colour, type and spacing, for engineers to build from.",
          ],
        },
        {
          layout: "points",
          heading: "What the job actually looks like",
          points: [
            "Research our users and problems.",
            "Design and prototype.",
            "Test with our users.",
            "Design some more.",
            "Launch a product.",
            "Measure and iterate.",
          ],
          tap: "🔁 ×10",
        },
        {
          layout: "statement",
          text: "A constant loop of analyzing, designing, testing, launching, monitoring, and evolving.",
          sub: "All of this is done because we are solving problems.",
        },

        {
          layout: "statement",
          text: "Deciding what to build, for whom, and why. Then making sure it gets built.",
        },
        {
          layout: "points",
          heading: "Four questions behind every decision",
          points: [
            "Who is this for? A specific person in a specific situation, never just people.",
            "What are they trying to get done? Stated without your solution inside it.",
            "What cannot change? Budget, physics, law, attention.",
            "What did you give up to get the thing you chose?",
          ],
        },
        {
          layout: "columns",
          heading: "Three jobs people confuse",
          items: [
            {
              label: "UI/UX design",
              body: "The screens and the path through them.",
              list: [
                "How it looks and how it feels to use",
                "Layout, type, colour, states, flows",
                "Hands off an interface",
              ],
            },
            {
              label: "Product design",
              body: "What to build, for whom, and why.",
              list: [
                "Research, problem framing, tradeoffs",
                "Talks to users, business and engineering",
                "Hands off a decision, and the interface",
              ],
            },
            {
              label: "Design engineering",
              body: "Making the thing real.",
              list: [
                "Turns the design into working code",
                "Owns feel: motion, performance, edge cases",
                "Hands off the product itself",
              ],
            },
          ],
        },
        {
          layout: "statement",
          text: "The lines between them are moving.",
        },


        /* From "Product design in 2026: the beginning of a fantastic voyage?"
           by Kike Peña, UX Collective, April 2026. The wording is his. */
        { layout: "section", text: "Product design in 2026", num: "06" },
        {
          layout: "statement",
          text: "The invisible walls for designers have been broken down.",
          sub: "Kike Peña, UX Collective, April 2026",
        },
        {
          layout: "points",
          heading: "Two walls that fell",
          points: [
            "The conversation wall. Designers used to be handed decisions. Now they sit in the room where decisions get made.",
            "The code wall. Designers used to be told what was possible to build. Now they can build it themselves.",
          ],
        },
        {
          layout: "quote",
          quote: "New designers should be measured on how big their imagination is, instead of how much they know about tools.",
          attribution: "Carlos Pinilla",
        },
        {
          layout: "points",
          heading: "The new designer/builder",
          points: [
            "You can speak three languages now: business, design and code.",
            "Tools on their own make generic work. Your imagination is the part that is not generic.",
          ],
        },
        {
          layout: "statement",
          text: "Stop handing over pictures of a product.",
          sub: "Hand over the product.",
        },
        {
          layout: "statement",
          text: "So how can we start?",
        },
        { layout: "section", text: "Homework", num: "07" },
        { layout: "assignment" },
        {
          layout: "nametag",
          heading: "One example, since digital counts",
          name: "your name",
          caption: "Type on it. Click it to change colour. Move your cursor across it.",
        },
      ],
    },

    {
      week: 2,
      date: "Sep 24",
      title: "Graphic Design Principles",
      status: "published",
      summary: "",
      /* Overrides the deck's default backdrop (img/wall-1.jpg) for this week
         only. Leave this out on any other week to keep the default. */
      background: "img/w2/floral-sky-background.jpg",
      agenda: [],
      readings: [],
      assignment: {
        title: "Recommunicate a bad design",
        due: "Wed Sep 30, 11:59pm",
        /* ISO date so the Calendar app can mark it. Keep the two in step. */
        dueDate: "2026-09-30",
        body: "Find a poster or web design that isn't working, then reinvent it so it actually gets its message across. Redesign it in Figma, Canva, whatever, or change the medium entirely: a bad poster could become a shirt, a sticker, anything more effective. The point is to practice manipulating color and typography on purpose, so lean into that.",
        deliverable: "Bring both the original and your redesign, in class or sent over if it's digital.",
      },
      materials: [],
      /* Scaffold only. Julia has a Google Slides deck for this lecture that
         still needs to be transcribed in, plus a few extra slides on
         general graphic design principles to round it out. Every section
         below is a placeholder, marked with a note, waiting on that
         material rather than invented content. */
      slides: [
        { layout: "title" },

        { layout: "section", text: "Nametag Project Critique", num: "01" },
        /* Student nametag submissions, split fairly evenly across three
           slides for discussion. No labels, on purpose: it's a live
           critique, not a captioned gallery. */
        {
          layout: "gallery",
          items: [
            { src: "img/w2/critique/critique-01.jpg" },
            { src: "img/w2/critique/critique-02.jpg" },
            { src: "img/w2/critique/critique-03.jpg" },
            { src: "img/w2/critique/critique-04.jpg" },
            { src: "img/w2/critique/critique-05.jpg" },
            { src: "img/w2/critique/critique-06.jpg" },
            { src: "img/w2/critique/critique-07.jpg" },
            { src: "img/w2/critique/critique-08.jpg" },
          ],
        },
        {
          layout: "gallery",
          items: [
            { src: "img/w2/critique/critique-09.jpg" },
            { src: "img/w2/critique/critique-10.jpg" },
            { src: "img/w2/critique/critique-11.jpg" },
            { src: "img/w2/critique/critique-12.jpg" },
            { src: "img/w2/critique/critique-13.jpg" },
            { src: "img/w2/critique/critique-14.jpg" },
            { src: "img/w2/critique/critique-15.jpg" },
          ],
        },
        {
          layout: "gallery",
          items: [
            { src: "img/w2/critique/critique-16.jpg" },
            { src: "img/w2/critique/critique-17.jpg" },
            { src: "img/w2/critique/critique-18.jpg" },
            { src: "img/w2/critique/critique-19.jpg" },
            { src: "img/w2/critique/critique-20.jpg" },
            { src: "img/w2/critique/critique-21.jpg" },
            { src: "img/w2/critique/critique-22.jpg" },
            { src: "img/w2/critique/critique-23.jpg" },
          ],
        },

        { layout: "section", text: "Why Style Choices Matter", num: "02" },
        {
          layout: "gallery",
          items: [
            { src: "img/w2/bad-design-store-window.jpg" },
            { src: "img/w2/bad-design-burger-flyer.jpg" },
            { src: "img/w2/bad-design-shirt.jpg" },
          ],
        },
        {
          layout: "statement",
          text: "Color, type and layout aren't graphic design extras.",
          sub: "They're how a product earns trust before anyone reads a word.",
        },
        {
          layout: "quote",
          quote: "Design is not just what it looks like and feels like. Design is how it works.",
          attribution: "Steve Jobs",
        },
        {
          layout: "points",
          heading: "Why a product designer still needs this",
          points: [
            "Color carries meaning: it signals errors, success, and what's clickable.",
            "Typography sets hierarchy: it tells someone what to read first.",
            "Layout and spacing reduce the effort it takes to understand a screen.",
            "Get these wrong, and the product feels untrustworthy before anyone uses it.",
          ],
        },
        {
          layout: "quote",
          quote: "Good design is as little design as possible.",
          attribution: "Dieter Rams",
        },
        {
          layout: "statement",
          text: "The same choices that make a poster feel messy make a product feel broken.",
        },
        /* No per-image labels or caption on purpose: this is an in-class
           exercise, and pre-labeling what's wrong would give it away. */
        {
          layout: "gallery",
          heading: "Examples: when style choices work against you",
          items: [
            { src: "img/w2/bad-design-meltdown-poster.jpg" },
            { src: "img/w2/bad-design-community-poster.jpg" },
            { src: "img/w2/bad-design-fundraiser-poster.jpg" },
            { src: "img/w2/bad-design-ogden-poster.jpg" },
          ],
        },
        {
          layout: "statement",
          text: "It's tempting to say all of this is just taste.",
        },
        {
          layout: "statement",
          text: "But almost everyone looking at those posters agreed something was off.",
          sub: "Design isn't arbitrary, even though it is subjective.",
        },
        {
          layout: "exercise",
          heading: "Discuss",
          prompt: "What do you think “good” design should be considered as?",
        },
        {
          layout: "points",
          heading: "What “good” usually turns out to mean",
          points: [
            "It's accessible: people with different abilities can still use it.",
            "It gets you the important information fast, without digging.",
            "It's consistent: the same pattern behaves the same way everywhere.",
            "It's honest: it doesn't trick you into clicking the wrong thing.",
            "It still holds up under stress: a small screen, bad lighting, low signal.",
          ],
        },

        { layout: "section", text: "Color", num: "03" },
        {
          layout: "statement",
          text: "tinyurl.com/2tejyasr",
          sub: "Classwork: make a copy of the template and fill it in yourself.",
          note: "Color association: a color that represents you, your hometown, Sunday, what relaxes you, a triangle, a circle, one you really don't like, and nostalgia. List the HEX code for each.",
        },
        /* A live demo rather than a description: the slide itself is the bad
           example, then the good one. bg/fg override the card's colors, see
           the SLIDE CHEATSHEET at the bottom of this file. */
        {
          layout: "statement",
          text: "why this isn't a good slide",
          bg: "#3a0a0a",
          fg: "#4a0a5c",
        },
        {
          layout: "statement",
          text: "and why this is a better slide",
          bg: "#fff6f6",
          fg: "#3a0a0a",
        },
        /* From here down: transcribed from Julia and Pat's "Week Three:
           Color" slide deck (a past run of this course), pulled in with
           python-pptx. On-screen text became each slide's visible content;
           the speaker notes became the `note` on each slide, same as the
           deck already does elsewhere. The recurring "GDP Decal" watermark
           and running footer weren't real content, so they're left out.
           HW3's due date belongs to that past term, not this one: it's kept
           here as reference material only, not wired into this week's real
           `assignment` above. */
        {
          layout: "points",
          heading: "Objectives",
          points: [
            "Uses of color",
            "Components of color",
            "Color in Design",
            "Resources for finding color",
            "In-Class Challenge!!!",
          ],
        },
        {
          layout: "points",
          heading: "How is color used?",
          points: ["Draws Attention", "Evoke Mood", "Communication"],
        },
        {
          layout: "gallery",
          heading: "Drawing attention",
          items: [
            { src: "img/w2/color/w3-attention-website-before.jpg", label: "Before", note: "Bland, low contrast" },
            { src: "img/w2/color/w3-attention-website-after.jpg", label: "After", note: "A muted palette, one bold accent" },
          ],
          note: "The first website's colors are bland, not much contrast, not very eye-catching. The second has a more muted color, and a bold color to draw your eyes to it, e.g. the register button has the bold red to draw users to that action.",
        },
        {
          layout: "points",
          heading: "Evoke mood",
          points: [
            "Warm colors (red, yellow, orange) can spark comfort and warmth, or hostility and anger.",
            "Cool colors (green, blue, purple) often spark calmness, sometimes sadness.",
            "Even emoji hearts carry it: black heart is grief, red is love, orange is friendship.",
          ],
        },
        {
          layout: "figure",
          src: "img/w2/color/w3-mood-error-blue.jpg",
          note: "Ask the class what they associate with this bright blue. It's the color we associate with something being wrong, hence why it's the background to error messages.",
        },
        {
          layout: "gallery",
          heading: "Communication, underfoot",
          items: [
            { src: "img/w2/color/w3-communication-subway-1.jpg" },
            { src: "img/w2/color/w3-communication-subway-2.jpg" },
            { src: "img/w2/color/w3-communication-subway-3.jpg" },
          ],
          note: "Yellow means stand behind, on the subway platform or the bus (“get behind the yellow line”).",
        },
        {
          layout: "figure",
          src: "img/w2/color/w3-van-gogh-cafe.jpg",
          caption: "Café Terrace at Night, Vincent van Gogh",
          note: "Is the café's interior actually yellow, or is that the lighting? We put certain colors on a 2D space to convey something defined in 3D space. Colors can appear differently under different light.",
        },
        {
          layout: "figure",
          src: "img/w2/color/w3-dress-illusion.jpg",
          note: "Its original color is blue and black, but it appears white and gold under bright light.",
        },
        {
          layout: "figure",
          src: "img/w2/color/w3-munsell-system.jpg",
          caption: "The Munsell Color System",
          note: "Perception of color splits into two systems: the color of an object as it is, or how it looks under different light. On the right is the Munsell Color System.",
        },
        {
          layout: "points",
          heading: "Components of Colors",
          points: [
            "Hue: pure color, before any white or black is added.",
            "Value: how much black or white you add into a color.",
            "Chroma: the purity of a color.",
            "Saturation: the intensity of a color, the amount of hue.",
          ],
        },
        {
          layout: "figure",
          src: "img/w2/color/w3-van-gogh-cafe.jpg",
          caption: "The same painting, looking again",
          note: "The interior may not objectively be yellow, but it reads as yellow under that light. The buildings aren't really fading to black, that's the color under darker light.",
        },
        {
          layout: "figure",
          src: "img/w2/color/w3-highlights-shadows.jpg",
          caption: "Highlights and Shadows",
          note: "Shadows and highlights bring your work to life: less flat with shadows, more visible with highlights.",
        },
        {
          layout: "two",
          heading: "Two ways to do it",
          left: { label: "Darker + unsaturated", body: "A darker chroma shadow with an unsaturated highlight can show dimension." },
          right: { label: "Saturated + lighter", body: "A saturated shadow with a lighter value highlight feels more cohesive, and vibrant." },
        },
        {
          layout: "points",
          heading: "Color in design",
          points: ["How colors are organized", "How brands use colors", "Effects of color choices"],
          note: "Color choices directly affect how users feel about a brand or product, whether that's welcoming, luxurious, or professional.",
        },
        {
          layout: "gallery",
          heading: "Color Groups",
          items: [
            { src: "img/w2/color/w3-colors-primary.jpg", label: "Primary", note: "Blue, red, yellow" },
            { src: "img/w2/color/w3-colors-secondary.jpg", label: "Secondary", note: "Violet, orange, green" },
            { src: "img/w2/color/w3-colors-tertiary.jpg", label: "Tertiary", note: "Red-orange, yellow-orange, blue-green, blue-violet" },
          ],
          note: "Primary colors can't be made by mixing colors, they're the basis of all colors. Mix primaries to get secondaries, mix those to get tertiaries. Enlightenment scholars were extremely intent on discovering “pure colors,” which brought us modern color theory: monochrome, analogous, and complementary schemes.",
        },
        {
          layout: "figure",
          src: "img/w2/color/w3-scheme-monochrome.jpg",
          caption: "Scheme: Monochrome",
          note: "Mono = one. Same hue, but shade, tint, and tone can change. Not exclusively black and white.",
        },
        {
          layout: "gallery",
          heading: "Scheme: Analogous",
          items: [
            { src: "img/w2/color/w3-scheme-analogous-1.jpg" },
            { src: "img/w2/color/w3-scheme-analogous-2.jpg" },
          ],
          note: "Analogous means color groups next to each other on the wheel that are similar, like red, violet, and red-violet.",
        },
        {
          layout: "gallery",
          heading: "Scheme: Complementary",
          items: [
            { src: "img/w2/color/w3-scheme-complementary-1.jpg" },
            { src: "img/w2/color/w3-scheme-complementary-2.jpg" },
          ],
          note: "Complementary: colors on opposite ends of the wheel. Split complementary starts with a color, finds its complement, then takes the colors next to that complement. Triad is three points, tetrad is four.",
        },
        {
          layout: "figure",
          src: "img/w2/color/w3-simultaneous-contrast.jpg",
          caption: "Simultaneous contrast: the same orange, twice",
          note: "Color is always seen in relation to what surrounds it. A dark color next to a light one makes both look brighter. Warmer colors look warmer next to cool ones. Here, both oranges are the same color, the white and black around them just change how we read it.",
        },
        {
          layout: "gallery",
          heading: "What does red mean?",
          items: [
            { src: "img/w2/color/w3-meaning-red-1.jpg" },
            { src: "img/w2/color/w3-meaning-red-2.jpg" },
            { src: "img/w2/color/w3-meaning-red-3.jpg" },
          ],
          note: "Hot, fire, danger, anger. Also love, passion, importance. Red is scientifically proven to raise your heart rate and blood pressure, and it's the hardest color to execute well but the most memorable.",
        },
        {
          layout: "gallery",
          heading: "What does yellow mean?",
          items: [
            { src: "img/w2/color/w3-meaning-yellow-1.jpg" },
            { src: "img/w2/color/w3-meaning-yellow-2.jpg" },
            { src: "img/w2/color/w3-meaning-yellow-3.jpg" },
          ],
          note: "Fun, childish, playful. It's why so many fast food chains pair red and yellow: red triggers appetite and attention, yellow brings comfort and happiness.",
        },
        {
          layout: "gallery",
          heading: "What does blue mean?",
          items: [
            { src: "img/w2/color/w3-meaning-blue-1.jpg" },
            { src: "img/w2/color/w3-meaning-blue-2.jpg" },
            { src: "img/w2/color/w3-meaning-blue-3.jpg" },
          ],
          note: "A stable color, and the most common in logo design because of its neutrality. Dark blues read reliable, light blues read friendly. In Western culture it's also associated with sadness.",
        },
        {
          layout: "figure",
          src: "img/w2/color/w3-brand-swap-cocapepsi.jpg",
          caption: "Swap the colors, and it looks wrong",
          note: "These brands have successfully represented themselves with iconic colors.",
        },
        {
          layout: "figure",
          src: "img/w2/color/w3-brand-swap-2.jpg",
          note: "More inverted color examples for logos.",
        },
        {
          layout: "figure",
          src: "img/w2/color/w3-brand-swap-3.jpg",
          note: "Tiffany blue, Valentino pink, Cartier red.",
        },
        {
          layout: "statement",
          text: "Isoluminance",
          sub: "When colors are matched so carefully in brightness that only the color itself does the work, not the light.",
          note: "Uniform light intensity, differentiated only by color, not brightness. Technically possible in design, but less accessible: eye-strain colors.",
        },
        { layout: "statement", text: "This is hard to read", bg: "#FF00FF", fg: "#00FF00" },
        { layout: "statement", text: "This is also hard to read", bg: "#674EA7", fg: "#3D85C6" },
        { layout: "statement", text: "Don’t even bother", bg: "#00FFFF", fg: "#FFFF00" },
        {
          layout: "figure",
          src: "img/w2/color/w3-contrast-example.jpg",
          caption: "Contrast",
          note: "A great difference between two things, here two juxtaposed colors with a noticeable difference. Greenish blue against gray makes the blue stand out.",
        },
        {
          layout: "figure",
          src: "img/w2/color/w3-balance-example.jpg",
          caption: "Balance",
          note: "A balanced arrangement needs a dominant color temperature, so a subordinate color can stand out against it. Too many colors clashing, like here, means nothing stands out: distracting, hard to read, not accessible.",
        },
        {
          layout: "figure",
          src: "img/w2/color/w3-legibility-example.jpg",
          caption: "Legibility",
          note: "The degree to which something is easy to read, how individual characters can be told apart.",
        },
        {
          layout: "points",
          heading: "Resources for practice",
          points: ["Coolors: coolors.co", "Adobe Color", "Color game: color.method.ac"],
          note: "Coolors: a color palette generator, lock colors you like and hit space bar to cycle the rest. Adobe Color: build and share color themes. The color game: use your cursor to match a given color.",
        },
        { layout: "section", text: "Typography", num: "04" },
        /* From here down: transcribed from Julia and Pat's "Week Four:
           Typography" slide deck, the same way the Color section was. One
           real departure: this lecture's whole point on a few slides is what
           a typeface actually looks like, so those points carry a `font`
           (see the SLIDE CHEATSHEET) to render in the real typeface rather
           than describing it. Everywhere else, including the transition
           statements like "Type sends us signals," uses the site's own type,
           the same as every other slide on the site. */
        { layout: "statement", text: "Why type matters." },
        {
          layout: "points",
          heading: "Which do you believe?",
          points: [
            { text: "The driving distance between Berkeley and Embarcadero in SF is 10 miles (Baskerville)", font: "Baskervville" },
            { text: "The driving distance between Berkeley and Embarcadero in SF is 11.5 miles (Georgia)", font: "Georgia" },
            { text: "The driving distance between Berkeley and Embarcadero in SF is 12.6 miles (Helvetica)", font: "Helvetica Neue" },
            { text: "The driving distance between Berkeley and Embarcadero in SF is 13 miles (Comic Sans)", font: "Comic Sans MS" },
            { text: "The driving distance between Berkeley and Embarcadero in SF is 16 miles (Trebuchet)", font: "Trebuchet MS" },
            { text: "The driving distance between Berkeley and Embarcadero in SF is 20 miles (Arial)", font: "Arial" },
          ],
          note: "Which statement do you believe the most? The “correct” one is Helvetica. Different fonts can evoke different emotions, trust, and associations: Baskerville feels more professional, closer to a newspaper. Comic Sans feels goofy. Serif text tends to read as more academic.",
        },
        {
          layout: "points",
          heading: "Type + Truth",
          points: ["Can your typographical choices affect your grades?"],
          note: "Writing essays in different fonts: does it change the grade?",
        },
        {
          layout: "gallery",
          heading: "The average grade, by font",
          items: [
            { src: "img/w2/typography/w4-grades-bar-1.jpg", label: "1" },
            { src: "img/w2/typography/w4-grades-bar-2.jpg", label: "2" },
            { src: "img/w2/typography/w4-grades-bar-3.jpg", label: "3" },
          ],
          note: "Trebuchet looks like something off a blog rather than an academic journal. Nowadays our essays are, by default, in Times New Roman. Baskerville still retains that academic feel, but feels a bit more elevated.",
        },
        { layout: "statement", text: "Type sends us signals." },
        {
          layout: "gallery",
          heading: "What messages should I trust?",
          items: [
            { src: "img/w2/typography/w4-trust-logo-1.jpg" },
            { src: "img/w2/typography/w4-trust-logo-2.jpg" },
            { src: "img/w2/typography/w4-trust-logo-3.jpg" },
            { src: "img/w2/typography/w4-trust-logo-4.jpg" },
            { src: "img/w2/typography/w4-trust-logo-5.jpg" },
            { src: "img/w2/typography/w4-trust-logo-6.jpg" },
          ],
          note: "Top row: professional, well-established, long-standing news sources. Bottom row: some are just as established, but the logo sets a different tone, more entertainment than news.",
        },
        {
          layout: "gallery",
          heading: "What kind of product am I buying?",
          items: [
            { src: "img/w2/typography/w4-product-tiffany.jpg" },
            { src: "img/w2/typography/w4-product-mcdonalds.jpg" },
          ],
          note: "Swapping the logos of well-established brands looks weird. Tiffany & Co. is known for elegance, hence serifs, a classic look. McDonald's with serifs would read as fine dining rather than fast food. Type sets expectations for what you're buying.",
        },
        {
          layout: "gallery",
          heading: "How should I feel?",
          items: [
            { src: "img/w2/typography/w4-feeling-1.jpg" },
            { src: "img/w2/typography/w4-feeling-2.jpg" },
            { src: "img/w2/typography/w4-feeling-3.jpg" },
            { src: "img/w2/typography/w4-feeling-4.jpg" },
          ],
          caption: "Glyphworld, Leah Maldonado",
          note: "Leah Maldonado makes expressionist type design to express emotion, fonts that correspond to different traits, like an alignment chart.",
        },
        {
          layout: "points",
          heading: "Agenda",
          points: ["Anatomy of typography", "Typeface selection", "Typographic layout"],
        },
        { layout: "statement", text: "Anatomy of Typography." },
        {
          layout: "points",
          heading: "Typeface vs. Font",
          points: ["Typeface: font family of the same design.", "Font: a specific flavor of a typeface."],
        },
        { layout: "figure", src: "img/w2/typography/w4-anatomy-diagram.jpg" },
        {
          layout: "points",
          heading: "Character vs. Glyph",
          points: [
            "Character: symbol representing a letter, number, or punctuation mark.",
            "Glyph: specific shape, design, representation of a character.",
          ],
          note: "The character “a” can be represented by many glyphs, set in different typefaces.",
        },
        {
          layout: "points",
          heading: "Characters",
          points: ["A: Letter", "5: Number", "!: Punctuation"],
        },
        { layout: "figure", src: "img/w2/typography/w4-glyphs-a.jpg", caption: "Glyphs of character “a”" },
        {
          layout: "points",
          heading: "Measuring Fonts",
          points: ["Point size: distance from the lowest to highest point of the text.", "Point: a unit of measurement. 72pt = 1 inch."],
        },
        {
          layout: "points",
          heading: "Balance in Font",
          points: ["Stress and stroke create contrast.", "Optical balance beats mathematical balance."],
          note: "The variation in thickness of a letter's stroke is like pressure. What you see is different from the actual mathematical ratio.",
        },
        {
          layout: "exercise",
          heading: "Kerning Game",
          prompt: "type.method.ac: a letter-spacing game. It names a font, and you move the letters until they look evenly spaced. Trains your eye to space letters individually.",
          time: "5 min",
        },
        {
          layout: "points",
          heading: "Typeface Classifications",
          points: [
            { text: "Serif Typefaces (Old Style, Transitional, Modern, Slab)", font: "Times New Roman" },
            { text: "Sans Serif Typefaces (Grotesque, Neo-Grotesque, Humanist, Geometric)", font: "Comic Sans MS" },
            { text: "Display Typefaces (Script, Blackletter, Inline, Relief, Experimental)", font: "Impact" },
          ],
        },
        { layout: "statement", text: "Typeface selection." },
        {
          layout: "points",
          heading: "Pair by difference",
          points: ["Use contrast to emphasize hierarchy and create visual interest.", "Vary font “volume” to create balance."],
          note: "We often use fonts from the same family, but pairing different fonts is normal too.",
        },
        {
          layout: "gallery",
          heading: "Pairing font by difference",
          items: [
            { src: "img/w2/typography/w4-pair-diff-1.jpg", label: "(a) Helvetica, (b) Univers" },
            { src: "img/w2/typography/w4-pair-diff-2.jpg", label: "(a) Clarendon, (b) Rockwell" },
            { src: "img/w2/typography/w4-pair-diff-3.jpg", label: "(a) Clarendon, (b) Garamond" },
          ],
          note: "The first two pair fonts from the same category. The last pairs fonts from different categories: Clarendon is a slab serif, Garamond is an old serif font from the 16th century.",
        },
        {
          layout: "points",
          heading: "Pair by family",
          points: ["Guaranteed harmony between elements.", "Create hierarchy using font variations.", "Don’t stretch or distort the fonts."],
          note: "An easy way to pair fonts: stay cohesive by family.",
        },
        {
          layout: "gallery",
          heading: "Pairing font by family",
          items: [
            { src: "img/w2/typography/w4-pair-family-1.jpg" },
            { src: "img/w2/typography/w4-pair-family-2.jpg" },
          ],
          caption: "Chivo font family",
          note: "These slides are an example: Chivo for large bodies of text, Chivo Bold for headlines.",
        },
        {
          layout: "points",
          heading: "Pair by similarity",
          points: ["Closely analyze fonts next to each other at the same point size.", "Use font variants to create contrast.", "Be intentional with the function of each typeface."],
          note: "Pair fonts with similar styles. Different typeface, similar size.",
        },
        {
          layout: "gallery",
          heading: "Pairing font by similarity",
          items: [
            { src: "img/w2/typography/w4-pair-sim-1.jpg", label: "(a) Helvetica, (b) Univers" },
            { src: "img/w2/typography/w4-pair-sim-2.jpg", label: "(top) Helvetica, (bottom) Univers" },
          ],
          note: "Different families that appear similar work well together. The main difference between Helvetica and Univers is the spacing and width.",
        },
        {
          layout: "figure",
          src: "img/w2/typography/w4-pair-sim-magazine.jpg",
          caption: "Making Helvetica and Univers work",
          note: "Both are sans serif, and stylistically very similar.",
        },
        {
          layout: "statement",
          text: "Pairing is about balancing similarity and difference.",
          note: "Even with these examples, don't be afraid to explore other methods.",
        },
        { layout: "statement", text: "Type + layout." },
        {
          layout: "points",
          heading: "Using the Grid",
          points: ["Guides content placement and line breaks.", "Grids can aid accessibility.", "Don’t be afraid to break the grid and experiment!"],
        },
        {
          layout: "gallery",
          heading: "Grid Terminology",
          items: [
            { src: "img/w2/typography/w4-grid-format.jpg", label: "Format" },
            { src: "img/w2/typography/w4-grid-margins.jpg", label: "Margins" },
          ],
          note: "The format is sectioned into four-sided polygons, separated by lines. The margins are the boundaries of the grid.",
        },
        {
          layout: "gallery",
          heading: "Grid Terminology",
          items: [
            { src: "img/w2/typography/w4-grid-gutters.jpg", label: "Gutters" },
            { src: "img/w2/typography/w4-grid-flowlines.jpg", label: "Flowlines / baselines" },
          ],
          note: "Gutters are the space between columns and rows. Flowlines and baselines are horizontal lines that break the space into bands, guiding the eye and imposing a start and stop.",
        },
        {
          layout: "gallery",
          heading: "Grid Types",
          items: [
            { src: "img/w2/typography/w4-grid-multicolumn.jpg", label: "Multi-column grid" },
            { src: "img/w2/typography/w4-grid-modular.jpg", label: "Modular grid" },
          ],
        },
        {
          layout: "gallery",
          heading: "Swiss Typography",
          items: [
            { src: "img/w2/typography/w4-swiss-1.jpg" },
            { src: "img/w2/typography/w4-swiss-2.jpg" },
            { src: "img/w2/typography/w4-swiss-3.jpg" },
          ],
          note: "Swiss poster designs, following modular grid guidelines.",
        },
        {
          layout: "gallery",
          heading: "Grid Types",
          items: [
            { src: "img/w2/typography/w4-grid-other-1.jpg" },
            { src: "img/w2/typography/w4-grid-other-2.jpg" },
          ],
          note: "More types of grids that don't follow the conventional patterns.",
        },
        {
          layout: "gallery",
          heading: "Using an Axis",
          items: [
            { src: "img/w2/typography/w4-axis-1.jpg" },
            { src: "img/w2/typography/w4-axis-2.jpg" },
            { src: "img/w2/typography/w4-axis-3.jpg" },
          ],
          note: "Grid outlines don't always run along the x-axis. Elements just need to align to the central axis, no matter which way it turns.",
        },
        {
          layout: "gallery",
          heading: "Radial System",
          items: [
            { src: "img/w2/typography/w4-radial-1.jpg" },
            { src: "img/w2/typography/w4-radial-2.jpg" },
          ],
          note: "Follows a circular topology: elements revolve around a center point, like planets around the sun.",
        },
        {
          layout: "gallery",
          heading: "“Breaking” the grid",
          items: [
            { src: "img/w2/typography/w4-break-grid-1.jpg" },
            { src: "img/w2/typography/w4-break-grid-2.jpg" },
            { src: "img/w2/typography/w4-break-grid-3.jpg" },
          ],
          note: "Breaking the rules is actually harder, because you need to know the rules before you can break them.",
        },
        {
          layout: "points",
          heading: "Structural Typography",
          points: ["Form of type informs the grid.", "Abstracting type + typographic color.", "Type to reinforce imagery."],
        },
        {
          layout: "gallery",
          items: [
            { src: "img/w2/typography/w4-structural-1.jpg" },
            { src: "img/w2/typography/w4-structural-2.jpg" },
          ],
          note: "The text is perfectly aligned with the visual illustration, the question mark guides the text.",
        },
        {
          layout: "gallery",
          items: [
            { src: "img/w2/typography/w4-contrast-1.jpg" },
            { src: "img/w2/typography/w4-contrast-2.jpg" },
          ],
          note: "Blocked-out shapes with visual contrast, thick and thin fonts. The most important info is bolded, easier for the eye to catch.",
        },
        {
          layout: "points",
          heading: "Manipulating Typography",
          points: [
            "Play with color, transparency, texture, material, image masking.",
            "Play with line art, outline, 3D forms.",
            "Play with overlap, geometric shape, unique containers.",
          ],
          note: "Most designers manipulate typography to make their branding distinguishable. The following slides show different ways to manipulate type.",
        },
        {
          layout: "gallery",
          heading: "Staircase",
          items: [
            { src: "img/w2/typography/w4-staircase-1.jpg" },
            { src: "img/w2/typography/w4-staircase-2.jpg" },
            { src: "img/w2/typography/w4-staircase-3.jpg" },
          ],
          note: "A diagonal arrangement of type, reminiscent of stairs going up or down across the format.",
        },
        {
          layout: "gallery",
          heading: "Letterspace",
          items: [
            { src: "img/w2/typography/w4-letterspace-1.jpg" },
            { src: "img/w2/typography/w4-letterspace-2.jpg" },
            { src: "img/w2/typography/w4-letterspace-3.jpg" },
          ],
          note: "Words divided into individual letters or syllables, arranged randomly, and still legible after moving the letters around.",
        },
        {
          layout: "gallery",
          heading: "Repetition",
          items: [
            { src: "img/w2/typography/w4-repetition-1.jpg" },
            { src: "img/w2/typography/w4-repetition-2.jpg" },
          ],
          note: "Repetition puts emphasis on certain words.",
        },
        {
          layout: "gallery",
          heading: "Type on path",
          items: [
            { src: "img/w2/typography/w4-typeonpath-1.jpg" },
            { src: "img/w2/typography/w4-typeonpath-2.jpg" },
            { src: "img/w2/typography/w4-typeonpath-3.jpg" },
          ],
          note: "Playful and fun to look at.",
        },
        {
          layout: "gallery",
          heading: "Hyphens",
          items: [
            { src: "img/w2/typography/w4-hyphens-1.jpg" },
            { src: "img/w2/typography/w4-hyphens-2.jpg" },
            { src: "img/w2/typography/w4-hyphens-3.jpg" },
          ],
          note: "Words divided across two or more lines, sometimes to fit the format, sometimes for no particular reason. A fun, intentional-looking way to fix a word that doesn't fit on one line.",
        },
        {
          layout: "exercise",
          heading: "In-Class Challenge",
          prompt: "Illustrating an artist tag or signature! Get in groups of 2–3, make up an artist group name, and create an artist tag or signature.",
        },
        {
          layout: "gallery",
          heading: "In-Class Challenge examples",
          items: [
            { src: "img/w2/typography/w4-challenge-example-1.jpg" },
            { src: "img/w2/typography/w4-challenge-example-2.jpg" },
            { src: "img/w2/typography/w4-challenge-example-3.jpg" },
            { src: "img/w2/typography/w4-challenge-example-4.jpg" },
          ],
        },
        {
          layout: "points",
          heading: "Resources",
          points: ["dafont.com", "fontspace.com", "Adobe Fonts"],
          note: "I use dafont.com all the time, especially when I have a reference photo and want to manipulate the text to make it my own.",
        },

        { layout: "section", text: "Homework", num: "05" },
        { layout: "assignment" },
        {
          layout: "gallery",
          heading: "Example: a poster redesign",
          items: [
            { src: "img/w2/examples/poster-redesign-before.jpg", label: "Initial Design" },
            { src: "img/w2/examples/poster-redesign-after-1.jpg", label: "Redesign" },
            { src: "img/w2/examples/poster-redesign-after-2.jpg", label: "Redesign" },
          ],
        },
        {
          layout: "gallery",
          heading: "Example: a UI redesign",
          items: [
            { src: "img/w2/examples/ui-redesign-before.jpg", label: "Initial Design" },
            { src: "img/w2/examples/ui-redesign-after.jpg", label: "Redesign" },
          ],
        },
      ],
    },

    {
      week: 3,
      date: "Oct 1",
      title: "Project 1 and critique",
      status: "published",
      summary: "",
      agenda: [
        "Critique of last week's redesigns",
        "Problem statement to design statement",
        "The job in 2026",
        "Example: Reels AI",
        "Find your group",
        "In class: a problem you have noticed",
        "Project 1, deliverables, and this week\u0027s write-up",
      ],
      readings: [
        {
          title: "Problem Statements in UX Discovery",
          author: "Maria Rosala, Nielsen Norman Group",
          kind: "Post",
          url: "https://www.nngroup.com/articles/problem-statements/",
          note: "Short. Read it before you write your problem statement. The rule that matters: a problem statement does not contain a solution.",
        },
        {
          title: "Design role requirements are evolving: the 2026 design job description",
          author: "Ioana Teleanu",
          kind: "Post",
          url: "https://aigoodies.beehiiv.com/p/design-job-requirements-2026",
          note: "Where the 2026 slides come from. Real job posts, read closely. Worth it even if you are not job hunting.",
        },
        {
          title: "Are You Solving the Right Problems?",
          author: "Thomas Wedell-Wedellsborg",
          kind: "Essay",
          optional: true,
          url: "https://hbr.org/2017/01/are-you-solving-the-right-problems",
          note: "Optional. On how often the problem you were handed is the wrong one.",
        },
      ],
      /* `dueDate` stays empty until the week is published, because apps.js puts
         any week carrying a dueDate onto the Calendar whether or not the week
         is a draft. Set it to "2026-10-07" with the other publish switches. */
      assignment: {
        title: "Scope and write-up",
        due: "Wed Oct 7, 11:59pm",
        dueDate: "2026-10-07",
        body: "As a group: the software you picked, the scope of what you are taking on, what you are interested in solving, and your design statement.",
        deliverable: "One write-up per group, every name on it.",
      },
      materials: [],
      /* ------------------------------------------------------------------
         Order: critique, teach, example, groups, project.

         Slides carry labels only. The explaining lives in the notes and in
         the person at the front.

         Worked example is Julia's Reels AI case study, which is this
         assignment done once already. Stills pulled from the demo videos on
         julialius.com, her own work. The 2026 section is from Ioana
         Teleanu's survey of real job postings, May 2026. Credits in
         img/w3/_credits.json.
         ------------------------------------------------------------------ */
      slides: [
        { layout: "title" },

        /* ========== 01 CRITIQUE ========== */
        { layout: "section", text: "Critique", num: "01" },
        {
          layout: "exercise",
          heading: "Critique",
          prompt: "Everyone says something about at least one that isn't theirs.",
          time: "45 min",
        },

        {
          layout: "points",
          heading: "Ask about each one",
          points: [
            "What is it getting someone to do?",
            "What did the original get wrong?",
            "Which change does the most work?",
            "What would you try next?",
          ],
        },
        {
          layout: "statement",
          text: "Decisions, not taste.",
          sub: "“The colour makes the date hard to find,” not “I don't like the colour.”",
        },
        /* Student submissions from "Recommunicate a bad design". Numbered
           rather than named, the same way Week 2 handled the nametags,
           because this repo is public. No headings and no notes on purpose:
           this is a live critique, and labelling it gives the answer away.
           Click any one to blow it up. */
        { layout: "gallery", items: [{ src: "img/w3/critique/critique-01.jpg" }] },
        { layout: "gallery", items: [{ src: "img/w3/critique/critique-02.jpg" }] },
        { layout: "gallery", items: [{ src: "img/w3/critique/critique-03.jpg" }] },
        { layout: "gallery", items: [{ src: "img/w3/critique/critique-04.jpg" }] },
        { layout: "gallery", items: [{ src: "img/w3/critique/critique-05.jpg" }] },
        {
          layout: "gallery",
          items: [
            { src: "img/w3/critique/critique-06.jpg", label: "Original" },
            { src: "img/w3/critique/critique-07.jpg", label: "Redesign" },
          ],
        },
        /* ========== 02 FRAMING ========== */
        { layout: "section", text: "Problem to design statement", num: "02" },
        {
          layout: "two",
          heading: "Two ways it goes wrong",
          left: { label: "A complaint", body: "“Instagram is bad at saving things.”" },
          right: { label: "A solution in disguise", body: "“Add a summarise button.”" },
        },
        {
          layout: "statement",
          text: "A problem statement does not contain a solution.",
          sub: "Nielsen Norman Group",
        },
        {
          layout: "points",
          heading: "A problem statement has three parts",
          points: [
            "Who, specifically.",
            "What they are trying to do.",
            "Why it is hard.",
          ],
        },
        {
          layout: "statement",
          text: "[User] needs a way to [need] because [insight].",
        },
        {
          layout: "statement",
          text: "Worked example: a delivery app.",
          sub: "The problem is people are hungry.",
        },
        {
          layout: "two",
          heading: "Same problem, two ways of saying it",
          left: { label: "How the business says it", body: "Orders drop off after 9pm.\nCart abandonment is up." },
          right: { label: "How a designer says it", body: "Someone opens the app hungry and closes it without ordering." },
        },
        {
          layout: "points",
          heading: "Break it down",
          points: [
            "Who: hungry at 9pm, alone, tired.",
            "What they want: to eat soon.",
            "Why it is hard: 400 restaurants and no way to choose.",
          ],
        },
        {
          layout: "two",
          heading: "The third blank does the work",
          left: { label: "Weak", body: "A hungry person needs a way to order food.\n\nTrue of everyone. Tells you nothing." },
          right: { label: "Stronger", body: "Someone hungry at 9pm needs to decide in under a minute, because the longer they scroll the more likely they give up and eat cereal." },
        },
        {
          layout: "two",
          heading: "Then turn it into a design statement",
          left: { label: "Problem statement", body: "Describes what is wrong.\nEnds in a full stop." },
          right: { label: "Design statement", body: "“How might we help someone decide what to eat before they lose patience?”\nEnds in a question you can answer." },
        },
        {
          layout: "two",
          heading: "How each one goes at it",
          left: { label: "Product manager", body: "Pull the funnel.\nWhere do people drop off?\nSegment by time of day.\nA/B test the home screen." },
          right: { label: "Designer", body: "Watch five people order at 9pm.\nFind the moment they give up.\nScope the problem to that moment." },
        },
        {
          layout: "two",
          heading: "What each one gives you",
          left: { label: "The data", body: "62% leave on the restaurant list.\n\nTells you where. Not why." },
          right: { label: "Watching someone", body: "They open it, scroll, close it, open it again.\n\nTells you why. Not how often." },
        },
        {
          layout: "points",
          heading: "Use both",
          points: [
            "Data finds where it happens.",
            "Watching finds why.",
            "You need the why before you can design anything.",
          ],
        },
        {
          layout: "points",
          heading: "Scope it",
          points: [
            "Too broad: redesign food delivery.",
            "Too narrow: add a surprise me button.",
            "About right: help someone decide what to eat quickly.",
          ],
        },

        /* ========== 03 THE JOB ========== */
        { layout: "section", text: "The job in 2026", num: "03" },
        {
          layout: "quote",
          quote: "A product designer can always be a product manager.",
          attribution: "Julia Liu",
        },
        {
          layout: "points",
          heading: "What that means here",
          points: [
            "You pick what to build.",
            "You defend why.",
            "You ship it.",
          ],
        },
        {
          layout: "points",
          heading: "What companies ask for in 2026",
          points: [
            "Anthropic, Vercel: prototype in HTML, CSS, JS.",
            "Cursor, Linear: iterate in code.",
            "Notion: prototype against real models.",
            "Stripe, Perplexity: designers ship production code.",
          ],
        },
        {
          layout: "chart",
          heading: "Job postings since early 2022",
          bars: [
            { label: "UX research", value: 71, display: "-71%", accent: true },
            { label: "UX design", value: 70, display: "-70%", accent: true },
          ],
          caption: "Ioana Teleanu, 2026. Researchers were laid off at roughly three times the rate of designers.",
        },
        {
          layout: "statement",
          text: "Research is part of the design job now.",
        },
        {
          layout: "points",
          heading: "So on this project",
          points: [
            "You choose the problem.",
            "You build the thing.",
            "You present the reasoning.",
          ],
        },

        /* ========== 04 EXAMPLE ========== */
        /* The finished case study, live in a window rather than screenshotted.
           Scroll it during class. The sections down its left side are the same
           nine parts the project asks for. */
        { layout: "section", text: "Example", num: "04" },
        {
          layout: "site",
          heading: "A feature added to Instagram",
          label: "Reels AI",
          src: "https://www.julialius.com/case-study-6.html#overview",
          body: "Scroll it. Watch the side nav: those sections are what your page needs.",
        },
        {
          layout: "points",
          heading: "What to look at while we scroll",
          points: [
            "Role, timeline, team, skills at the top.",
            "The user journey, drawn, not described.",
            "Competitive analysis, with the gap marked.",
            "Prototypes playing, not screenshotted.",
            "Tradeoffs, benefits against risks.",
          ],
        },
        {
          layout: "two",
          heading: "Every feature has a cost",
          left: { label: "Gives", body: "Saves time.\nPulls the recipe out.\nRuns on tap." },
          right: { label: "Costs", body: "You consume more.\nContext flattens.\nIt reads your messages." },
        },

        /* ========== 05 GROUPS ========== */
        { layout: "section", text: "Find your group", num: "05" },
        {
          layout: "visual",
          side: "right",
          heading: "Groups of 3 to 5",
          body: "Same group until the end of October.",
          points: [
            "Match schedules first.",
            "Group chat.",
            "A weekly time you can all meet.",
          ],
          src: "img/w3/penguins.jpg",
          caption: "Penguins of Madagascar, DreamWorks Animation",
        },
        {
          layout: "exercise",
          heading: "Find your group",
          prompt: "Come back with 3 to 5 names and a way to contact each other.",
          time: "15 min",
        },

        /* ========== 06 ACTIVITY ========== */
        { layout: "section", text: "In class", num: "06" },
        {
          layout: "exercise",
          heading: "On your own",
          prompt: "Think of a problem you have in your daily life. Write down what you have noticed about it.",
          time: "10 min",
        },
        {
          layout: "points",
          heading: "Write down",
          points: [
            "When it happens.",
            "What you do instead.",
            "Who else you have seen hit it.",
            "What you have noticed about it.",
          ],
        },
        {
          layout: "statement",
          text: "No solutions.",
        },
        {
          layout: "exercise",
          heading: "In your group",
          prompt: "Read them to each other. Keep the ones more than one of you has hit.",
          time: "10 min",
        },

        /* ========== 06 PROJECT ========== */
        { layout: "section", text: "Project 1", num: "07" },
        {
          layout: "statement",
          text: "You are tasked to make a software or app better with a new feature.",
        },
        {
          layout: "points",
          heading: "Why an existing app",
          points: [
            "No company to invent first.",
            "It already has users you can talk to.",
            "It already has rules to work inside.",
          ],
        },
        {
          layout: "points",
          heading: "Things that count",
          points: [
            "An app you open every day.",
            "A university system.",
            "A tool from another class.",
            "A game, a bank app, a transit app.",
          ],
        },
        {
          layout: "two",
          heading: "Due end of October",
          left: { label: "Working prototype", body: "Figma, SwiftUI, code.\nYour feature only." },
          right: { label: "Website", body: "Motion graphics.\nNine parts." },
        },
        {
          layout: "statement",
          text: "Website, not a deck.",
          sub: "Video of the prototype running on the page.",
        },
        {
          layout: "points",
          heading: "Nine parts, in this order",
          points: [
            "Overview",
            "Solution",
            "Core flows",
            "Research",
            "Explorations",
            "Prototyping and testing",
            "Design decisions",
            "Constraints",
            "Reflections",
          ],
        },
        {
          layout: "columns",
          heading: "What you made",
          items: [
            { label: "Overview", body: "The software, the problem, the feature. Under 100 words.", list: ["Reels AI: content piles up, summarise it inline"] },
            { label: "Solution", body: "The feature.", list: ["Video, not static screens"] },
            { label: "Core flows", body: "Two or three paths through it.", list: ["Friend sends a reel, you are busy, you come back"] },
          ],
        },
        {
          layout: "columns",
          heading: "How you got there",
          items: [
            { label: "Research", body: "Who you talked to.", list: ["Quote them", "Say what surprised you"] },
            { label: "Explorations", body: "Versions you dropped.", list: ["Include the dead ends"] },
            { label: "Prototyping and testing", body: "What broke.", list: ["And what you changed"] },
          ],
        },
        {
          layout: "columns",
          heading: "Why it looks like this",
          items: [
            { label: "Design decisions", body: "The three or four that mattered.", list: ["Each with the option you turned down"] },
            { label: "Constraints", body: "Time, access, skill, scope.", list: ["Reels AI: solo, one month, no Meta data"] },
            { label: "Reflections", body: "What you would redo.", list: ["Say where you used AI"] },
          ],
        },
        {
          layout: "two",
          heading: "Dates",
          left: { label: "Checkpoints", body: "Oct 8: problem and research.\nOct 15: explorations.\nOct 22: prototype in progress." },
          right: { label: "Due", body: "Thu Oct 29, in class.\nPrototype running.\nPage live.\nEvery group presents." },
        },
        {
          layout: "points",
          heading: "Graded on",
          points: [
            "Evidence for the problem.",
            "Reasons behind the decisions.",
            "Prototype works.",
            "Page is honest about what went wrong.",
          ],
        },

        /* ========== 07 THIS WEEK ========== */
        { layout: "section", text: "This week", num: "08" },
        { layout: "assignment" },
        {
          layout: "points",
          heading: "The write-up has four parts",
          points: [
            "The software you picked.",
            "The scope of what you are taking on.",
            "What you are interested in solving.",
            "Your design statement.",
          ],
        },
      ],
    },

    {
      week: 4,
      date: "Oct 8",
      title: "Research and synthesis",
      status: "published",
      background: "img/w4/pastel-blur-background.jpg",
      summary: "",
      agenda: [
        "Critique of your design statements",
        "Why research",
        "Choosing a method",
        "Interviews",
        "Surveys",
        "Competitive analysis",
        "Usability testing",
        "Some numbers",
        "Synthesis: affinity maps, personas, journeys, quotes",
        "Group work on the research phase",
      ],
      readings: [
        {
          title: "When to Use Which User-Experience Research Methods",
          author: "Christian Rohrer, Nielsen Norman Group",
          kind: "Post",
          url: "https://www.nngroup.com/articles/which-ux-research-methods/",
          note: "The landscape chart from class, explained. Read it before you pick your methods.",
        },
        {
          title: "The Mom Test",
          author: "Rob Fitzpatrick",
          kind: "Book chapter",
          url: "https://www.momtestbook.com/",
          note: "Chapter 1 only. Why everyone lies to you about your idea, and the three rules for asking questions they can't lie about.",
        },
        {
          title: "Journey Mapping 101",
          author: "Sarah Gibbons, Nielsen Norman Group",
          kind: "Post",
          url: "https://www.nngroup.com/articles/journey-mapping-101/",
          note: "The five parts of a journey map, with the Jumping Jamie example from class.",
        },
        {
          title: "Why You Only Need to Test with 5 Users",
          author: "Jakob Nielsen, Nielsen Norman Group",
          kind: "Post",
          optional: true,
          url: "https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/",
          note: "Optional. Where the curve comes from, and why three small tests beat one big one.",
        },
        {
          title: "Design Thinking Bootleg",
          author: "Stanford d.school",
          kind: "Book chapter",
          optional: true,
          url: "https://dschool.stanford.edu/resources/design-thinking-bootleg",
          note: "Optional. A deck of method cards. Interview for Empathy, Extreme Users and Story Share-and-Capture are the ones for this week.",
        },
      ],
      assignment: {
        title: "Research plan",
        due: "Wed Oct 14, 11:59pm",
        dueDate: "2026-10-14",
        body: "As a group: brainstorm your feature idea, revise your design statement, pick the research methods you will use and why, and draft your interview and survey questions.",
        deliverable: "One research plan per group, every name on it.",
      },
      materials: [],
      /* ------------------------------------------------------------------
         Order: critique, teach, group work. Same shape as Week 3.

         The worked example all the way through is Week 3's delivery app,
         the person hungry at 9pm, so students watch one problem go through
         every method. The example interview answers, clusters, persona and
         journey are made up for teaching and are labelled as examples.

         Sources, with wording kept where a slide quotes them:
         - Stanford d.school, Design Thinking Bootleg (2018): interview prep,
           Interview for Empathy, Extreme Users, Story Share-and-Capture,
           the 2x2 matrix.
         - Rob Fitzpatrick, The Mom Test: the three rules, bad data.
         - Nielsen Norman Group: Rohrer's research methods landscape;
           survey best practices; leading questions; competitive usability
           evaluations; Nielsen on thinking aloud and on testing with five
           users; task scenarios; affinity diagramming; empathy mapping;
           personas; Journey Mapping 101.
         - Pew Research Center, Writing Survey Questions: the 2008 open
           versus closed question.
         - Jeff Sauro, MeasuringU: SUS, average 68 across 500 studies.
         Image credits in img/w4/_credits.json.
         ------------------------------------------------------------------ */
      slides: [
        { layout: "title" },

        /* ========== 01 CRITIQUE ========== */
        { layout: "section", text: "Critique", num: "01" },
        {
          layout: "points",
          heading: "Ask about each one",
          points: [
            "Who is it for, specifically?",
            "Is there a solution hiding in it?",
            "Is the scope about right?",
            "What would you need to find out first?",
          ],
        },
        /* This week's submissions, typed in word for word from the groups'
           write-ups, including their punctuation. Unnamed, as in Weeks 2
           and 3, because this repo is public, and no headings, so the
           critique is not steered. */
        {
          layout: "columns",
          items: [
            { label: "Software", body: "Weather app." },
            { label: "Scope", body: "Help people decide what to wear that day based on reported weather/temperature by suggesting appropriate clothing." },
            { label: "We are interested in solving", body: "wasting time in the morning deciding what to wear, fluctuating temperatures complicating outfit choices" },
            { label: "Design statement", body: "“How might we help people quickly choose outfits that align with personalized temperature preferences/comfort according to the weather temperature data?”" },
          ],
        },
        {
          layout: "columns",
          items: [
            { label: "The software we picked.", list: ["bCourses"] },
            { label: "The scope of what we are taking on.", list: ["Experience of how students keep track of their grades, important deadlines and updates"] },
            {
              label: "What we are interested in solving.",
              list: [
                "Redesigning the website to be better suited for student life/access",
                "Redesigning bCourses/canvas so people don’t need to download BetterCampus to find more templates/different formats for their canvas homepage",
                "Grade tracking and accessibility redesign",
                "Due date change tracking, seeing what assignments are due (e.g 24 hour email notification)",
                "Rearrange the sidebar to be better for daily usage",
              ],
            },
            { label: "Our design statement.", list: ["How might we help Berkeley students manage their deadlines and important course changes across all classes with confidence. Generally making bCourses to be more personalized, accessible and organized for students."] },
          ],
        },
        {
          layout: "columns",
          items: [
            { label: "Software", body: "Instagram" },
            { label: "HMW", body: "How might we help users personalize the stories they share?" },
            { label: "Problem", body: "When sharing Instagram stories/posts, you want to share to a specific group of people. Right now, Instagram only has two options: Close Friends and Followers. If you want to share something to a specific group, you need to constantly update the Close Friends list." },
            { label: "Solution", body: "Multiple Private sharing groups that you can customize yourself with labels. That way individuals can choose who they want to share their posts with." },
          ],
        },

        /* ========== 02 WHY RESEARCH ========== */
        { layout: "section", text: "Why research", num: "02" },
        {
          layout: "statement",
          text: "You are not the user.",
          sub: "Nielsen Norman Group",
        },
        {
          layout: "two",
          heading: "Where you are",
          left: { label: "Last week", body: "A design statement.\nWritten from what you noticed." },
          right: { label: "This week", body: "Find out if it is true." },
        },
        {
          layout: "points",
          heading: "Research answers three questions",
          points: [
            "Is the problem real?",
            "Who has it, and when?",
            "What do they do about it now?",
          ],
        },
        {
          layout: "statement",
          text: "Research is where the third blank comes from.",
          sub: "[User] needs a way to [need] because [insight].",
        },
        {
          layout: "figure",
          src: "img/w4/double-diamond.jpg",
          caption: "The double diamond, after the UK Design Council",
          tap: "\u{1F4CD} this week: Discover and Define",
        },

        /* ========== 03 CHOOSING A METHOD ========== */
        { layout: "section", text: "Choosing a method", num: "03" },
        {
          layout: "two",
          heading: "Two questions to ask about any method",
          left: { label: "Attitudinal or behavioural?", body: "What people say.\nOr what people do." },
          right: { label: "Qualitative or quantitative?", body: "Why, and how to fix it.\nOr how many, and how much." },
        },
        {
          layout: "figure",
          src: "img/w4/research-methods-landscape.jpg",
          caption: "A Landscape of User Research Methods. Christian Rohrer, Nielsen Norman Group, 2022",
        },
        {
          layout: "points",
          heading: "Pick by what you need to know",
          points: [
            "Is it a real problem? Interview.",
            "How many people have it? Survey.",
            "What already exists? Competitive analysis.",
            "Can people use what we made? Usability test.",
          ],
        },
        {
          layout: "statement",
          text: "This week: the first three.",
          sub: "Testing comes once you have something to test.",
        },

        /* ========== 04 INTERVIEWS ========== */
        /* d.school Bootleg wording on the prep, empathy and extreme user
           slides. The Mom Test wording on its rules and bad data. */
        { layout: "section", text: "Interviews", num: "04" },
        {
          layout: "statement",
          text: "We interview to gain empathy.",
          sub: "Stanford d.school",
        },
        {
          layout: "points",
          heading: "How to prepare for an interview",
          points: [
            "Brainstorm questions.",
            "Identify and order themes.",
            "Refine questions.",
          ],
        },
        {
          layout: "points",
          heading: "How to interview for empathy",
          points: [
            "Ask why. Even when you think you know the answer.",
            "Never say “usually” when asking a question.",
            "Encourage stories.",
            "Look for inconsistencies.",
            "Pay attention to nonverbal cues.",
            "Don't be afraid of silence.",
            "Ask questions neutrally and don't suggest answers.",
          ],
        },
        {
          layout: "statement",
          text: "“Tell me about the last time you ____.”",
          sub: "Stanford d.school",
        },
        {
          layout: "points",
          heading: "The Mom Test",
          points: [
            "Talk about their life instead of your idea.",
            "Ask about specifics in the past instead of generics or opinions about the future.",
            "Talk less and listen more.",
          ],
        },
        {
          layout: "quote",
          quote: "Customer conversations are bad by default. It’s your job to fix them.",
          attribution: "Rob Fitzpatrick, The Mom Test",
        },
        {
          layout: "points",
          heading: "Why they're bad by default",
          points: [
            "Unnatural: a stranger asking how they choose dinner.",
            "Uncomfortable: nobody wants to tell you your idea is bad.",
            "Unhelpful: so they're polite, and say what you want to hear.",
            "Your job: make it feel like an ordinary conversation about their life, so you get the truth.",
          ],
        },
        {
          layout: "statement",
          text: "Example: the delivery app from last week.",
          sub: "Someone hungry at 9pm.",
        },
        /* Don't, ask instead, and why, each why backed by two sources:
           - Your idea: Nielsen, "First Rule of Usability? Don't Listen to
             Users" (NN/g), and The Mom Test, rule 1.
           - Usually: NN/g, "6 Mistakes When Crafting Interview Questions",
             mistake 2, and the d.school Bootleg.
           - Leading: NN/g, "Leading Questions", and Pew on acquiescence bias.
           - Price: Murphy, Allen, Stevens and Weatherhead (2005), "A
             Meta-Analysis of Hypothetical Bias in Stated Preference
             Valuation", Environmental and Resource Economics 30: 28 studies,
             median ratio of hypothetical to actual value 1.35. And The Mom
             Test on asking what they pay now. */
        {
          layout: "columns",
          heading: "Don't ask about your idea",
          items: [
            { label: "Don't", body: "“Would you use an app that picks dinner for you?”" },
            { label: "Ask instead", body: "“Tell me about the last time you ordered food late at night.”" },
            {
              label: "Why",
              body: "People are bad at predicting what they'll do, and they're polite. You'll hear “yes” whether or not it's true.",
              list: ["“Definitely don't believe what people predict they may do in the future.” Jakob Nielsen"],
            },
          ],
        },
        {
          layout: "columns",
          heading: "Don't ask what they usually do",
          items: [
            { label: "Don't", body: "“Do you usually order delivery?”" },
            { label: "Ask instead", body: "“When did you last order delivery? Walk me through it.”" },
            {
              label: "Why",
              body: "“Usually” gets the tidy version they believe about themselves. One real time gets what actually happened, with details you can design for.",
              list: ["“What people typically do and what they think they typically do may be different things!” Nielsen Norman Group"],
            },
          ],
        },
        {
          layout: "columns",
          heading: "Don't suggest the answer",
          items: [
            { label: "Don't", body: "“Don't you hate scrolling through restaurants?”" },
            { label: "Ask instead", body: "“How did you pick where to order from?”" },
            {
              label: "Why",
              body: "The question tells them what you want to hear, and people tend to agree. Now you can't tell their opinion from yours.",
              list: ["A leading question “includes or implies the desired answer.” Nielsen Norman Group"],
            },
          ],
        },
        {
          layout: "columns",
          heading: "Don't ask them to guess a price",
          items: [
            { label: "Don't", body: "“How much would you pay for faster delivery?”" },
            { label: "Ask instead", body: "“What did you spend on delivery last week?”" },
            {
              label: "Why",
              body: "Naming a price costs them nothing, so they guess high. Across 28 studies, the price people said was a median 1.35 times what they really paid.",
              list: ["Murphy, Allen, Stevens and Weatherhead, 2005"],
            },
          ],
        },
        {
          layout: "points",
          heading: "Price still matters. Get it from what they do",
          points: [
            "What they pay now: “What did you spend on food this week?”",
            "What they do to avoid paying: walking to the dining hall to skip a $6 fee.",
            "Later, a real commitment beats a guess: a pre-order, a sign-up, a waitlist.",
          ],
        },
        /* The three types and the three fixes ("deflecting compliments,
           anchoring fluff, and digging beneath ideas") are The Mom Test's,
           chapter 2. The example lines are written for the delivery app. */
        {
          layout: "columns",
          heading: "Three kinds of bad data",
          items: [
            {
              label: "Compliments",
              body: "They like your idea. It feels good, and it tells you nothing.",
              list: ["“That sounds so cool.”", "Fix: deflect it, and go back to their life."],
            },
            {
              label: "Fluff",
              body: "Generics, hypotheticals, and the future. What they think they do, not what they did.",
              list: ["“I usually…”, “I would…”, “I might…”", "Fix: anchor it. “When did that last happen?”"],
            },
            {
              label: "Ideas",
              body: "Often good suggestions. Write them down. But an idea isn't evidence: it's their solution, not their problem.",
              list: ["“You should add a filter for cheap food.”", "Fix: dig beneath it. “Why would that help?” The answer is the data."],
            },
          ],
        },
        {
          layout: "two",
          heading: "When you get one, steer back",
          left: { label: "They say", body: "“Oh, I'd totally use an app that picks dinner for me!”" },
          right: { label: "You ask", body: "“When's the last time you couldn't decide what to eat? What did you end up doing?”" },
        },
        {
          layout: "points",
          heading: "Who to talk to",
          points: [
            "People who actually have the problem: someone who orders late at night.",
            "Not only your friends. They'll be too nice.",
            "Extreme users: the person who orders every night, and the one who never does.",
            "A mix: different schedules, budgets, living situations.",
          ],
        },
        {
          layout: "exercise",
          heading: "In pairs",
          prompt: "Interview your neighbour about the last time they ordered food. Then swap.",
          time: "6 min",
        },

        /* ========== 05 SURVEYS ========== */
        /* Pew Research Center for the open and closed question. Bad and
           better pairs from NN/g's survey best practices, except the scale. */
        { layout: "section", text: "Surveys", num: "05" },
        {
          layout: "two",
          heading: "Interview or survey",
          left: { label: "Interview", body: "Five people.\nWhy." },
          right: { label: "Survey", body: "Fifty people.\nHow many." },
        },
        {
          layout: "statement",
          text: "The wording changes the answer.",
          sub: "Pew Research Center",
        },
        /* Three wording experiments. Pew's question is quoted from Writing
           Survey Questions. Loftus and Palmer (1974), "Reconstruction of
           automobile destruction", Journal of Verbal Learning and Verbal
           Behavior 13. Rugg (1941), the allow and forbid split ballot. */
        {
          layout: "statement",
          text: "“What one issue mattered most to you in deciding how you voted for president?”",
          sub: "Pew Research Center, after the 2008 election. Half were given a list of five issues. Half got a blank box.",
        },
        {
          layout: "chart",
          heading: "Same question, asked two ways",
          bars: [
            { label: "Given a list", value: 58, display: "58%", accent: true },
            { label: "Blank box", value: 35, display: "35%" },
          ],
          caption: "Share who said the economy. And 43% of the blank-box group named something that wasn't on the list at all.",
        },
        {
          layout: "statement",
          text: "“About how fast were the cars going when they ___ each other?”",
          sub: "Loftus and Palmer, 1974. Everyone watched the same car crash. Only the verb changed.",
        },
        {
          layout: "chart",
          heading: "Estimated speed, by verb",
          bars: [
            { label: "smashed", value: 40.8, display: "40.8 mph", accent: true },
            { label: "collided", value: 39.3, display: "39.3 mph" },
            { label: "bumped", value: 38.1, display: "38.1 mph" },
            { label: "hit", value: 34.0, display: "34.0 mph" },
            { label: "contacted", value: 31.8, display: "31.8 mph" },
          ],
          caption: "A week later, 32% of the “smashed” group remembered broken glass, against 14% of the “hit” group. There was no broken glass.",
        },
        {
          layout: "statement",
          text: "“Do you think that the United States should allow / forbid public speeches against democracy?”",
          sub: "Rugg, 1941. Half were asked “allow”, half were asked “forbid”. Either way, it's the same ban.",
        },
        {
          layout: "chart",
          heading: "Wanted the speeches banned",
          bars: [
            { label: "Asked “allow?”", value: 62, display: "62%", accent: true },
            { label: "Asked “forbid?”", value: 46, display: "46%" },
          ],
          caption: "Same rule. “Forbid” sounds harsher than “not allow”, so fewer people would say it.",
        },
        {
          layout: "points",
          heading: "Four ways a question goes wrong",
          points: [
            "It leads.",
            "It asks two things at once.",
            "It asks about the future.",
            "The scale is lopsided.",
          ],
        },
        {
          layout: "two",
          heading: "It leads",
          left: { label: "Bad", body: "“We're committed to achieving 5-star ratings. How satisfied are you?”" },
          right: { label: "Better", body: "“Rate your experience.”" },
        },
        {
          layout: "two",
          heading: "It asks two things at once",
          left: { label: "Bad", body: "“How easy and intuitive was this website?”" },
          right: { label: "Better", body: "“How easy was this website?”\n“How intuitive was the process?”" },
        },
        {
          layout: "two",
          heading: "It asks about the future",
          left: { label: "Bad", body: "“How likely are you to use this product?”" },
          right: { label: "Better", body: "“Approximately how many times did you use this in the past 7 days?”" },
        },
        {
          layout: "two",
          heading: "The scale is lopsided",
          left: { label: "Bad", body: "Excellent\nVery good\nGood\nPoor\n\nThree good, one bad." },
          right: { label: "Better", body: "Very satisfied\nSatisfied\nNeutral\nDissatisfied\nVery dissatisfied" },
        },
        {
          layout: "points",
          heading: "Make it easy to finish",
          points: [
            "Short. Only what you need.",
            "Mostly multiple choice.",
            "One open question at the end.",
            "Add “Other” and “Not sure”.",
          ],
        },
        /* Demographics: NN/g, "Writing Good Survey Questions" (ask only
           what you will use, make questions optional, more than two gender
           options plus an opt-out). */
        {
          layout: "statement",
          text: "Demographics: ask only what you'll use.",
          sub: "“Do you need all that demographic information? Will you use it to answer your research questions?” Nielsen Norman Group",
        },
        {
          layout: "points",
          heading: "If you ask",
          points: [
            "Make them optional.",
            "Gender: more than two options, plus “Prefer not to say”.",
            "Ask what's relevant: year, where they live, how often they order.",
            "Skip what changes nothing: star sign, hobbies, full name.",
          ],
        },
        {
          layout: "statement",
          text: "Use the survey to find people to interview.",
          sub: "Last question: “Can we talk to you for 15 minutes?”",
        },
        {
          layout: "points",
          heading: "Who answered?",
          points: [
            "Your group chat is not a sample.",
            "Post where the users are.",
            "Say how many answered, and where you found them.",
          ],
        },
        /* Incentives, kept light on purpose: students should not feel they
           have to pay anyone. Backed by Singer and Ye (2013), "The Use and
           Effects of Incentives in Surveys", Annals of the American Academy
           of Political and Social Science 645, and NSSE (Indiana University)
           Survey Incentive FAQ: raffles add 3 to 6 points of response for
           college students. */
        {
          layout: "points",
          heading: "Optional: a small thank-you",
          points: [
            "Some researchers offer one to get more people to respond.",
            "Not required for this project.",
            "If you want to: a coffee, a snack, a raffle entry.",
          ],
        },

        /* ========== 06 COMPETITIVE ANALYSIS ========== */
        /* Two reasons to study competitors, both NN/g: "Competitive
           Usability Evaluations" (learn from competitors' usability work,
           find features worth integrating, study sites better than yours)
           and Jakob's Law. d.school Bootleg for the 2x2. The 2x2 is from
           Julia's Reels AI case study, the Week 3 example, rendered from
           julialius.com. SWOT diagram by Xhienne, Wikimedia Commons,
           CC BY-SA 2.5. The feature grid and SWOT contents are made up and
           labelled as examples, and use "App A" and "App B" rather than
           real company names so nothing reads as a claim about a real app. */
        { layout: "section", text: "Competitive analysis", num: "06" },
        {
          layout: "two",
          heading: "Two reasons to study competitors",
          left: { label: "Learn from them", body: "What do they already do well?\nWhat do users already expect?" },
          right: { label: "Find the gap", body: "What does nobody do yet?\nWhere could you stand out?" },
        },
        {
          layout: "quote",
          quote: "Users spend most of their time on other sites. This means that users prefer your site to work the same way as all the other sites they already know.",
          attribution: "Jakob's Law, Nielsen Norman Group",
        },
        {
          layout: "statement",
          text: "Study the good ones, not just the bad ones.",
          sub: "“It's equally important to study sites with better usability than yours.” Nielsen Norman Group",
        },
        /* Photos from Wikimedia Commons: Uber Eats cyclist in Manchester by
           shopblocks (CC BY 2.0), Blue Apron box by Yongho Kim (CC BY-SA
           4.0), bowl of cereal by Yvens Banatte (CC0). Milkshake example
           from the Christensen Institute, Jobs to Be Done: the morning
           competition "wasn't other fast food milkshakes; rather, bananas
           and bagels". */
        {
          layout: "columns",
          heading: "Three kinds of competitors",
          items: [
            {
              label: "Direct",
              body: "Does the same job, the same way. Your users already compare you to these.",
              list: ["Look for: what users expect as standard"],
            },
            {
              label: "Indirect",
              body: "Does the same job, a different way.",
              list: ["Look for: why someone picks these over an app"],
            },
            {
              label: "What they do instead",
              body: "What people do now without any product at all. Often your real competition.",
              list: ["Look for: what makes it easier than your app"],
            },
          ],
        },
        {
          layout: "gallery",
          heading: "Examples, for a delivery app",
          items: [
            { src: "img/w4/competitor-direct-delivery.jpg", label: "Direct", note: "DoorDash, Uber Eats, Grubhub" },
            { src: "img/w4/competitor-indirect-meal-kit.jpg", label: "Indirect", note: "Meal kits, grocery delivery, the dining hall" },
            { src: "img/w4/competitor-instead-cereal.jpg", label: "What they do instead", note: "Cereal, leftovers, a roommate's dinner, skipping it" },
          ],
          caption: "Photos: shopblocks, CC BY 2.0; Yongho Kim, CC BY-SA 4.0; Yvens Banatte, CC0. Wikimedia Commons",
        },
        {
          layout: "statement",
          text: "Your real competition is often not an app.",
          sub: "If ordering takes more effort than pouring cereal, cereal wins.",
        },
        {
          layout: "statement",
          text: "A fast-food chain found its morning milkshakes were competing with bananas and bagels.",
          sub: "Commuters wanted something filling they could hold in the car. Clayton Christensen, Jobs to Be Done",
        },
        {
          layout: "columns",
          heading: "Find out what they do instead",
          items: [
            {
              label: "Ask what they did instead",
              body: "Ask about a real time they didn't use any app.",
              list: ["“Last time you were hungry late and didn't order, what did you do?”"],
            },
            {
              label: "Ask why",
              body: "Their reason is what your app has to beat.",
              list: ["“Cereal was right there.” It has to be faster.", "“Delivery's too expensive.” It has to be cheaper."],
            },
            {
              label: "Listen for workarounds",
              body: "Homemade fixes show where products fall short.",
              list: ["A screenshot of the one menu they always order from", "A group chat to split one delivery fee"],
            },
            {
              label: "Doing nothing counts",
              body: "Skipping it is a choice too.",
              list: ["“I just went to bed.” Is ordering worth the effort?"],
            },
          ],
        },
        {
          layout: "points",
          heading: "Three ways to lay it out",
          points: [
            "Feature grid: what each one has.",
            "2x2: where each one sits.",
            "SWOT: one competitor, up close.",
          ],
        },
        {
          layout: "columns",
          heading: "Example feature grid",
          items: [
            { label: "App A", list: ["Filter by price: yes", "Total before checkout: no", "Reorder in one tap: yes"] },
            { label: "App B", list: ["Filter by price: yes", "Total before checkout: yes", "Reorder in one tap: no"] },
            { label: "Dining hall", list: ["Filter by price: n/a", "Total before checkout: yes", "Reorder in one tap: n/a"] },
            { label: "What you learn", list: ["Price filters are expected. Have one.", "Only one shows the total early. A gap."] },
          ],
        },
        {
          layout: "points",
          heading: "2x2",
          points: [
            "Pick two things your user cares about.",
            "Make each one an axis.",
            "Place each competitor.",
            "Look at the empty corner.",
          ],
        },
        {
          layout: "figure",
          src: "img/w4/competitive-2x2-reels-ai.jpg",
          caption: "Competitive 2x2 from the Reels AI case study, Julia Liu. Nobody is AI-powered and integrated into the feed. That's the gap.",
        },
        {
          layout: "quote",
          quote: "An empty quadrant may signal a market opportunity (or a very bad idea).",
          attribution: "Stanford d.school",
        },
        {
          layout: "figure",
          src: "img/w4/swot-analysis.jpg",
          caption: "SWOT analysis. Diagram by Xhienne, Wikimedia Commons, CC BY-SA 2.5",
        },
        {
          layout: "columns",
          heading: "Example SWOT: App A",
          items: [
            { label: "Strengths", body: "What it does well.", list: ["Huge choice", "Fast delivery"] },
            { label: "Weaknesses", body: "Where it falls short.", list: ["Slow to decide", "Fees appear at checkout"] },
            { label: "Opportunities", body: "Outside things it could use.", list: ["More students living off campus", "Late-night hunger"] },
            { label: "Threats", body: "Outside things that could hurt it.", list: ["The dining hall is cheaper", "Cooking at home"] },
          ],
        },
        {
          layout: "statement",
          text: "Keep what works. Build what's missing.",
        },

        /* ========== 07 USABILITY TESTING ========== */
        /* Nielsen on think-aloud and on five users. Curve is his formula,
           1 - (1 - 0.31)^n, rounded. Task pairs are NN/g's wording. */
        { layout: "section", text: "Usability testing", num: "07" },
        /* Intro from NN/g, "Usability Testing 101": "The only way to get UX
           design right is to test it", the three goals, and the facilitator,
           participant and tasks. */
        {
          layout: "statement",
          text: "The only way to get UX design right is to test it.",
          sub: "Nielsen Norman Group",
        },
        {
          layout: "two",
          heading: "Research, then testing",
          left: { label: "Research: this week", body: "Are we solving the right problem?" },
          right: { label: "Usability testing: once you've built something", body: "Did we solve it in a way people can actually use?" },
        },
        {
          layout: "points",
          heading: "Why test",
          points: [
            "Find the problems in your design.",
            "Find chances to make it better.",
            "Learn how your users actually behave.",
          ],
        },
        {
          layout: "statement",
          text: "You know how your design works. Your users don't.",
          sub: "What's obvious to you after weeks of work is new to them. Watching them is the only way to see that.",
        },
        {
          layout: "columns",
          heading: "A usability test has three parts",
          items: [
            { label: "Facilitator", body: "Gives the tasks and watches, without steering." },
            { label: "Participant", body: "A realistic user of the product. Often thinks aloud." },
            { label: "Tasks", body: "Realistic things they'd really do, worded so they don't give away the answer." },
          ],
        },
        {
          layout: "quote",
          quote: "Thinking aloud may be the single most valuable usability engineering method.",
          attribution: "Jakob Nielsen",
        },
        {
          layout: "points",
          heading: "Think aloud",
          points: [
            "Recruit representative users.",
            "Give them representative tasks.",
            "Let them talk. Don't help.",
          ],
        },
        {
          layout: "chart",
          heading: "Problems found, by number of people",
          bars: [
            { label: "1 person", value: 31, display: "31%" },
            { label: "2 people", value: 52, display: "52%" },
            { label: "3 people", value: 67, display: "67%" },
            { label: "5 people", value: 85, display: "85%", accent: true },
            { label: "10 people", value: 98, display: "98%" },
            { label: "15 people", value: 100, display: "~100%" },
          ],
          caption: "Jakob Nielsen, 2000. Each person finds about 31% of the problems, and the rest repeat.",
        },
        {
          layout: "quote",
          quote: "The ultimate user experience is improved much more by 3 studies with 5 users each than by a single monster study with 15 users.",
          attribution: "Jakob Nielsen",
        },
        {
          layout: "two",
          heading: "Make the task realistic",
          left: { label: "Bad", body: "“Purchase a pair of orange Nike running shoes.”" },
          right: { label: "Better", body: "“Buy a pair of shoes for less than $40.”" },
        },
        {
          layout: "two",
          heading: "Make it something they do",
          left: { label: "Bad", body: "“Go to www.fandango.com and tell me where you'd click next.”" },
          right: { label: "Better", body: "“Use www.fandango.com to find a movie you'd be interested in seeing on Sunday afternoon.”" },
        },
        {
          layout: "two",
          heading: "Don't give away the steps",
          left: { label: "Bad", body: "“Go to the website, sign in, and tell me where you would click to get your transcript.”" },
          right: { label: "Better", body: "“Look up the results of your midterm exams.”" },
        },
        {
          layout: "points",
          heading: "While they test",
          points: [
            "Watch what they do, not what they say.",
            "If they ask you, ask back: “What do you think?”",
            "Write down where they stop.",
          ],
        },
        {
          layout: "two",
          heading: "After, ask neutrally",
          left: { label: "Leading", body: "“Why did you have difficulty with the navigation?”" },
          right: { label: "Neutral", body: "“What was easy or difficult about getting to the information you wanted?”" },
        },

        /* ========== 08 NUMBERS ========== */
        /* The five times are invented for the example. SUS benchmark is Jeff
           Sauro's, MeasuringU. */
        { layout: "section", text: "Some numbers", num: "08" },
        {
          layout: "two",
          heading: "Say it honestly",
          left: { label: "Bad", body: "“80% of users wanted this.”" },
          right: { label: "Better", body: "“4 of the 5 people we talked to.”" },
        },
        {
          layout: "chart",
          heading: "Time to place an order",
          bars: [
            { label: "Person 1", value: 32, display: "32s" },
            { label: "Person 2", value: 35, display: "35s" },
            { label: "Person 3", value: 38, display: "38s" },
            { label: "Person 4", value: 41, display: "41s" },
            { label: "Person 5", value: 240, display: "240s", accent: true },
          ],
          caption: "Example data. Five people, one task.",
        },
        {
          layout: "two",
          heading: "Two kinds of average",
          left: { label: "Mean", body: "77 seconds.\nPulled up by one person." },
          right: { label: "Median", body: "38 seconds.\nWhat most people did." },
        },
        {
          layout: "statement",
          text: "Don't average Person 5 away.",
          sub: "Go find out what happened to them.",
        },
        {
          layout: "points",
          heading: "Numbers worth recording in a test",
          points: [
            "Success: did they finish?",
            "Time on task.",
            "Errors.",
            "SUS: ten questions, scored 0 to 100.",
          ],
        },
        /* SUS: the ten items verbatim, the scoring, "it isn't a percentage",
           the grades and the small-sample note are all from Jeff Sauro,
           MeasuringU, "Measuring Usability with the System Usability Scale". */
        {
          layout: "statement",
          text: "SUS: the System Usability Scale.",
          sub: "John Brooke, 1986. A short questionnaire people fill in right after a test, so you get one usability score.",
        },
        {
          layout: "points",
          heading: "The ten statements",
          points: [
            "I think that I would like to use this system frequently.",
            "I found the system unnecessarily complex.",
            "I thought the system was easy to use.",
            "I think that I would need the support of a technical person to be able to use this system.",
            "I found the various functions in this system were well integrated.",
            "I thought there was too much inconsistency in this system.",
            "I would imagine that most people would learn to use this system very quickly.",
            "I found the system very cumbersome to use.",
            "I felt very confident using the system.",
            "I needed to learn a lot of things before I could get going with this system.",
          ],
        },
        {
          layout: "two",
          heading: "How people answer",
          left: { label: "Each statement", body: "1: Strongly disagree\n2\n3\n4\n5: Strongly agree" },
          right: { label: "Notice", body: "The odd ones are good things.\nThe even ones are bad things.\n\nSo agreeing with everything doesn't give a high score." },
        },
        {
          layout: "points",
          heading: "Scoring it",
          points: [
            "Odd statements: their answer minus 1.",
            "Even statements: 5 minus their answer.",
            "Add all ten, then multiply by 2.5.",
            "You get a score from 0 to 100.",
          ],
        },
        {
          layout: "statement",
          text: "A SUS score isn't a percentage.",
          sub: "70 doesn't mean 70% usable. It's just a little above average.",
        },
        {
          layout: "statement",
          text: "68",
          sub: "The average SUS score across 500 studies. Jeff Sauro, MeasuringU",
        },
        {
          layout: "chart",
          heading: "What a score means",
          bars: [
            { label: "Average (C)", value: 68, display: "68" },
            { label: "Excellent (A)", value: 80.3, display: "80.3+", accent: true },
            { label: "Highest possible", value: 100, display: "100" },
          ],
          caption: "Jeff Sauro, MeasuringU. It works even with very small groups, so five testers is enough.",
        },
        {
          layout: "two",
          heading: "Correlation isn't causation",
          left: { label: "What the data says", body: "People who use the filter order more often." },
          right: { label: "What it might mean", body: "The filter helps.\n\nOr people who order a lot are the ones who find the filter." },
        },
        {
          layout: "points",
          heading: "When you report a survey",
          points: [
            "Say how many: n = 42.",
            "Show the counts, not just the percentages.",
            "Say who you didn't reach.",
          ],
        },

        /* ========== 09 SYNTHESIS ========== */
        /* NN/g wording on the affinity steps and tips, the empathy map
           quadrants, the persona definition and the journey map parts.
           d.school for the story share. Clusters, persona and journey for
           the delivery app are made-up examples. */
        { layout: "section", text: "Synthesis", num: "09" },
        {
          layout: "two",
          heading: "What you saw, and what it means",
          left: { label: "Observation", body: "“She scrolled for four minutes, then closed the app.”" },
          right: { label: "Insight", body: "“Too much choice makes people give up, so the hungriest people order the least.”" },
        },
        {
          layout: "points",
          heading: "Synthesis, in order",
          points: [
            "Story share.",
            "Affinity map.",
            "Persona.",
            "Journey map.",
            "Pick the quotes.",
          ],
        },
        {
          layout: "statement",
          text: "Story share-and-capture.",
          sub: "After interviewing, tell your team the stories you heard. One thing per sticky note.",
        },
        {
          layout: "figure",
          src: "img/w4/affinity-wall.jpg",
          caption: "Affinity wall, Wikipedia usability study, 2009. Photo by Parul Vora, CC BY-SA 3.0",
        },
        {
          layout: "points",
          heading: "Affinity diagram",
          points: [
            "Generate ideas as sticky notes.",
            "Organize notes into clusters or themes.",
            "Prioritize clusters and next steps.",
          ],
        },
        {
          layout: "points",
          heading: "Tips",
          points: [
            "One note, one thing.",
            "Write alone first.",
            "Group by what they say before naming the group.",
            "Small clusters count.",
          ],
        },
        {
          layout: "figure",
          src: "img/w4/affinity-wall-clustered.jpg",
          caption: "The same study, clustered. Photo by Parul Vora, CC BY-SA 3.0",
        },
        {
          layout: "columns",
          heading: "Example: three clusters",
          items: [
            { label: "Too many choices", list: ["“I just scroll forever.”", "Closed the app twice before ordering", "Picked by photo, not menu"] },
            { label: "Fees show up late", list: ["“It was $14, then $26 at checkout.”", "Checks the total before the food"] },
            { label: "Fall back on habit", list: ["“I just get what I got last time.”", "Reorders the same three places"] },
          ],
        },
        {
          layout: "columns",
          heading: "Empathy map",
          items: [
            { label: "Says", body: "Direct quotes.", list: ["“I just get what I got last time.”"] },
            { label: "Thinks", body: "What goes through their mind.", list: ["“Is this even worth $26?”"] },
            { label: "Does", body: "What they do, as opposed to what they say.", list: ["Opens and closes the app twice"] },
            { label: "Feels", body: "An adjective, and why.", list: ["Tired: has been deciding all day"] },
          ],
        },
        {
          layout: "quote",
          quote: "A persona is a fictional, yet realistic, description of a typical or target user of the product.",
          attribution: "Nielsen Norman Group",
        },
        {
          layout: "figure",
          src: "img/w4/persona-example.jpg",
          caption: "Example persona, Nielsen Norman Group",
        },
        {
          layout: "points",
          heading: "What goes in",
          points: [
            "A name and a photo.",
            "Goals.",
            "Frustrations.",
            "How and when they use it.",
            "A real quote.",
          ],
        },
        {
          layout: "statement",
          text: "Each piece of information should have a purpose for being included.",
          sub: "Nielsen Norman Group",
        },
        {
          layout: "two",
          heading: "Leave it out",
          left: { label: "Doesn't change a decision", body: "Favourite wine.\nStar sign.\nHobbies." },
          right: { label: "Does", body: "Works until 8pm.\nHas $15 for dinner.\nOrders on her phone, in bed." },
        },
        {
          layout: "columns",
          heading: "Example persona: Late-shift Lena",
          items: [
            { label: "Who", body: "Junior. Lives off campus. Works until 8pm three nights a week.", list: ["Orders on her phone", "Usually alone"] },
            { label: "Goals", list: ["Eat within 30 minutes", "Spend under $15", "Not have to think about it"] },
            { label: "Frustrations", list: ["Too many options", "Fees she finds at checkout", "Ends up eating the same thing"] },
          ],
        },
        {
          layout: "quote",
          quote: "By the time I pick something I'm not even hungry anymore, I'm just annoyed.",
          attribution: "Lena, example persona",
        },
        /* NN/g lists name, age, gender and photo among what a persona
           needs ("Personas Make Users Memorable"), and titles the section in
           "Personas vs. Jobs-to-Be-Done" "Good Personas Go Beyond
           Demographics". The roommate example is made up. */
        {
          layout: "statement",
          text: "Good personas go beyond demographics.",
          sub: "Nielsen Norman Group",
        },
        {
          layout: "two",
          heading: "A persona needs both",
          left: { label: "Demographics: who they are", body: "20. Junior.\nLives off campus.\n\nMakes the persona feel like a real person." },
          right: { label: "Behaviour: what they do", body: "Works until 8pm.\nOrders three times a week.\nHas $15 for dinner.\n\nWhat you design for." },
        },
        {
          layout: "two",
          heading: "Same demographics, different persona",
          left: { label: "Lena", body: "20, junior, off campus.\n\nGets home at 9pm and orders delivery." },
          right: { label: "Her roommate", body: "20, junior, off campus.\n\nCooks every night and never opens the app." },
        },
        {
          layout: "statement",
          text: "A persona is a pattern of behaviour, not a demographic group.",
        },
        /* Several personas: NN/g, "Segment Analytics Data Using Personas"
           ("most commonly, 3–7 personas will cover the majority of an
           audience", and a segment "should display user behavior that is
           clearly different" and "represent a sizeable chunk"). Primary
           persona: Alan Cooper and Robert Reimann, About Face ("Design each
           interface for a single, primary persona"). Wes and Kai are made
           up, like Lena. */
        {
          layout: "statement",
          text: "Most products have more than one kind of user.",
          sub: "“Most commonly, 3–7 personas will cover the majority of an audience.” Nielsen Norman Group. For one feature, 2 or 3 is plenty.",
        },
        {
          layout: "points",
          heading: "Finding your groups",
          points: [
            "Go back to your affinity map.",
            "Look for people who behave differently, not people who look different.",
            "Each group should be clearly different, and big enough to matter.",
            "One persona per group.",
          ],
        },
        {
          layout: "columns",
          heading: "Example: three groups for the delivery app",
          items: [
            { label: "Late-shift Lena", body: "Orders alone, late, tired, on a budget.", list: ["Gives up when there's too much choice"] },
            { label: "Weekend Wes", body: "Orders with friends on weekends.", list: ["Splitting the bill is the hard part"] },
            { label: "Cook-at-home Kai", body: "Cooks most nights. Orders when sick.", list: ["Wants it fast and simple, rarely"] },
          ],
        },
        {
          layout: "quote",
          quote: "Design each interface for a single, primary persona.",
          attribution: "Alan Cooper and Robert Reimann, About Face",
        },
        {
          layout: "two",
          heading: "Primary and secondary",
          left: { label: "Primary", body: "Who you design for first.\n\nHere: Lena. She's the one closing the app at 9pm." },
          right: { label: "Secondary", body: "Who you make sure it still works for.\n\nHere: Wes and Kai." },
        },
        {
          layout: "statement",
          text: "Personas help you narrow down who your feature is really for.",
        },
        {
          layout: "quote",
          quote: "A journey map is a visualization of the process that a person goes through in order to accomplish a goal.",
          attribution: "Nielsen Norman Group",
        },
        {
          layout: "figure",
          src: "img/w4/journey-map-template.jpg",
          caption: "Journey map, Nielsen Norman Group",
        },
        {
          layout: "points",
          heading: "Five parts",
          points: [
            "Actor.",
            "Scenario and expectations.",
            "Journey phases.",
            "Actions, mindsets and emotions.",
            "Opportunities.",
          ],
        },
        {
          layout: "figure",
          src: "img/w4/journey-map-mobile-plan.jpg",
          caption: "Jumping Jamie switches mobile plans. Nielsen Norman Group",
        },
        {
          layout: "columns",
          heading: "Example journey: Lena at 9pm",
          items: [
            { label: "Hungry", list: ["Opens the app on the bus", "“What do I even want?”", "Feels: fine"] },
            { label: "Browse", list: ["Scrolls 40 restaurants", "“They all look the same.”", "Feels: tired"] },
            { label: "Checkout", list: ["Sees the fees", "“$26?”", "Feels: annoyed"] },
            { label: "Gives up", list: ["Closes the app", "Eats cereal", "Feels: defeated"] },
          ],
        },
        {
          layout: "statement",
          text: "The low point is the opportunity.",
          sub: "Here: Browse.",
        },
        {
          layout: "points",
          heading: "A good quote",
          points: [
            "Is what they said, word for word.",
            "Shows a feeling or a reason, not just a fact.",
            "Makes the problem obvious without you explaining it.",
            "Stands for a pattern, not one person.",
          ],
        },
        {
          layout: "two",
          heading: "Pick the one that does the work",
          left: { label: "Weak", body: "“Yeah, it's fine I guess.”" },
          right: { label: "Strong", body: "“By the time I pick something I'm not even hungry anymore, I'm just annoyed.”" },
        },
        {
          layout: "points",
          heading: "Rules for quotes",
          points: [
            "Quote, don't paraphrase.",
            "Cut with “...”, never add.",
            "Name the role, not the person: “junior, lives off campus”.",
            "Ask before you use it.",
          ],
        },
        {
          layout: "two",
          heading: "Check your design statement",
          left: { label: "Before research", body: "“How might we help someone decide what to eat before they lose patience?”" },
          right: { label: "If your primary persona sharpens it", body: "“How might we help a student who works late pick a dinner they can afford in under a minute?”" },
        },

        /* ========== 10 THIS WEEK ========== */
        { layout: "section", text: "This week", num: "10" },
        { layout: "assignment" },
        {
          layout: "points",
          heading: "The research plan",
          points: [
            "Brainstorm: a few directions for your feature, not one answer.",
            "Your design statement, revised.",
            "Which methods you'll use, and why: interviews, a survey, competitive analysis.",
            "Who you'll talk to, and how you'll find them.",
            "Draft interview and survey questions, using the methods and tips from today.",
          ],
        },

        /* ========== 11 GROUP WORK ========== */
        { layout: "section", text: "Group work", num: "11" },
        {
          layout: "exercise",
          heading: "In your group",
          prompt: "The rest of class is yours. Plan your research, then start it.",
          time: "Rest of class",
        },
        {
          layout: "points",
          heading: "Before you leave",
          points: [
            "Who you will talk to, and how many.",
            "A first draft of your interview questions.",
            "Your 2 to 4 competitors.",
            "Who does what, by when.",
          ],
        },
      ],
    },

    {
      week: 5,
      date: "Oct 15",
      title: "From ideas to screens",
      status: "published",
      /* The iOS 11 beach wallpaper, Apple, for a week built on iPhone. */
      background: "img/w5/ios-beach-background.jpg",
      summary: "",
      agenda: [
        "Critique of your research plans",
        "From idea to screens",
        "Design for iPhone",
        "From wireframe to visual design",
        "Example: a feature for Reminders",
        "Start building",
        "Figma basics",
        "Make it clickable",
        "Prototype only what matters",
        "Build your first screen",
      ],
      readings: [
        {
          title: "Human Interface Guidelines",
          author: "Apple",
          kind: "Post",
          url: "https://developer.apple.com/design/human-interface-guidelines/",
          note: "Apple's design system. Read the page for every component your feature uses before you draw it. Typography, Color and Layout cover the visual design part of class.",
        },
        {
          title: "Apple Design Resources",
          author: "Apple",
          kind: "Post",
          url: "https://developer.apple.com/design/resources/",
          note: "Where the iOS UI kit for Figma lives. Download it before you start building.",
        },
        {
          title: "design-system-screens",
          author: "DES 198",
          kind: "Skill",
          optional: true,
          url: "https://github.com/julialiu05/Intro-to-Product-design/tree/main/skills",
          note: "Optional, for building with AI. Instructions for your AI agent: it pulls your app's design system into CSS and builds your screens with it, asking you before every design choice. Install steps in the README.",
        },
        {
          title: "Guide to auto layout",
          author: "Figma Help Center",
          kind: "Post",
          url: "https://help.figma.com/hc/en-us/articles/360040451373-Guide-to-auto-layout",
          note: "The one Figma feature worth learning properly this week. Everything you build next week sits on it.",
        },
        {
          title: "Wireflows: A UX Deliverable for Workflows and Apps",
          author: "Page Laubheimer, Nielsen Norman Group",
          kind: "Post",
          url: "https://www.nngroup.com/articles/wireflows/",
          note: "Wireframes and flows on one page. A good shape for the homework.",
        },
        {
          title: "Design Systems 101",
          author: "Therese Fessenden, Nielsen Norman Group",
          kind: "Post",
          optional: true,
          url: "https://www.nngroup.com/articles/design-systems-101/",
          note: "Optional. What a design system is, and its three parts.",
        },
        {
          title: "Duolingo Feature",
          author: "Megan Archer",
          kind: "Post",
          optional: true,
          url: "https://www.meganarcherux.com/ux-work/duolingo-feature",
          note: "Optional. A real case study in the shape of Project 1: a feature added to an app she doesn't work for, built inside its design system, tested and changed.",
        },
        {
          title: "The Component Gallery",
          author: "Iain Bean",
          kind: "Post",
          optional: true,
          url: "https://component.gallery/",
          note: "Optional. One component, every design system's version of it. Look up whatever you're about to build.",
        },
      ],
      assignment: {
        title: "A working prototype",
        due: "Wed Oct 21, 11:59pm",
        dueDate: "2026-10-21",
        body: "As a group: your feature as a prototype someone can tap through. Every screen in your flow as a frame, linked together so it works from start to finish. It doesn't have to be final or polished, but it has to work.",
        deliverable: "One link per group, every name on it: your Figma prototype or your code. Add your user flow, and any versions of your key screen you tried.",
      },
      materials: [],
      /* The Week 5 Read Me: Figma and AI setup for Berkeley students. Every
         plan and price here was checked against the official pages on Oct
         11, 2026: Figma for Education help, Berkeley's licensed AI tools
         page, Claude Code setup docs, Claude Design help, the openai/codex
         README, Antigravity CLI install docs, GitHub's Copilot for students
         announcement. These change often: re-check before reusing. */
      docs: [
        {
          name: "Getting started with Figma and AI.md",
          kind: "Read Me",
          state: "Start here",
          body: [
            "# Getting started with Figma and AI",
            "",
            "Figma is for everyone this week. AI is optional, never required.",
            "Everything below has a free way in. Last checked October 11, 2026.",
            "",
            "---",
            "",
            "## 1. Figma, free with your Berkeley email",
            "",
            "**Figma for Education** gives you the Professional plan free for a year,",
            "with Figma Make and 3,000 AI credits a month.",
            "",
            "1. Make a Figma account with your berkeley.edu email.",
            "2. Apply here. It checks you are a student, usually in minutes:",
            "<https://www.figma.com/education/apply>",
            "3. Create an Education team for your group, and invite your groupmates.",
            "4. Make one file for Project 1. Everyone works in it.",
            "",
            "**Get Apple's iOS kit** for designing iPhone screens:",
            "<https://developer.apple.com/design/resources/>",
            "Download the iOS UI kit for Figma. On a Mac, also install SF Pro and SF",
            "Symbols from the same page, because the kit uses both.",
            "",
            "Then put screenshots of your app next to it. That is your starting point.",
            "",
            "---",
            "",
            "## 2. What Berkeley already gives you, free",
            "",
            "Sign in with CalNet. These come with the university's privacy protections.",
            "",
            "**ChatGPT Edu**, which includes Codex. Sign up through the IT Service Hub.",
            "**Google AI Pro**, which includes Gemini. Sign in at gemini.google.com.",
            "**Microsoft Copilot.**",
            "",
            "The full list, and what each one is approved for:",
            "<https://ai.berkeley.edu/tools-training/licensed-ai-tools>",
            "",
            "Keep non-public UC data out of every AI tool, licensed or not.",
            "",
            "---",
            "",
            "## 3. The tools",
            "",
            "### Claude Design: free on every plan",
            "",
            "Describe a screen and Claude designs it, then edit it on a canvas. It",
            "can use your design system, and exports standalone HTML, PDF or PowerPoint.",
            "It can also hand the design to Claude Code to build.",
            "In Claude, pick Output, then Design, or start from the Artifacts tab.",
            "<https://claude.ai>",
            "",
            "### Claude Code: needs a paid Claude plan",
            "",
            "An agent that works on the files on your computer. Pro or above; the free",
            "plan does not include it. Not one of Berkeley's licensed tools.",
            "Install on a Mac, in Terminal:",
            "    curl -fsSL https://claude.ai/install.sh | bash",
            "On Windows, in PowerShell:",
            "    irm https://claude.ai/install.ps1 | iex",
            "Then open a new Terminal window, make a project folder, go into it, and",
            "type claude. Or use the Claude desktop app, which has it built in.",
            "<https://code.claude.com/docs>",
            "",
            "### Codex: free through ChatGPT Edu",
            "",
            "OpenAI's coding agent, and the free alternative to Claude Code. It reads",
            "the same class skills.",
            "    npm install -g @openai/codex        (or: brew install --cask codex)",
            "    codex",
            "Choose Sign in with ChatGPT, and use your Berkeley ChatGPT Edu account.",
            "<https://github.com/openai/codex>",
            "",
            "### Gemini: free through Google AI Pro",
            "",
            "**Google AI Studio** builds a working prototype from a description, in",
            "the browser. Good for a first try at a flow.",
            "<https://aistudio.google.com>",
            "**Antigravity** is Google's coding agent. It replaced Gemini CLI in June",
            "2026. There is a desktop app, and a terminal version:",
            "    curl -fsSL https://antigravity.google/cli/install.sh | bash",
            "    agy",
            "It signs in with your Google account. The free tier's limits are tight.",
            "<https://antigravity.google>",
            "",
            "### Cursor: free Hobby plan",
            "",
            "A code editor with AI built in. The free plan has a small number of agent",
            "requests. Its free year for students ended in June 2026.",
            "<https://cursor.com>",
            "",
            "### GitHub Copilot: free for verified students",
            "",
            "Verify through GitHub Education to get the Student plan.",
            "<https://education.github.com>",
            "",
            "---",
            "",
            "## 4. The class skills",
            "",
            "Instructions you give an AI agent so it works the way this class does:",
            "**design-system-screens** builds your screens from your app's design system.",
            "**case-study-page** builds your Project 1 site from your own material.",
            "They work in Claude Code, Codex, Cursor and others. With no agent, paste a",
            "SKILL.md into any chat first, including Claude's free plan.",
            "<https://github.com/julialiu05/Intro-to-Product-design/tree/main/skills>",
            "",
            "Never used GitHub? Open Prompts to set up GitHub with AI.md, in this folder.",
            "On the desktop, the Terminal in the dock has all of this too. Type ai.",
            "",
            "---",
            "",
            "## 5. The one rule",
            "",
            "Say where you used it. “A prototype generated in one prompt with no",
            "account of the decisions inside it is not an assignment, it is a",
            "screenshot.”",
          ],
        },
        {
          name: "Prompts to set up GitHub with AI.md",
          kind: "Read Me",
          state: "Copy and paste",
          body: [
            "# Prompts to set up GitHub with AI",
            "",
            "Never used GitHub? You don't have to learn the commands. Paste these into",
            "your AI agent (Claude Code, Codex or Antigravity), opened in your project",
            "folder, and it does the setup with you, one step at a time.",
            "",
            "GitHub is a shared folder for your project that remembers every version.",
            "Your group works on the same files, and nothing is ever really lost.",
            "",
            "---",
            "",
            "## Do these two yourself",
            "",
            "1. Make a free account. Use your berkeley.edu email, so you can verify",
            "   as a student later:",
            "<https://github.com/signup>",
            "2. Log in when the AI asks you to. **Never give an AI your password.** The",
            "   prompts below make it stop and hand the log-in to you.",
            "",
            "No terminal at all? GitHub Desktop does all of this with buttons:",
            "<https://desktop.github.com>",
            "",
            "---",
            "",
            "## Prompt 1. Set me up (once)",
            "",
            "    I'm a design student and I have never used GitHub or the terminal.",
            "    Set me up one step at a time. Before each step, tell me in one plain",
            "    sentence what it does and why, then do it.",
            "    1. Check whether git and the GitHub CLI (gh) are installed. Install",
            "       whatever is missing, or tell me exactly what to download.",
            "    2. Ask me for my name and email, and set them for git.",
            "    3. When I need to log in to GitHub, stop. Tell me the exact command to",
            "       run myself and which options to pick. Never ask for my password.",
            "    4. Turn this folder into a git repository and save a first version.",
            "    5. Ask me whether the repository should be public or private, explain",
            "       the difference in one sentence, then create it on GitHub.",
            "    6. Give me the link. Then stop.",
            "",
            "In Claude Code, run a log-in command yourself by typing ! first, like:",
            "    ! gh auth login",
            "",
            "## Prompt 2. Save my work (every time you finish something)",
            "",
            "    Save my work to GitHub. First tell me in plain words what changed since",
            "    the last save. Then write a short message describing it, save it, and",
            "    upload it. If anything goes wrong, stop and explain before you fix it.",
            "",
            "## Prompt 3. Add my group",
            "",
            "    Add my groupmates to this repository so they can edit it. Ask me for",
            "    their GitHub usernames. Then explain, in three sentences, how we avoid",
            "    overwriting each other's work.",
            "",
            "## Prompt 4. Get my group's latest work (before you start)",
            "",
            "    Get my group's latest changes from GitHub. If two of us changed the same",
            "    thing, don't pick for me: show me both versions in plain words and ask",
            "    which one to keep.",
            "",
            "## Prompt 5. Put our case study online",
            "",
            "    Publish this folder as a website with GitHub Pages and give me the",
            "    address. Open it and check that every image and video loads. File",
            "    names must match exactly, including capital letters. If the repository",
            "    is private, tell me what that changes before doing anything.",
            "",
            "Pages on a private repository needs GitHub Pro, which is free for",
            "verified students through GitHub Education:",
            "<https://education.github.com>",
            "",
            "## Prompt 6. I broke something",
            "",
            "    I broke something. Show me my last five saves, each in one plain",
            "    sentence, and help me go back to the one I pick without deleting",
            "    anything.",
            "",
            "---",
            "",
            "## No AI agent? Use any chat",
            "",
            "Paste this first into ChatGPT Edu, Gemini or Claude, then follow along:",
            "",
            "    I've never used GitHub or the terminal. Walk me through setting up a",
            "    GitHub repository for a project folder on my computer. Give me one",
            "    command at a time, tell me what it does, and wait for me to paste back",
            "    what happened before giving me the next one. Never ask for my password.",
          ],
        },
      ],
      /* ------------------------------------------------------------------
         Order: critique, then making. No ideation: groups arrive with an
         idea from their research, and this week turns it into screens.
         Flow and wireframe, then Apple's design system, then wireframe to
         visual design, then a worked example that uses all of it, then
         building in Figma. Matches the Project 1 checkpoints, Oct 15
         explorations and Oct 22 prototype in progress.

         The delivery app and Late-shift Lena from Week 4 carry the flow
         and key screen slides. The Reminders example is made up for
         teaching too. Both are labelled as examples on the slides.

         Sources, with wording kept where a slide quotes them:
         - Apple Human Interface Guidelines: component definitions quoted
           word for word; Typography, Color, Layout and Accessibility for
           the visual design numbers; images.
         - Apple Design Resources: the iOS UI kit for Figma.
         - Apple Support, "Share and assign reminders on your iPhone or
           iPad", for what Reminders already does.
         - Therese Fessenden, NN/g, Design Systems 101: the definition and
           the three parts.
         - Page Laubheimer, NN/g, on wireflows.
         - Figma Help Center, Guide to auto layout.
         - The course's own Using AI policy, quoted from this file.
         - skills/design-system-screens/SKILL.md, the class skill for
           students building with AI. Its Figma MCP details are from
           Figma's mcp-server-guide and tools reference.
         Image credits in img/w5/_credits.json.
         ------------------------------------------------------------------ */
      slides: [
        { layout: "title" },

        /* ========== 01 CRITIQUE ========== */
        /* Add this week's research plans here as `columns` slides, word
           for word and unnamed, the same way Week 4 did the design
           statements. */
        { layout: "section", text: "Critique", num: "01" },
        {
          layout: "points",
          heading: "Ask about each one",
          points: [
            "Do the methods match what they need to know?",
            "Are they talking to people who have the problem?",
            "Would any question get a “yes” no matter what?",
            "What will they know after that they don't know now?",
          ],
        },

        /* ========== 02 FROM IDEA TO SCREENS ========== */
        { layout: "section", text: "From idea to screens", num: "02" },
        {
          layout: "figure",
          src: "img/w4/double-diamond.jpg",
          caption: "The double diamond, after the UK Design Council",
          tap: "\u{1F4CD} this week: Develop",
        },
        {
          layout: "two",
          heading: "Where you are",
          left: { label: "Last week", body: "Research.\nWho it's for, and what's wrong." },
          right: { label: "This week", body: "Turn your idea into screens.\nThen make them look real." },
        },
        {
          layout: "points",
          heading: "Draw the flow first",
          points: [
            "Start where they start, not on your feature.",
            "One box per screen.",
            "One arrow per action.",
            "Mark where they could leave.",
          ],
        },
        {
          layout: "statement",
          text: "Open app → Set budget → See three picks → Order",
          sub: "Example flow for Lena. Four screens.",
        },
        {
          layout: "statement",
          text: "Count the screens.",
          sub: "That's how many you need to build. Every extra one is a place someone can give up.",
        },
        {
          layout: "figure",
          src: "img/w5/paper-prototype.jpg",
          caption: "A paper wireframe. Photo by Sage Ross, CC BY-SA 4.0, Wikimedia Commons",
        },
        {
          layout: "two",
          heading: "A wireframe",
          left: { label: "Shows", body: "What is on the screen.\nWhere it goes.\nWhat matters most." },
          right: { label: "Leaves out", body: "Colour.\nFonts.\nPhotos.\nIcons." },
        },
        {
          layout: "statement",
          text: "Use real words, not lorem ipsum.",
          sub: "“Thai Basil, $13.80 total, 25 min” tells you if it fits. Squiggles don't.",
        },
        {
          layout: "statement",
          text: "Find your key screen.",
          sub: "The one where your feature happens. Most of your time goes here.",
        },
        {
          layout: "columns",
          heading: "Explore it: three versions",
          items: [
            { label: "Version 1", body: "Three cards.", list: ["One per pick", "Price big"] },
            { label: "Version 2", body: "A short list.", list: ["Price on the right", "More fits on screen"] },
            { label: "Version 3", body: "One at a time.", list: ["Swipe for the next", "Fastest to decide"] },
          ],
        },
        {
          layout: "statement",
          text: "Keep the versions you didn't pick.",
          sub: "They go in the Explorations section of your case study, with why you dropped them.",
        },
        {
          layout: "exercise",
          heading: "In your group",
          prompt: "Draw your flow. Then sketch three versions of your key screen and pick one.",
          time: "15 min",
        },

        /* ========== 03 DESIGN SYSTEM: IPHONE ========== */
        /* Definition and three parts: Therese Fessenden, NN/g, Design
           Systems 101. Apple's side: Apple Design Resources ("Design apps
           accurately and quickly using official Apple design templates...")
           and the Human Interface Guidelines, whose Foundations, Components
           and Patterns sections line up with NN/g's three parts. Component
           definitions are the HIG's own first lines, word for word. Images
           are from the HIG, credited in img/w5/_credits.json. */
        { layout: "section", text: "Design for iPhone", num: "03" },
        {
          layout: "quote",
          quote: "A design system is a complete set of standards intended to manage design at scale using reusable components and patterns.",
          attribution: "Therese Fessenden, Nielsen Norman Group",
        },
        {
          layout: "statement",
          text: "Apple publishes theirs.",
          sub: "The Human Interface Guidelines, and an iOS UI kit for Figma. Free.",
        },
        {
          layout: "columns",
          heading: "Three parts, and where Apple keeps them",
          items: [
            { label: "Style guide", body: "How it looks.", list: ["HIG: Foundations", "Colour, typography, layout, SF Symbols"] },
            { label: "Component library", body: "The pieces.", list: ["HIG: Components", "The iOS UI kit for Figma"] },
            { label: "Pattern library", body: "How pieces go together.", list: ["HIG: Patterns", "Searching, onboarding, loading, settings"] },
          ],
        },
        {
          layout: "points",
          heading: "Get the kit",
          points: [
            "developer.apple.com/design/resources",
            "Download the iOS UI kit for Figma.",
            "Install SF Symbols and SF Pro. The kit uses both.",
            "Copy the parts you need into your own file.",
          ],
        },
        {
          layout: "statement",
          text: "Even if your app isn't Apple's.",
          sub: "Instagram and bCourses on iPhone still use iOS parts: the status bar, tab bar, sheets, keyboard and alerts.",
        },
        {
          layout: "two",
          heading: "Start from the kit, then match the app",
          left: { label: "From the kit", body: "Status bar.\nKeyboard.\nSheets, alerts, lists." },
          right: { label: "From the app", body: "Its colours.\nIts icons.\nIts own buttons and cards." },
        },
        {
          layout: "points",
          heading: "Not on iPhone?",
          points: [
            "Android: Google's Material 3, also with a Figma kit.",
            "bCourses on the web: Canvas publishes Instructure UI.",
            "Anything else: screenshot it and rebuild only the parts you need.",
          ],
        },
        {
          layout: "exercise",
          heading: "In your group",
          prompt: "Download the iOS UI kit. Put it in your Figma file, next to screenshots of your app.",
          time: "5 min",
        },

        /* ========== 04 WIREFRAME TO VISUAL DESIGN ========== */
        /* Numbers and quoted lines are from the HIG: Typography (iOS
           default 17 pt, minimum 11 pt, and the text style names),
           Accessibility (iOS controls 44x44 pt default, 28x28 pt minimum),
           Color, and Layout (safe area). Week 2 taught colour, type and
           grid, so this only maps that onto iPhone. */
        { layout: "section", text: "From wireframe to visual design", num: "04" },
        {
          layout: "statement",
          text: "Same layout. Now make it look like it belongs.",
          sub: "Week 2 still applies: hierarchy, colour, type and grid. The kit gives you good defaults.",
        },
        {
          layout: "columns",
          heading: "Four things change",
          items: [
            { label: "Hierarchy", body: "What gets seen first." },
            { label: "Type", body: "Apple's text styles." },
            { label: "Colour", body: "System colours, one accent." },
            { label: "Spacing", body: "Edges, gaps, safe area." },
          ],
        },
        {
          layout: "points",
          heading: "Hierarchy",
          points: [
            "One main thing per screen.",
            "One primary action. Make it the most obvious thing.",
            "Squint at it. What do you see first?",
          ],
        },
        {
          layout: "statement",
          text: "Use Apple's text styles, not made-up sizes.",
          sub: "Large Title, Title 1 to 3, Headline, Body, Callout, Subhead, Footnote, Caption. They're in the kit.",
        },
        {
          layout: "two",
          heading: "Text size on iPhone",
          left: { label: "Default", body: "17 pt" },
          right: { label: "Minimum", body: "11 pt" },
        },
        {
          layout: "quote",
          quote: "Using system colors is a convenient way to make your experience feel at home on the device.",
          attribution: "Apple Human Interface Guidelines",
        },
        {
          layout: "points",
          heading: "Colour",
          points: [
            "Start in greyscale.",
            "Add one accent colour, for actions.",
            "Check it in dark mode.",
            "Never let colour be the only way something is said.",
          ],
        },
        {
          layout: "points",
          heading: "Spacing",
          points: [
            "Line things up on the same left edge.",
            "The same gap between the same kind of thing.",
            "More space between groups than inside them.",
            "Keep content in the safe area, clear of the status bar and home indicator.",
          ],
        },
        {
          layout: "two",
          heading: "Make it tappable",
          left: { label: "Default control size", body: "44 × 44 pt" },
          right: { label: "Minimum", body: "28 × 28 pt" },
        },
        {
          layout: "points",
          heading: "Before you call a screen done",
          points: [
            "Real words and numbers in it.",
            "Every size is a text style.",
            "Every colour is from the kit or the app.",
            "Nothing smaller than 44 pt that you need to tap.",
          ],
        },

        /* ========== 05 EXAMPLE ========== */
        /* A worked example on an Apple app, so every part of it is in the
           kit. Reminders already lets you share a list and assign a
           reminder to someone; reassigning is done by hand (Apple Support,
           "Share and assign reminders on your iPhone or iPad"). The
           roommates, research and feature are made up for teaching, the
           same way Lena was. */
        { layout: "section", text: "Example: a feature for Reminders", num: "05" },
        {
          layout: "statement",
          text: "Example: Reminders, for roommates.",
          sub: "Made up for teaching, the way Lena was. Every part of it comes from Apple's kit.",
        },
        {
          layout: "two",
          heading: "Narrow user, narrow problem",
          left: { label: "Who", body: "Students sharing an apartment.\nThree to five people." },
          right: { label: "Problem", body: "Chores repeat every week.\nNobody remembers whose turn it is." },
        },
        {
          layout: "points",
          heading: "Example research",
          points: [
            "Five interviews: “Tell me about the last time the trash didn't go out.”",
            "Workarounds: a group chat, a whiteboard, a spreadsheet nobody opens.",
            "What they do instead: whoever cares most does it.",
          ],
        },
        {
          layout: "two",
          heading: "What Reminders already does",
          left: { label: "Already there", body: "Share a list.\nAssign a reminder to someone." },
          right: { label: "Still by hand", body: "When it's done, someone has to reassign it.\nSo nobody does." },
        },
        {
          layout: "statement",
          text: "The feature: take turns.",
          sub: "When a repeating reminder is done, it's assigned to the next person.",
        },
        {
          layout: "statement",
          text: "Shared list → New reminder → Repeat weekly → Take turns → Done",
          sub: "The flow. Five steps, one of them new.",
        },
        {
          layout: "statement",
          text: "Now build each step from the kit.",
          sub: "Look up each part in the HIG before you draw anything.",
        },
        {
          layout: "visual",
          side: "right",
          heading: "The shared list: a list",
          body: "“Lists and tables present data in one or more columns of rows.” Apple HIG",
          points: [
            "One row per chore.",
            "Who's next, in grey on the right.",
          ],
          src: "img/w5/apple/disclosure-indicator-in-list.png",
          caption: "A grouped list. Apple Human Interface Guidelines",
        },
        {
          layout: "visual",
          side: "right",
          heading: "New reminder: a sheet",
          body: "“A sheet helps people perform a scoped task that’s closely related to their current context.” Apple HIG",
          points: [
            "Cancel on the left, Done on the right.",
            "Swipe down to dismiss.",
          ],
          src: "img/w5/apple/sheets-buttons-placement-cancel-done.png",
          caption: "Cancel and Done in a sheet. Apple Human Interface Guidelines",
        },
        {
          layout: "visual",
          side: "right",
          heading: "Take turns: a toggle",
          body: "“A toggle lets people choose between a pair of opposing states, like on and off, using a different appearance to indicate each state.” Apple HIG",
          points: [
            "One new row in the sheet.",
            "Turn it on, then pick the order.",
          ],
          src: "img/w5/apple/toggles-ios-default-color.png",
          caption: "Switches in list rows. Apple Human Interface Guidelines",
        },
        {
          layout: "columns",
          heading: "The whole feature, in parts",
          items: [
            { label: "List", body: "From the kit.", list: ["The shared list", "Who goes in what order"] },
            { label: "Sheet", body: "From the kit.", list: ["New reminder", "Cancel and Done"] },
            { label: "Toggle", body: "From the kit.", list: ["Take turns"] },
            { label: "New", body: "Just one thing.", list: ["The words: “Take turns”, “Next: Sam”"] },
          ],
        },
        {
          layout: "statement",
          text: "The new part is small.",
          sub: "One row and two words. The rest already exists, so it looks like Apple shipped it.",
        },
        {
          layout: "points",
          heading: "Check the HIG for each part",
          points: [
            "When to use it, and when not to.",
            "Where its buttons go.",
            "How it looks in dark mode.",
            "What happens with bigger text.",
          ],
        },
        {
          layout: "site",
          heading: "The Human Interface Guidelines",
          label: "Lists and tables",
          src: "https://developer.apple.com/design/human-interface-guidelines/lists-and-tables",
          body: "Scroll it. Every component has a page like this: what it's for, best practices, and each platform.",
        },
        {
          layout: "points",
          heading: "Then test it",
          points: [
            "“Make taking out the trash a weekly chore that rotates between three people.”",
            "“Find out whose turn it is this week.”",
            "Watch whether they find the toggle without help.",
          ],
        },
        {
          layout: "points",
          heading: "What to take from it",
          points: [
            "One user, one problem, one feature.",
            "Find what the app already does.",
            "Build from the kit. Make new only what's missing.",
            "Look up each part before you draw it.",
          ],
        },

        /* ========== 06 START BUILDING ========== */
        { layout: "section", text: "Start building", num: "06" },
        {
          layout: "statement",
          text: "You're adding to an app that already exists.",
          sub: "So you don't start from a blank canvas.",
        },
        {
          layout: "points",
          heading: "Start from the real app",
          points: [
            "Screenshot the screens around your feature.",
            "Drop them into Figma at actual size.",
            "Rebuild the one screen your feature changes.",
            "Design your feature inside it.",
          ],
        },
        {
          layout: "columns",
          heading: "Three ways to build it",
          items: [
            { label: "Figma", body: "Draw the screens, link them together.", list: ["Fastest to start", "Most of you, this project"] },
            { label: "Code", body: "HTML, CSS, JS, or SwiftUI.", list: ["Real scrolling, real typing", "If someone in your group can"] },
            { label: "AI tools", body: "Describe it, get a working draft.", list: ["Fast first draft", "You still make every decision"] },
          ],
        },
        {
          layout: "statement",
          text: "Using AI: say where you used it.",
          sub: "“A prototype generated in one prompt with no account of the decisions inside it is not an assignment, it is a screenshot.” Course policy",
        },
        /* The skill lives in this repo at skills/design-system-screens,
           with install steps in skills/README.md. */
        {
          layout: "statement",
          text: "Building with AI? Use the class skill.",
          sub: "Instructions you give your AI agent so it builds with your app's real design system.",
        },
        {
          layout: "points",
          heading: "What it does",
          points: [
            "Pulls the design system into CSS: real colours, type, spacing.",
            "Builds only the components your flow needs.",
            "One HTML file per screen, linked into a prototype.",
            "Sends it into Figma, if you want.",
            "Asks you before every design choice.",
          ],
        },
        {
          layout: "statement",
          text: "Its log is your Design decisions section.",
          sub: "decisions.md: what you asked for, what it made, what you kept, and why.",
        },
        {
          layout: "points",
          heading: "Get it",
          points: [
            "The skills folder in the course repo on GitHub.",
            "Claude Code: put it in .claude/skills/ in your project.",
            "Then say: “Use the design-system-screens skill.”",
          ],
        },
        {
          layout: "columns",
          heading: "Fidelity, over the next two weeks",
          items: [
            { label: "Low", body: "Paper or grey boxes.", list: ["Minutes", "Today"] },
            { label: "Mid", body: "Real layout and words, greyscale.", list: ["Hours", "This week"] },
            { label: "High", body: "Looks real, clicks through.", list: ["Days", "By Oct 29"] },
          ],
        },

        /* ========== 07 FIGMA BASICS ========== */
        /* Auto layout wording from the Figma Help Center. */
        { layout: "section", text: "Figma basics", num: "07" },
        {
          layout: "points",
          heading: "Five things to learn first",
          points: [
            "Frames: one per screen, set to an iPhone size.",
            "Auto layout: things that stack and space themselves.",
            "Components: build a button once, use it everywhere.",
            "Styles: name your colours and text sizes.",
            "Prototype mode: link screens together.",
          ],
        },
        {
          layout: "statement",
          text: "One frame per screen.",
          sub: "Pick one phone size and use it for every screen.",
        },
        {
          layout: "quote",
          quote: "Elements in an auto layout frame are automatically arranged in a frame based on direction, spacing, padding, alignment, and other auto layout properties.",
          attribution: "Figma Help Center",
        },
        {
          layout: "two",
          heading: "Why auto layout",
          left: { label: "Without it", body: "Change a word.\nNudge everything below it by hand." },
          right: { label: "With it", body: "Change a word.\nEverything moves on its own." },
        },
        {
          layout: "two",
          heading: "Why components",
          left: { label: "Without them", body: "Twelve copies of a button.\nChange one, then eleven more." },
          right: { label: "With them", body: "One main button.\nChange it once, all twelve update." },
        },
        {
          layout: "points",
          heading: "Name things as you go",
          points: [
            "Screens: “01 Home”, “02 Set budget”, “03 Picks”.",
            "Layers you'll click on.",
            "One page for explorations, one for the prototype.",
          ],
        },

        /* ========== 08 MAKE IT CLICKABLE ========== */
        { layout: "section", text: "Make it clickable", num: "08" },
        {
          layout: "points",
          heading: "In prototype mode",
          points: [
            "Pick the starting screen.",
            "Drag from a button to the screen it opens.",
            "Choose what triggers it: on tap.",
            "Press play, and use it like a user would.",
          ],
        },
        {
          layout: "statement",
          text: "Wire your flow, screen by screen.",
          sub: "Each arrow in your flow becomes one link.",
        },
        {
          layout: "points",
          heading: "Test it on your phone",
          points: [
            "Open it in the Figma app.",
            "Hand it to someone in your group.",
            "Don't explain. Watch where they tap.",
          ],
        },
        {
          layout: "statement",
          text: "Record it running.",
          sub: "Your case study needs video of the prototype, not static screens. Start recording now.",
        },

        /* ========== 09 PROTOTYPE WHAT MATTERS ========== */
        { layout: "section", text: "Prototype only what matters", num: "09" },
        {
          layout: "statement",
          text: "Build the path, not the whole app.",
          sub: "Your feature only. Everything else can be a screenshot.",
        },
        {
          layout: "two",
          heading: "Happy path first",
          left: { label: "Build first", body: "The one path your persona takes.\nStart to finish." },
          right: { label: "Then add", body: "What happens when it goes wrong." },
        },
        {
          layout: "columns",
          heading: "Screens people forget",
          items: [
            { label: "Empty", body: "Nothing there yet.", list: ["“Nothing under $15 near you.”"] },
            { label: "Loading", body: "Waiting.", list: ["Finding your picks…"] },
            { label: "Error", body: "Something broke.", list: ["“Card declined.”"] },
            { label: "Done", body: "It worked.", list: ["“Order placed. 25 min.”"] },
          ],
        },
        {
          layout: "statement",
          text: "Real content, not perfect content.",
          sub: "Real restaurant names, real prices, a long name that wraps. That's what breaks a layout.",
        },
        {
          layout: "points",
          heading: "When you're stuck",
          points: [
            "Look at how the real app does something similar.",
            "Make it ugly and working first.",
            "Ask: what would Lena tap next?",
          ],
        },

        /* ========== 10 IN CLASS ========== */
        { layout: "section", text: "Build your first screen", num: "10" },
        {
          layout: "visual",
          side: "right",
          heading: "In your group",
          body: "Before you leave, you should have:",
          points: [
            "One Figma file, everyone in it.",
            "Screenshots of the real app dropped in.",
            "Your flow, drawn.",
            "The first screen of your feature, rebuilt.",
          ],
          src: "img/w5/sketching-wireframes.jpg",
          caption: "Photo: Green Chameleon, CC0. Wikimedia Commons",
        },
        {
          layout: "exercise",
          heading: "In your group",
          prompt: "Set up your Figma file. Wireframe your flow. Build the first screen.",
          time: "Rest of class",
        },

        /* ========== 11 THIS WEEK ========== */
        { layout: "section", text: "This week", num: "11" },
        { layout: "assignment" },
        {
          layout: "points",
          heading: "What to hand in",
          points: [
            "A prototype someone can tap through, start to finish.",
            "Every screen in your flow, as a frame.",
            "Linked together: every button goes where it should.",
            "Your user flow, and any versions of your key screen you tried.",
          ],
        },
        {
          layout: "statement",
          text: "Rough is fine. Broken is not.",
          sub: "It doesn't have to look final. Someone has to be able to use it.",
        },
        {
          layout: "two",
          heading: "Where this is going",
          left: { label: "Oct 22", body: "Prototype in progress.\nBring it to class." },
          right: { label: "Oct 29", body: "Prototype running.\nPage live.\nEvery group presents." },
        },
      ],
    },

    {
      week: 6,
      date: "Oct 22",
      title: "Telling the story: case studies",
      status: "published",
      background: "img/w6/stars-background.jpg",
      summary: "",
      agenda: [
        "Critique of your prototypes",
        "Why a case study",
        "How people read it",
        "The shape of a case study",
        "Part by part",
        "Writing it",
        "Pictures and video",
        "A real one",
        "Headings first",
        "Example case study, with Julia",
      ],
      readings: [
        {
          title: "An Introduction to Case Studies for Designers",
          author: "Jenny B Kowalski, Tyler School of Art and Architecture",
          kind: "Post",
          url: "https://medium.com/tylerdi/an-introduction-to-case-studies-for-designers-80e1abc50b8f",
          note: "The basic structure, how a case study differs from a pitch, and how to get the writing done. Most of tonight comes from here.",
        },
        {
          title: "5 Steps to Creating a UX-Design Portfolio",
          author: "Rachel Krause, Nielsen Norman Group",
          kind: "Post",
          url: "https://www.nngroup.com/articles/ux-design-portfolios/",
          note: "What 204 people who hire designers said they look for, and the seven things a case study should cover.",
        },
        {
          title: "How to write a UX portfolio case study",
          author: "Erik D. Kennedy, Learn UI Design",
          kind: "Post",
          url: "https://learnui.design/blog/great-ux-ui-portfolio-case-study.html",
          note: "The other side of the argument: lead with the result, and show decisions, not process. Full of real examples.",
        },
        {
          title: "The Layer-Cake Pattern of Scanning Content on the Web",
          author: "Kara Pernice, Nielsen Norman Group",
          kind: "Post",
          optional: true,
          url: "https://www.nngroup.com/articles/layer-cake-pattern-scanning/",
          note: "Optional. Why your headings matter more than your paragraphs, with the eyetracking to prove it.",
        },
        {
          title: "Duolingo Feature",
          author: "Megan Archer",
          kind: "Post",
          optional: true,
          url: "https://www.meganarcherux.com/ux-work/duolingo-feature",
          note: "Optional. The case study we take apart in class. Same brief as Project 1.",
        },
        {
          title: "Case Study Club",
          author: "Case Study Club",
          kind: "Post",
          optional: true,
          url: "https://www.casestudy.club/",
          note: "Optional. A library of real case studies. Find one for an app like yours and read only its headings.",
        },
        {
          title: "case-study-page",
          author: "DES 198",
          kind: "Skill",
          optional: true,
          url: "https://github.com/julialiu05/Intro-to-Product-design/tree/main/skills",
          note: "Optional, for building with AI. Lays your own material out as the nine-part page. It never writes your words for you.",
        },
      ],
      assignment: {
        title: "Case study page and prototype",
        due: "Thu Oct 29, in class",
        dueDate: "2026-10-29",
        body: "As a group: your Project 1 case study, live on the web, in the nine parts, with video of your prototype running. Then present it in class.",
        deliverable: "One link per group, every name on it: your live page and your prototype.",
      },
      materials: [],
      /* ------------------------------------------------------------------
         Order: critique, teach, a real example, group work, then Julia
         walks through her own case study live. About 45 minutes of
         teaching before the walkthrough.

         Lena and the delivery app from Weeks 4 and 5 are the running
         example again, so the nine parts are shown on a project students
         already know. Her overview, quotes, test result and decisions are
         made up for teaching and labelled as examples.

         Sources, with wording kept where a slide quotes them:
         - Jenny B Kowalski, "An Introduction to Case Studies for
           Designers", TylerD&I on Medium, Oct 13 2020: Designer A and B,
           the five-part structure, case study vs pitch, the four writing
           steps (from Scott Kubie, Writing for Designers, A Book Apart
           2018), Taylor Nguyen on what isn't on the screen, Tobias van
           Schneider on personas, proofreading vs editing.
         - Rachel Krause, NN/g, "5 Steps to Creating a UX-Design
           Portfolio", 2019: the survey of 204 hiring managers, their
           quotes, the seven case study elements, advice for students.
         - Megan Chan, NN/g, "UX Hiring: Insights from a Design
           Recruiter", 2026: Hang Xu on who reads it first.
         - Jakob Nielsen, NN/g, "How Little Do Users Read?", 2008: 28% at
           most, 20% more likely.
         - Kara Pernice, NN/g: F-shaped pattern (2017) and layer-cake
           pattern (2019), heatmaps and the advice that goes with them.
         - Amy Schade, NN/g, "Inverted Pyramid", 2018.
         - Erik D. Kennedy, Learn UI Design, "How to write a UX portfolio
           case study", 2024: sales pitch, lead with the end, decisions
           not process, annotate, two next steps.
         - Google, "UX design portfolio tips": provide context.
         - Megan Archer, "Duolingo Feature": section headings, research
           and test numbers as published on her page.
         - skills/case-study-page/SKILL.md, the class skill.
         Image credits in img/w6/_credits.json.
         ------------------------------------------------------------------ */
      slides: [
        { layout: "title" },

        /* ========== 01 CRITIQUE ========== */
        /* Add this week's prototypes here as `figure`, `gallery` or `site`
           slides, unnamed, the same way earlier weeks did. */
        { layout: "section", text: "Critique", num: "01" },
        {
          layout: "statement",
          text: "Show us your projects so far.",
        },
        {
          layout: "points",
          heading: "Ask about each one",
          points: [
            "What was the hardest decision, and what did you choose?",
            "What did you try that didn't work?",
            "What surprised you along the way?",
            "Does it solve the problem in their design statement?",
            "Could you use it without them explaining?",
          ],
        },

        /* ========== 02 WHY A CASE STUDY ========== */
        { layout: "section", text: "Why a case study", num: "02" },
        {
          layout: "two",
          heading: "Two portfolios, same work",
          left: { label: "Designer A", body: "Big images.\nA one-sentence description of the project." },
          right: { label: "Designer B", body: "The problem they were solving.\nThe steps they took to solve it." },
        },
        {
          layout: "statement",
          text: "The work is the same. Which designer do you understand?",
          sub: "Jenny B Kowalski",
        },
        {
          layout: "statement",
          text: "A case study shows how you think.",
          sub: "How you approach problems, how you communicate, and how you respond when things go wrong.",
        },
        /* Reasons from NN/g (Krause: "picture you on their team", and
           rejected options show "you can work within real constraints"),
           Google's portfolio tips ("in the absence of presenting your
           portfolio") and Kowalski (how you communicate). */
        {
          layout: "points",
          heading: "Why the process matters to them",
          points: [
            "They can't watch you work. The page is the only way to see how you think.",
            "Final screens look alike. Your reasons don't.",
            "It shows you can work with real limits, dead ends, and being wrong.",
            "They can picture you on their team.",
            "A clear page reads as clear thinking. A messy one, as messy thinking.",
          ],
        },
        {
          layout: "two",
          heading: "A case study is not a pitch",
          left: { label: "Pitch", body: "Who, what, and why.\nSells the potential." },
          right: { label: "Case study", body: "Adds how.\nThe process, the problems, what you learned." },
        },
        {
          layout: "quote",
          quote: "Oftentimes, you're being evaluated by a recruiter who's never done design before.",
          attribution: "Hang Xu, design recruiter, on the NN/g UX Podcast",
        },
        {
          layout: "columns",
          heading: "Who reads it",
          items: [
            { label: "A recruiter", body: "Not a designer.", list: ["Skims", "Wants the point fast"] },
            { label: "A hiring manager", body: "A designer.", list: ["Wants your reasons", "Reads the parts that matter"] },
            { label: "You, later", body: "In an interview.", list: ["Walks you through your own story"] },
          ],
        },
        {
          layout: "statement",
          text: "So what do they want to see?",
          sub: "Nielsen Norman Group asked 204 people who hire designers.",
        },
        {
          layout: "two",
          heading: "What they said",
          left: { label: "Show the value", body: "“Show me how you started with an opportunity and produced real value for a user and the organization.”" },
          right: { label: "Show the mess", body: "“Don't just show me the finished product.”" },
        },
        {
          layout: "statement",
          text: "Every reader wants the same thing: your reasons, not just your result.",
          sub: "The recruiter needs them fast. The designer needs them clear. You need them in the interview.",
        },
        /* Hang Xu, in Megan Chan's NN/g article: "for each hour the hiring
           manager spends in evaluating us, we're spending probably 30
           hours, maybe", and at least "more than 10 to 1". */
        {
          layout: "statement",
          text: "They spend minutes on what took you weeks.",
          sub: "Design recruiter Hang Xu guesses candidates put in 10 to 30 hours for every hour a hiring manager spends looking.",
        },
        {
          layout: "points",
          heading: "So in those minutes, the page has to show",
          points: [
            "The problem, in one sentence.",
            "What you made, working.",
            "Why you made it that way.",
            "What went wrong, and what you changed.",
          ],
        },
        {
          layout: "statement",
          text: "If your reasons are buried in a paragraph, they don't get read.",
          sub: "Here's how people actually read a page.",
        },

        /* ========== 03 HOW PEOPLE READ IT ========== */
        { layout: "section", text: "How people read it", num: "03" },
        {
          layout: "statement",
          text: "People read about 20% of the words on a web page.",
          sub: "Write 500 words, and they read about 100. Jakob Nielsen, Nielsen Norman Group, from 45,237 page views.",
        },
        {
          layout: "figure",
          src: "img/w6/f-pattern-heatmap.jpg",
          caption: "The F-shaped pattern: a few lines read across, then down the left edge. Kara Pernice, Nielsen Norman Group",
        },
        {
          layout: "visual",
          side: "right",
          heading: "The layer-cake pattern",
          body: "Eyes stop on the headings and skip most of the text between them.",
          points: [
            "NN/g calls it the most effective way to scan.",
            "It only works when the headings say something.",
          ],
          src: "img/w6/layer-cake-heatmap.jpg",
          caption: "Layer-cake pattern. Kara Pernice, Nielsen Norman Group",
        },
        {
          layout: "statement",
          text: "Write it to be scanned.",
          sub: "The headings tell the story. The paragraphs are for the people who stop.",
        },
        {
          layout: "points",
          heading: "So",
          points: [
            "Put the most important points first.",
            "Start each heading with the words that carry the most information.",
            "Bold the key words.",
            "Bullets for lists and steps.",
            "Cut what isn't needed.",
          ],
        },
        {
          layout: "two",
          heading: "Make each heading say what you found",
          left: { label: "Instead of a label", body: "Research\n\nTesting\n\nIteration" },
          right: { label: "Write the finding", body: "Students give up after scrolling 40 restaurants\n\n4 of 5 testers missed the budget button\n\nWe moved the budget button to the top" },
        },
        {
          layout: "statement",
          text: "Read only your headings. Do they tell the whole story?",
          sub: "Problem, what you learned, what you changed. Someone who skims should still get it.",
        },

        /* ========== 04 THE SHAPE ========== */
        { layout: "section", text: "The shape of a case study", num: "04" },
        {
          layout: "points",
          heading: "The basic structure",
          points: [
            "Introduction: the project in a sentence or two, and who was on the team.",
            "Reframe the problem: what was the brief, and what was your take on it?",
            "Your approach: sketches, flows, drafts. What worked, what didn't.",
            "Final deliverables: the finished thing, as screens, prototype, recordings.",
            "Conclusion: what's next, and what you'd improve with more time.",
          ],
        },
        {
          layout: "columns",
          heading: "Project 1's nine parts follow the same structure",
          items: [
            { label: "Introduction", list: ["Overview"] },
            { label: "Final deliverables", list: ["Solution", "Core flows"] },
            { label: "Problem and approach", list: ["Research", "Explorations", "Prototyping and testing", "Design decisions"] },
            { label: "Conclusion", list: ["Constraints", "Reflections"] },
          ],
        },
        {
          layout: "two",
          heading: "Two kinds of advice",
          left: { label: "Tell a story", body: "“The most interesting case studies tell a story.”\nJenny B Kowalski" },
          right: { label: "Sell it", body: "“Your project case study isn't a story, it's a sales pitch.”\nErik D. Kennedy" },
        },
        {
          layout: "statement",
          text: "Do both: the ending first, then the story.",
          sub: "That's why Solution comes second, before Research.",
        },
        {
          layout: "quote",
          quote: "The most important information (or what might even be considered the conclusion) is presented first.",
          attribution: "Amy Schade, Nielsen Norman Group, on the inverted pyramid",
        },
        {
          layout: "points",
          heading: "The top of the page",
          points: [
            "A title that says what it is.",
            "One sentence: the app, the problem, the feature.",
            "Role, timeline, team, tools.",
            "The prototype, running.",
          ],
        },
        {
          layout: "statement",
          text: "If they read nothing else, would they know what you did?",
          sub: "Google's portfolio advice: someone should know the exact problem and solution without having to ask.",
        },

        /* ========== 05 PART BY PART ========== */
        /* Lena's overview, quote, test result and decisions are made up
           for teaching, the same way she was in Weeks 4 and 5. */
        { layout: "section", text: "Part by part", num: "05" },
        {
          layout: "statement",
          text: "Example: Lena's delivery app, as a case study.",
          sub: "Made up for teaching, the way Lena was. Same project, written up.",
        },
        {
          layout: "two",
          heading: "Overview",
          left: { label: "Vague", body: "“We redesigned a food delivery app to improve the user experience.”" },
          right: { label: "Specific", body: "“Students who order late give up after scrolling 40 restaurants. We added a budget mode: set $15, see three picks.”" },
        },
        {
          layout: "statement",
          text: "Solution: show it working.",
          sub: "Video of the prototype, not static screens. Muted, short, and it plays on a phone.",
        },
        {
          layout: "statement",
          text: "Open app → Set budget → See three picks → Order",
          sub: "Core flows: one line on what they're trying to do, then the video of it.",
        },
        {
          layout: "points",
          heading: "Research",
          points: [
            "Who you talked to, and how many.",
            "Their words, quoted exactly.",
            "What surprised you.",
            "The finding, not just the method.",
          ],
        },
        {
          layout: "two",
          heading: "Be specific, and honest about how many",
          left: { label: "Vague", body: "“Most users found browsing frustrating.”" },
          right: { label: "Specific", body: "“4 of the 5 students we talked to had closed the app without ordering that week.”" },
        },
        {
          layout: "statement",
          text: "Five people is not 80%.",
          sub: "With a small group, give the count. A percentage makes it sound bigger than it was.",
        },
        {
          layout: "visual",
          side: "right",
          heading: "Show the artifact, say what it changed",
          points: [
            "Not just “we made a journey map.”",
            "“The low point was Browse, so that's where the feature goes.”",
          ],
          src: "img/w4/journey-map-mobile-plan.jpg",
          caption: "Jumping Jamie switches mobile plans. Nielsen Norman Group",
        },
        {
          layout: "quote",
          quote: "I'm curious to know what isn't in the design and why, just as much as I'd like to know why elements made it in.",
          attribution: "Hiring manager, NN/g survey",
        },
        {
          layout: "columns",
          heading: "Explorations: the versions you dropped",
          items: [
            { label: "Version 1", body: "Three cards.", list: ["Kept", "Prices easy to compare"] },
            { label: "Version 2", body: "A short list.", list: ["Dropped", "Looked like the 40 restaurants again"] },
            { label: "Version 3", body: "One at a time.", list: ["Dropped", "Testers swiped past the one they wanted"] },
          ],
        },
        {
          layout: "two",
          heading: "Prototyping and testing",
          left: { label: "What broke", body: "4 of 5 didn't see the budget button.\nIt was under the search bar." },
          right: { label: "What we changed", body: "Moved it to the top of the home screen.\nRetested: 5 of 5 found it." },
        },
        {
          layout: "statement",
          text: "Before and after, side by side.",
          sub: "The page is graded on being honest about what went wrong. This is where you show it.",
        },
        {
          layout: "points",
          heading: "Design decisions: three or four that mattered",
          points: [
            "What you chose.",
            "What you turned down.",
            "Why.",
          ],
        },
        {
          layout: "two",
          heading: "Example decision",
          left: { label: "Chose", body: "Three picks.\nNot ten." },
          right: { label: "Why", body: "Lena gives up when there's too much choice. Three fit on one screen without scrolling." },
        },
        {
          layout: "quote",
          quote: "It is in the things not shown on the screen that makes us designers.",
          attribution: "Taylor Nguyen, UX Planet",
        },
        {
          layout: "two",
          heading: "Don't describe the picture",
          left: { label: "Describes", body: "“Users enter their budget here.”" },
          right: { label: "Explains", body: "“Budget comes first, because price was the reason 4 of 5 gave up.”" },
        },
        {
          layout: "statement",
          text: "Put the why next to the picture.",
          sub: "A short note pointing at the part it explains. Erik Kennedy calls this annotating.",
        },
        {
          layout: "points",
          heading: "Constraints",
          points: [
            "Time: three weeks.",
            "Access: no real restaurant or order data.",
            "Skill: first time in Figma.",
            "Scope: one feature, one persona.",
          ],
        },
        {
          layout: "statement",
          text: "Student project? Say what isn't real.",
          sub: "NN/g's advice for students: acknowledge the unrealistic parts in the description.",
        },
        {
          layout: "points",
          heading: "Reflections",
          points: [
            "What you'd redo.",
            "What you'd test next, with more time.",
            "Where you used AI, and where you overruled it.",
          ],
        },

        /* ========== 06 WRITING IT ========== */
        /* Kubie's four steps and the quotes, as Kowalski gives them. */
        { layout: "section", text: "Writing it", num: "06" },
        {
          layout: "statement",
          text: "“Writing is always hard.”",
          sub: "Scott Kubie, Writing for Designers. Even for writers. So break it into steps.",
        },
        {
          layout: "columns",
          heading: "Four steps",
          items: [
            { label: "Prepare", body: "Collect your process.", list: ["Notes, sketches, drafts", "The nine parts as an outline"] },
            { label: "Compose", body: "Get it all down.", list: ["Something in every section", "Don't make it good yet"] },
            { label: "Edit", body: "Fix what it says.", list: ["Cut, simplify, reorder", "Read it out loud"] },
            { label: "Finish", body: "Proofread.", list: ["Someone new reads it", "Then it's done"] },
          ],
        },
        {
          layout: "statement",
          text: "Step 1, Prepare: the outline is a wireframe for your writing.",
          sub: "Gather your notes, sketches and drafts. Use the nine parts as the outline. Jenny B Kowalski",
        },
        {
          layout: "statement",
          text: "Step 2, Compose: get it all down.",
          sub: "“To write quickly and to write everything.” Scott Kubie. Something in every section, even one line. Don't make it good yet.",
        },
        {
          layout: "two",
          heading: "Step 3, Edit: change what it says",
          left: { label: "Editing", body: "What it says.\nWhat's in it, what's cut, what order." },
          right: { label: "Not proofreading", body: "Spelling, grammar, facts.\nThat's step 4." },
        },
        {
          layout: "statement",
          text: "Most of editing is cutting.",
          sub: "“I want to understand your process, but I don't need to know your user persona better than I know my own mother.” Tobias van Schneider",
        },
        {
          layout: "points",
          heading: "How to edit",
          points: [
            "Sleep on it first.",
            "Read it out loud.",
            "Have someone outside your group read it.",
          ],
        },
        {
          layout: "points",
          heading: "Step 4, Finish: proofread, then stop",
          points: [
            "Proofread backwards, word by word.",
            "Click every link. Play every video.",
            "Then it's done.",
          ],
        },
        {
          layout: "statement",
          text: "Using AI to write it? The words are still yours.",
          sub: "Say where you used it. The page is graded on your reasons, and AI doesn't know them.",
        },

        /* ========== 07 PICTURES AND VIDEO ========== */
        { layout: "section", text: "Pictures and video", num: "07" },
        {
          layout: "visual",
          side: "right",
          heading: "Show real work, even if it's messy",
          body: "NN/g's advice for portfolios.",
          points: [
            "Sticky notes, sketches, whiteboards.",
            "Photograph them now, before they're gone.",
          ],
          src: "img/w4/affinity-wall.jpg",
          caption: "Affinity wall, Wikipedia usability study, 2009. Photo by Parul Vora, CC BY-SA 3.0",
        },
        {
          layout: "points",
          heading: "Every picture earns its place",
          points: [
            "One idea per section, one picture per idea.",
            "A caption that says what to notice.",
            "Crop to the part that matters.",
            "Real words in the screens, not lorem ipsum.",
          ],
        },
        {
          layout: "points",
          heading: "Video of the prototype",
          points: [
            "Under a minute per flow.",
            "Muted, and it still makes sense.",
            "A poster image, so something shows before it plays.",
            "Under about 10 MB, so it loads.",
          ],
        },

        /* ========== 08 A REAL ONE ========== */
        /* Section names and numbers as published on her page. 82% of 11
           people is 9; 63% is 7. */
        { layout: "section", text: "A real one", num: "08" },
        {
          layout: "site",
          heading: "Duolingo Feature, by Megan Archer",
          label: "meganarcherux.com",
          src: "https://www.meganarcherux.com/ux-work/duolingo-feature",
          body: "A feature added to an app she doesn't work for. Same brief as Project 1. Scroll it.",
        },
        {
          layout: "columns",
          heading: "Her sections",
          items: [
            { label: "Introduction", list: ["Problem and solution"] },
            { label: "Research", list: ["Survey, interviews, competitors"] },
            { label: "Define, ideate, design", list: ["Persona, flows, wireframes", "Hi-fi screens"] },
            { label: "Test and conclusion", list: ["Maze tests, then changes", "A link to the prototype"] },
          ],
        },
        {
          layout: "points",
          heading: "What it does well",
          points: [
            "The feature in one line, at the top.",
            "The prototype linked up front.",
            "Testing says what went wrong: 5 of 8 got stuck on the edit button.",
            "Then what changed because of it.",
          ],
        },
        {
          layout: "points",
          heading: "What you'd push on",
          points: [
            "11 people, given as percentages. 82% is 9 people.",
            "Headings are process steps, not findings.",
            "Branding choices say what, not what else was tried.",
          ],
        },
        {
          layout: "site",
          heading: "Find more",
          label: "casestudy.club",
          src: "https://www.casestudy.club/",
          body: "Find one for an app like yours. Read only the headings. Can you tell the story?",
        },

        /* ========== 09 HEADINGS FIRST ========== */
        { layout: "section", text: "Headings first", num: "09" },
        {
          layout: "exercise",
          heading: "In your group",
          prompt: "Write only the headings of your case study, one per part, each one a finding. Swap with another group. Can they tell you your story from the headings alone?",
          time: "10 min",
        },
        {
          layout: "points",
          heading: "Before it goes live",
          points: [
            "Every claim in Research has a source.",
            "Every quote is word for word.",
            "The video plays, muted, on a phone.",
            "Explorations shows at least one version you didn't pick.",
            "Testing says what went wrong.",
            "Reflections says where you used AI.",
            "Every link works.",
          ],
        },

        /* ========== 10 THIS WEEK ========== */
        { layout: "section", text: "This week", num: "10" },
        { layout: "assignment" },
        {
          layout: "points",
          heading: "Graded on",
          points: [
            "Evidence for the problem.",
            "Reasons behind the decisions.",
            "Prototype works.",
            "Page is honest about what went wrong.",
          ],
        },
        {
          layout: "statement",
          text: "Julia will now walk you through an example case study.",
        },
      ],
    },
    /* ------------------------------------------------------------------
       Week 7: Project 2, with AGI, Inc. The brief is their memo, "AGI
       Pendant x UC Berkeley DESINV 198", by Div Garg and William of AGI
       Inc., shared Nov 5, 2026. It is not on the site. The Project 2
       slides quote it rather than paraphrase it.

       The reveal film lives in img/w7/ at 1080p (the 4K master is in
       ~/Desktop/ipd-agi-reveal). It follows the deck's rule and stays
       locked until status is "published", so the reveal cannot leak
       before class.

       The deck: the Project 2 framing, then a lecture on designing a
       physical thing, written for a wearable with an AI assistant in it.
       No images yet. Add `figure` and `gallery` slides into img/w7/ once
       the photos are picked.
       ------------------------------------------------------------------ */
    {
      week: 7,
      date: "Nov 5",
      title: "IPD × AGI, Inc.",
      status: "published",
      /* The same wallpaper the reveal film ends on. */
      background: "img/wall-3.jpg",
      summary: "",
      agenda: [
        "Project 2 reveal",
        "The brief from AGI, Inc.",
        "What they started with, and the next product",
        "One company, four departments",
        "The 4 weeks",
        "Designing a physical thing",
        "Looks-like, works-like",
        "The body as the site",
        "Materials, and how things get made",
        "Inside a wearable",
        "Prototype with no budget",
        "Transparency and AI",
        "Choose your department",
      ],
      readings: [
        {
          title: "AGI, Inc.",
          author: "AGI, Inc.",
          kind: "Post",
          url: "https://theagi.company",
          note: "The partner. Look at what they have made before class.",
        },
        {
          title: "Ten principles for good design",
          author: "Dieter Rams, Vitsœ",
          kind: "Post",
          url: "https://www.vitsoe.com/us/about/good-design",
          note: "The ten lines every industrial designer has pinned up somewhere. Read them against the object you are about to design.",
        },
        {
          title: "Designing for watchOS",
          author: "Apple, Human Interface Guidelines",
          kind: "Post",
          url: "https://developer.apple.com/design/human-interface-guidelines/designing-for-watchos",
          note: "How Apple thinks about a thing worn on the body: glances, not sessions. Short, and most of it applies to any wearable.",
        },
        {
          title: "hangry: a hair clip that says it for you",
          author: "Marisa Chentakul, @meshtimes",
          kind: "Post",
          url: "https://littlebrat.vercel.app",
          note: "The example in class. A creative technologist in NYC making a wearable in public: a clip with a screen, a one-line site, a waitlist. Her Instagram has the clip on the subway.",
        },
        {
          title: "Designing for Wearables: 7 Rules and Best Practices",
          author: "Cynthia Vinney, UX Design Institute",
          kind: "Post",
          url: "https://www.uxdesigninstitute.com/blog/designing-for-wearables/",
          note: "Five-minute read. The challenges and rules on the Week 7 slides come from here: power, size, ergonomics, value, privacy, and glanceability.",
        },
        {
          title: "The Worst Product I've Ever Reviewed... For Now",
          author: "Marques Brownlee",
          kind: "Video",
          optional: true,
          url: "https://www.youtube.com/watch?v=TitZV6k8zfA",
          note: "Optional. The Humane Ai Pin, reviewed. Watch it for the list of things that have to be true before anyone wears an AI device twice.",
        },
        {
          title: "Making It: Manufacturing Techniques for Product Design",
          author: "Chris Lefteri, Laurence King",
          kind: "Book chapter",
          optional: true,
          note: "Optional. One process per spread: injection moulding, CNC, casting, sewing. Flip through it to see what a factory can and cannot do.",
        },
      ],
      /* Ideas in words, not sketches: the point is to think about the
         object before drawing it. Week 2 of the sprint is concepts, so these
         feed the department directions on Nov 12. */
      assignment: {
        title: "A mood board and an idea",
        due: "Thu Nov 12, 6:00pm",
        dueDate: "2026-11-12",
        body: "Come with a mood board for the next product, and one idea you're ready to talk about: your thinking, drawings, references, whatever got you there, on one page you can present from.",
        deliverable: "One page per person, posted before class and presented in class: the mood board on one side, the idea on the other.",
      },
      materials: [],
      videos: [
        {
          name: "IPD × AGI, Inc. reveal.mp4",
          kind: "Film",
          src: "img/w7/ipd-x-agi-reveal.mp4",
          poster: "img/w7/ipd-x-agi-reveal-poster.jpg",
          state: "1:39",
        },
      ],
      /* The memo from AGI, Inc. stays in its Google Doc until Julia says it
         can go on the public site. The three Read Mes below are resources
         for making the object and its page. Berkeley makerspace facts were
         checked on December 1, 2026 against the Jacobs, b.makerspace and
         Student Technology Services pages: re-check them each term. */
      docs: [
        {
          name: "Build your product page with AI.md",
          kind: "Read Me",
          state: "Optional",
          body: [
            "# Build your product page with AI",
            "",
            "Optional. A set of instructions you give an AI agent, so it helps you go from a",
            "rough idea for a physical product to a finished website that presents it.",
            "You do not need GitHub to use it.",
            "",
            "It is called the product-page skill. It works in seven steps:",
            "",
            "1. Finds and tests your idea with you.",
            "2. Brings in your own design.",
            "3. Plans the story the page tells.",
            "4. Chooses a look that fits your object.",
            "5. Builds the page, with a 3D model that changes as you scroll.",
            "6. Checks it on desktop and phone, and tells you what is weak.",
            "7. Helps you put it online.",
            "",
            "---",
            "",
            "## What you bring",
            "",
            "The design of the object is yours. The skill does not make it for you.",
            "Bring the best of these that you have:",
            "",
            "1. A 3D model from Fusion, Blender or another CAD tool, exported as .glb.",
            "2. Clean front and back views: renders, drawings, or photos of a prototype",
            "   on a plain background.",
            "3. Sketches with dimensions.",
            "",
            "Your page has to look different from the class example. The skill will",
            "push you to pick your own typeface, colours and layout.",
            "",
            "---",
            "",
            "## Way 1. Download it",
            "",
            "1. Download the folder:",
            "<https://intro-to-product-design.vercel.app/skills/product-page.zip>",
            "2. Double-click the zip to open it. You get a folder called product-page.",
            "3. Make a new folder for your project.",
            "4. Inside it, make a folder called .claude, and inside that a folder called",
            "   skills. Put product-page in there, so the file ends up at",
            "   .claude/skills/product-page/SKILL.md",
            "   On a Mac, folders that start with a dot are hidden. Press Command, Shift",
            "   and the full stop key in Finder to show them.",
            "5. Open Claude Code in your project folder and say:",
            "   Use the product-page skill. Help me come up with a product idea and",
            "   build its website.",
            "",
            "## Way 2. No Claude Code",
            "",
            "Claude Code needs a paid plan. You can use the same instructions in any AI",
            "chat, including ChatGPT Edu, which is free through CalNet.",
            "",
            "1. Open the instructions:",
            "<https://intro-to-product-design.vercel.app/skills/product-page/SKILL.md>",
            "2. Select all of it and copy.",
            "3. Paste it into a new chat as your first message.",
            "4. Then say what you want to make.",
            "",
            "It will refer to two extra files. If it asks for them, they are here:",
            "<https://intro-to-product-design.vercel.app/skills/product-page/references/rules.md>",
            "<https://intro-to-product-design.vercel.app/skills/product-page/references/build-notes.md>",
            "",
            "## Way 3. One line, if you are comfortable in Terminal",
            "",
            "Open the Terminal in this site's dock and type skills. It prints one line",
            "that installs every class skill.",
            "",
            "---",
            "",
            "## Before you publish",
            "",
            "A page that is deployed is public, even if the files behind it are private.",
            "If your project is covered by an agreement with a partner, ask Julia before",
            "you put it online. You can build the page and present it from your own",
            "computer without publishing it.",
          ],
        },
        {
          name: "3D printing at Berkeley.md",
          kind: "Read Me",
          state: "Last checked Dec 1",
          body: [
            "# 3D printing at Berkeley",
            "",
            "Where you can print, what it costs, and what you need first.",
            "Last checked December 1, 2026. Hours and rules change every term, so check",
            "the linked page before you walk over.",
            "",
            "---",
            "",
            "## Jacobs Hall, Prusa printers: free, no training",
            "",
            "Jacobs says its Prusa 3D printers have no cost and need no training. They",
            "print in PLA plastic and are in the makerspace on the first floor.",
            "",
            "Not confirmed: whether you can get through the makerspace door without a",
            "Maker Pass. Ask at the front desk, or email Jacobs before you go.",
            "",
            "Jacobs Hall, 2530 Ridge Road.",
            "Through December 11: Monday to Friday 8:30 am to 10 pm, weekends noon to 5 pm.",
            "December 12 to 18: Monday to Friday 8:30 am to 7 pm, closed weekends.",
            "The last day of access this semester is December 18.",
            "",
            "<https://jacobsinstitute.berkeley.edu/our-spaces-at-a-glance/labs-and-equipment/>",
            "",
            "## Jacobs Maker Pass: everything else in Jacobs",
            "",
            "The pass opens the rest of the makerspace: the other 3D printers, laser",
            "cutters and the workshop.",
            "",
            "- Any current Berkeley student can register.",
            "- $125 a semester, billed to CalCentral.",
            "- If cost is a barrier, ask for a fee waiver in the registration form. It",
            "  can cover the fee and up to $25 of materials.",
            "- You activate the pass by completing safety training.",
            "",
            "For this semester it is probably too late: hands-on trainings ended on",
            "October 23. Plan on it for next term, and register in the first weeks.",
            "",
            "<https://jacobsinstitute.berkeley.edu/making-at-jacobs/get-maker-pass/>",
            "",
            "## b.makerspace: free, student-run",
            "",
            "A free, open makerspace run by students, with 3D printing and intro",
            "workshops. No membership fee and no material fee.",
            "",
            "It lists its home as the first floor of Moffitt Library. Moffitt has had",
            "construction since spring 2025, so check their site or Slack for where",
            "they are and when they are open.",
            "",
            "<https://makerspace.studentorg.berkeley.edu/>",
            "",
            "## Supernode, Cory Hall: open when the doors are open",
            "",
            "A volunteer-run space in Cory Hall, open to anyone at Berkeley whenever",
            "the doors are open. I could not reach their site to confirm what they",
            "print or when, so go and ask.",
            "",
            "<https://supernode.berkeley.edu/about>",
            "",
            "## The campus list",
            "",
            "Student Technology Services keeps a list of every makerspace on campus:",
            "<https://studenttech.berkeley.edu/it-services-resources-and-policies/makerspaces>",
            "",
            "---",
            "",
            "## Before you print",
            "",
            "- Export your model as an STL or 3MF file.",
            "- Open it in a slicer, the program that turns a model into instructions",
            "  for the printer. PrusaSlicer is free and matches the Jacobs Prusas.",
            "- Check the print time. Small objects take one to three hours. Start early",
            "  in the day, and never the night before something is due.",
            "- Print one small test piece before the whole object.",
          ],
        },
        {
          name: "Designing a physical thing.md",
          kind: "Read Me",
          state: "Start here",
          body: [
            "# Designing a physical thing",
            "",
            "How to get from an idea to an object you can hold, if you have never done",
            "industrial design. Start at the top. Each step is cheaper and faster than",
            "the one after it.",
            "",
            "---",
            "",
            "## 1. Make it by hand first",
            "",
            "Before any software, make it at full size out of cardboard, foam, clay or",
            "paper. Hold it, wear it, put it where it will live. Ten minutes with",
            "cardboard tells you more about size and feel than an afternoon of modelling.",
            "",
            "Make three versions that are clearly different. Keep the one that feels",
            "right in the hand.",
            "",
            "## 2. Draw it from the front, side and top",
            "",
            "Three flat views with real measurements in millimetres. This is what you",
            "will model from, and what a teammate or an AI agent needs to understand it.",
            "",
            "## 3. Model it",
            "",
            "Pick one tool. All three are free for students.",
            "",
            "**Tinkercad.** Runs in the browser. Best if you have never modelled",
            "anything. You can have a first printable object in an hour.",
            "<https://www.tinkercad.com>",
            "",
            "**Autodesk Fusion.** The standard for product design. Free with your",
            "berkeley.edu email, renewed each year.",
            "<https://www.autodesk.com/campaigns/education/fusion-360-education>",
            "",
            "**Onshape.** Runs in the browser, so it works on any laptop. Free for",
            "students.",
            "<https://www.onshape.com>",
            "",
            "## 4. Learn Fusion",
            "",
            "**Learn Fusion 360 in 30 Days for Complete Beginners**, by Kevin Kennedy of",
            "Product Design Online. Thirty short lessons, each one building an everyday",
            "object. Free on YouTube.",
            "<https://classcentral.com/classroom/youtube-learn-autodesk-fusion-360-in-30-days-for-complete-beginners-53786>",
            "",
            "**Autodesk's own tutorials.** Start with the nine-minute first sketch.",
            "<https://www.autodesk.com/solutions/design-manufacturing/fusion-tutorials>",
            "",
            "You do not need all thirty days. The first five are enough to model a",
            "simple object.",
            "",
            "---",
            "",
            "## Design it so it prints",
            "",
            "Rules of thumb for the plastic printers on campus. They vary by printer.",
            "",
            "- Make walls at least 1 mm thick. Thinner walls break or do not print.",
            "- Avoid overhangs steeper than 45 degrees. Past that the printer needs",
            "  supports, which leave marks.",
            "- Give the object a flat side to sit on while it prints.",
            "- Leave about 0.3 mm of gap between parts that fit together.",
            "- Details smaller than about half a millimetre will not show up.",
            "- Split a complicated object into simple pieces and glue them.",
            "",
            "---",
            "",
            "## How industrial designers think",
            "",
            "**The Design of Everyday Things**, by Don Norman. How people work out what",
            "an object does by looking at it.",
            "",
            "**Dieter Rams, ten principles of good design.** One page. Read it once",
            "before you start and once before you present.",
            "",
            "**Sketching: The Basics**, by Koos Eissen and Roselien Steur. How to draw",
            "products so other people understand them.",
            "",
            "**Design Theory** and **Eric Strebel**, both on YouTube. The first is about",
            "form and why objects look the way they do. The second is about making",
            "models by hand.",
            "",
            "---",
            "",
            "## Questions to ask of your object",
            "",
            "- Why is it this shape, and not a phone app or a plain box?",
            "- Where does the technology sit, and does it fit?",
            "- How do you operate it, using a movement your body already makes?",
            "- Can it turn on by accident?",
            "- How do you know it is on, and how do you know it is off?",
            "- How does it get power?",
            "- Would you wear it or keep it out if it were switched off?",
          ],
        },
      ],
      slides: [
        { layout: "title" },

        /* ========== 01 PROJECT 2 ========== */
        /* From the memo. The wording is theirs. */
        { layout: "section", text: "Project 2", num: "01" },
        {
          layout: "statement",
          text: "With AGI, Inc.",
          sub: "Div Garg, Founder. William, Head of Growth & Wearables.",
        },
        {
          layout: "points",
          heading: "What they started with",
          tap: "It can be much more than this.",
          points: [
            "What it is: a pendant worn as jewelry that connects to your phone. Tap it, speak, and AGI's agents take action for you, hands-free.",
            "What it stands for: personal AI that grows with you, hands-free control, and agents working in the background.",
            "Who it's for: ambitious 18 to 30 year olds in startups, design, fashion and VC. Serious about work, full life outside it.",
            "The bar: people should want to wear it even when it's switched off. Jewelry first, technology second.",
            "Its constraints: round internals a bit bigger than a quarter, stainless steel, one button, a recording light, a phone within 10 meters.",
          ],
        },
        {
          layout: "statement",
          text: "You're designing the next product.",
          sub: "Hardware, fashion, AI assistants: what's the object where all three meet?",
        },
        {
          layout: "columns",
          heading: "One company, four departments",
          items: [
            {
              label: "Industrial Design + Prototyping",
              body: "Design the object",
              list: ["Sketches, CAD, 3D prints", "Materials and finishes", "A wearable prototype"],
            },
            {
              label: "App + Software Experience",
              body: "Design what happens when you tap it",
              list: ["Onboarding, core flows", "The \"aha\" moment", "A clickable prototype"],
            },
            {
              label: "Brand + Content",
              body: "Make people want it",
              list: ["Identity, packaging", "Photography, video", "Social content"],
            },
            {
              label: "Launch + GTM + Research",
              body: "Get it into the right hands",
              list: ["User research, pricing", "Waitlist, events", "The rollout plan"],
            },
          ],
        },
        {
          layout: "points",
          heading: "The 4 weeks",
          points: [
            "Week 1, Nov 5 to 12: Context + Research. By next class: teams formed, NDA signed, research underway.",
            "Week 2, Nov 12 to 19: Concepts. Each department shows 2 to 3 directions; one picked.",
            "Week 3, Nov 19 to Dec 3: Build, with Thanksgiving week async. Prototypes, app flows, brand and launch plan in progress.",
            "Week 4, Dec 3: Finish + Rehearse. Full run-through, everything ready for the rollout.",
            "Early December: Rollout event. What you made goes live to its first community.",
          ],
        },
        {
          layout: "points",
          heading: "What they want after one month",
          points: [
            "A hardware design ready for factory prototyping",
            "An app prototype tested with real users",
            "A brand and content kit ready to post",
            "A waitlist with real sign-ups and a rollout event people attend",
          ],
        },
        {
          layout: "statement",
          text: "Not a pitch competition.",
          sub: "A real product rollout to founders, investors, creatives and press.",
        },
        {
          layout: "points",
          heading: "Today",
          points: [
            "The brief, and the question it leaves open",
            "Designing a physical thing",
            "Choose your department",
            "Start research: talk to people who fit the audience; study jewelry, wearables and competitors",
          ],
        },

        /* ========== 02 DESIGNING A PHYSICAL THING ========== */
        { layout: "section", text: "Designing a physical thing", num: "02" },
        {
          layout: "two",
          heading: "What changes when it's physical",
          left:  { label: "Screens", body: "Undo.\nUpdate tonight.\nFree to copy." },
          right: { label: "Objects", body: "No undo after tooling.\nEvery copy costs money.\nIt has weight, and a body to sit on." },
        },
        {
          layout: "points",
          heading: "The hardware process",
          points: [
            "Sketch. Hundreds, fast.",
            "Looks-like prototype: the shape, in foam or clay.",
            "Works-like prototype: the function, however ugly.",
            "Looks-like works-like: one object that does both.",
            "Design for manufacturing: can it be made ten thousand times?",
            "Pilot run. Then production.",
          ],
        },
        {
          layout: "points",
          heading: "Inside a wearable",
          points: [
            "Battery. The biggest part, always.",
            "Processor and memory, running the model.",
            "Microphone, camera, speaker.",
            "Radio: Bluetooth, Wi-Fi, cellular.",
            "Sensors: motion, heart rate, light.",
            "Enclosure, a button, a way to charge.",
          ],
        },

        /* ========== 03 WORN ON THE BODY ========== */
        { layout: "section", text: "Worn on the body", num: "03" },
        /* From "Designing for Wearables: 7 Rules and Best Practices" by
           Cynthia Vinney, UX Design Institute, October 2023. The wording
           is hers where quoted. */
        {
          layout: "points",
          heading: "Five challenges",
          points: [
            "Power: limited battery restricts what a device can do.",
            "Size: fitting the features into a small, attractive device. Design larger, then shrink.",
            "Ergonomics: “The user shouldn't be constantly reminded that they've got a wearable on them.”",
            "Value: stylish, comfortable, and technology people actually want.",
            "Privacy: data can be seen by people nearby.",
          ],
        },
        {
          layout: "statement",
          text: "Fashion decides whether it gets worn twice.",
        },
        {
          layout: "points",
          heading: "Fashion questions",
          points: [
            "What does it say about the person wearing it?",
            "Does it go with what they already own?",
            "Who sees it, and what do they think is happening?",
            "Does it look like a gadget, or like something you'd wear anyway?",
          ],
        },
        /* Example: hangry, by Marisa Chentakul (@meshtimes), creative
           technologist, NYC. Her words from littlebrat.vercel.app and her
           Instagram, Nov 2026. Add a screenshot of the clip on her as a
           `figure` slide here once you have one saved in img/w7/. */
        {
          layout: "statement",
          text: "hangry, by Marisa Chentakul",
          sub: "“a hair clip that says it for you”",
        },
        {
          layout: "points",
          heading: "What she did",
          points: [
            "A hair clip with a tiny screen. It says “no talk” or “say hi” so you don't have to.",
            "Worn where a clip already lives. Nobody has to learn where to put it.",
            "A board on a clip, filmed on the subway, before it shipped.",
            "A name, a one-line site, a “join” button. The waitlist came first.",
            "Hardware, fashion, a message on your behalf. All three.",
          ],
        },


        /* ========== 04 PROTOTYPE WITH NO BUDGET ========== */
        { layout: "section", text: "Prototype with no budget", num: "04" },
        {
          layout: "statement",
          text: "Prototype the experience, not the electronics.",
        },
        {
          layout: "exercise",
          heading: "On your own",
          prompt: "Ten sketches of the next product. No phones.",
          time: "10 min",
        },

        /* ========== 05 TRANSPARENCY AND AI ========== */
        /* Two kinds of transparency: the object to the people around it
           (the memo's recording signal, Vinney's privacy rule) and the
           students about their own process (the course's Using AI policy,
           quoted from the Read Me). */
        { layout: "section", text: "Transparency and AI", num: "05" },
        {
          layout: "statement",
          text: "Everyone in the room is a user. Most of them didn't sign up.",
        },
        {
          layout: "points",
          heading: "Transparent to the people around it",
          points: [
            "A visible signal when it's recording. Not a setting.",
            "What it heard, where it went, who can read it: one sentence, on the box.",
            "Vibrate before it shows anything. Dim when it faces away.",
            "On the device or in the cloud is a design decision. Say which.",
            "If you'd be embarrassed to explain it to the person next to you, redesign it.",
          ],
        },
        {
          layout: "points",
          heading: "Transparent about how you made it",
          points: [
            "Say where you used AI. Every deliverable, every department.",
            "“A prototype generated in one prompt with no account of the decisions inside it is not an assignment, it is a screenshot.”",
            "Keep a decisions log: what you chose, what you turned down, why.",
            "AI's words are not research. Quotes come from people you talked to.",
            "Use it for the parts you'd skip: variants, code, clean-up. Not for the decision.",
          ],
        },

        /* ========== 06 HOMEWORK ========== */
        { layout: "section", text: "Homework", num: "06" },
        { layout: "assignment" },
        {
          layout: "exercise",
          heading: "Before you leave",
          prompt: "Come up to Julia and the TAs. Tell us what you're interested in and sign up for a department 1 on 1. That's attendance for today.",
          time: "End of class",
        },
      ],
    },
    /* ------------------------------------------------------------------
       Week 8: AGI, Inc. visits. Barely a lecture: the deck is the
       agenda that runs the room. Mood boards first, then subteams, then
       the clients see the spreads (the Week 7 homework), present their own
       deck, take questions, and rotate between subteams for the rest of
       class.

       Subteams were picked by staff from each student's strengths and
       preferences, their application essays and portfolios, and their
       work so far. Not fully formalized yet.
       ------------------------------------------------------------------ */
    {
      week: 8,
      date: "Nov 12",
      title: "AGI, Inc. visits",
      status: "published",
      background: "img/w8/star-sky-background.jpg",
      summary: "",
      agenda: [
        "Refine your mood board",
        "Subteams",
        "Your spreads, presented to AGI, Inc.",
        "AGI, Inc. presents",
        "Q&A",
        "Work in your subteams",
      ],
      readings: [],
      materials: [],
      docs: [],
      slides: [
        { layout: "title" },
        {
          layout: "points",
          heading: "Today",
          points: [
            "Refine and edit your mood board, 20 to 30 min",
            "Get into your subteams",
            "Your spreads, presented one by one to the clients",
            "AGI, Inc. presents their deck",
            "Q&A",
            "Back into your subteams to work, while the clients rotate from group to group",
          ],
        },

        /* ========== 01 BEFORE THE CLIENTS ARRIVE ========== */
        /* The Week 7 homework, in the wording of the announcement. */
        { layout: "section", text: "Before the clients arrive", num: "01" },
        {
          layout: "exercise",
          heading: "On your own",
          prompt: "Refine and edit your mood board + idea spread. Your mood board: the visual references, colors, textures and inspiration for the product. Some ideas, typed out: how you envision your product to look like, your thinking behind it, feature ideas, how you got there.",
          time: "20 to 30 min",
        },

        /* ========== 02 SUBTEAMS ========== */
        { layout: "section", text: "Subteams", num: "02" },
        {
          layout: "columns",
          heading: "The subteams",
          tap: "Not set in stone yet.",
          items: [
            {
              label: "Hardware",
              body: "Everyone",
              list: ["Research", "Build ideas", "Digital mock-ups"],
            },
            {
              label: "Software",
              body: "The interfaces that go with the physical product",
              list: ["UI/UX", "Mobile", "Web"],
            },
            {
              label: "Prototyping",
              body: "The physical prototype",
              list: ["CAD", "3D printing", "Building it with materials"],
            },
            {
              label: "Marketing",
              body: "The product's brand identity, image and aesthetic",
              list: ["Brand identity", "Image and aesthetic", "A strategy to reach the target audience"],
            },
          ],
        },
        /* Picked from strengths and preferences, application essays and
           portfolios, and the work so far. */
        {
          layout: "columns",
          heading: "Your subteams",
          items: [
            {
              label: "Hardware + Software",
              list: ["Grace Setijawan", "Nikolai Petukhov", "Qwyen Le", "Jeffrey Zhao", "Colleene Chang", "Cassandra Nguyen"],
            },
            {
              label: "Hardware + Prototyping",
              list: ["Deborah Ruiz", "Janus Sucharitakul", "Yanyu Gu", "Terry Kim", "Cecilia Ma", "Witthawat Morning", "Chloe Lu"],
            },
            {
              label: "Hardware + Marketing",
              list: ["Andy Chen", "Sasha Murakawa", "Coco Fan", "Katie Hwang", "Novia Li", "Elon Hufana", "Ryan Jang"],
            },
          ],
        },
        {
          layout: "exercise",
          heading: "In your subteams",
          prompt: "Get into your subteams. Talk through your ideas and what you want to ask the clients.",
          time: "Until the clients arrive",
        },

        /* ========== 03 AGI, INC. ========== */
        { layout: "section", text: "AGI, Inc.", num: "03" },
        /* The students' spreads, live. Paste the Google Slides link into
           `src`, swapping the "/edit..." at the end for "/embed" so it plays
           inside the window. The deck has to be shared as "anyone with the
           link can view" or it shows a sign-in page. */
        {
          layout: "site",
          heading: "Your spreads",
          label: "Mood boards + ideas",
          src: "https://docs.google.com/presentation/d/1qq8NCeczJ7l9VDQaa4pGZOoxSP_-_8OB04U9AbjmWqw/embed",
          body: "One by one, to the clients.",
        },
        {
          layout: "statement",
          text: "AGI, Inc. presents.",
          sub: "Their deck, with more on what they're looking for.",
        },
        { layout: "statement", text: "Q&A" },

        /* ========== 04 BACK TO YOUR SUBTEAMS ========== */
        { layout: "section", text: "Back to your subteams", num: "04" },
        {
          layout: "exercise",
          heading: "In your subteams",
          prompt: "Keep working. The clients will rotate from group to group to talk more about what they expect.",
          time: "Rest of class",
        },
      ],
    },
    /* ------------------------------------------------------------------
       Week 9: the last lesson. Recruiting, and getting a portfolio
       ready. Week 6 already taught the case study, so this week is about
       everything around it: the site that holds the case studies, the
       resume, applying, and the interviews.

       No homework: it is the last class. The deck ends on an exercise.

       Sources, with wording kept where a slide quotes them:
       - Cornell Career Network (Cornell Human Ecology), "Design
         Interviews | Portfolio Review", Mar 2025: 2 to 3 big projects,
         depth over breadth, the presentation questions, the tips.
       - Cornell Career Network, "Design Interviews - Whiteboard
         Challenge": the general process, do's and don'ts, how to
         practise.
       - Megan Chan, NN/g, "UX Hiring: Insights from a Design
         Recruiter", Jan 2026: Hang Xu on who reads an application, the
         ATS, and resumes.
       - Rachel Krause, NN/g, "5 Steps to Creating a UX-Design
         Portfolio", 2019: quality over quantity, curate, one real-world
         project.
       - Dan Shilov, "Land Your Dream Design Job", Holloway, 2023, the
         Whiteboard Challenge section: 30 to 60 minutes, how to split
         the time, common mistakes.
       - 2026 context: NN/g "State of UX 2026" (Jan 2026), Andrew
         Hogan at Figma, "Why demand for designers is on the rise" (Feb
         2026), and Design Better, "The Design Report 2026".
       The recruiting calendar slide is a rough pattern from this year's
       and past postings, not a rule. Julia: correct it from your own
       experience, and add your own story wherever it fits.
       ------------------------------------------------------------------ */
    {
      week: 9,
      date: "Dec 10",
      title: "Recruiting and your portfolio",
      status: "draft",
      summary: "",
      agenda: [
        "What you leave this class with",
        "Recruiting in 2026",
        "How recruiting works",
        "The portfolio site",
        "What goes in it",
        "Resume and applying",
        "Interviews",
        "The interview presentation",
        "Whiteboard challenge and app critique",
        "Start tonight",
      ],
      readings: [
        {
          title: "Design Interviews: Portfolio Review",
          author: "Cornell Career Network, Cornell Human Ecology",
          kind: "Post",
          url: "https://career.cornell.edu/resources/design-interviews-portfolio-review/",
          note: "One page. How many projects to show, and the questions to answer when you present one. Most of the portfolio review slides come from here.",
        },
        {
          title: "Design Interviews: Whiteboard Challenge",
          author: "Cornell Career Network",
          kind: "Post",
          url: "https://career.cornell.edu/resources/design-interviews-whiteboard-challenge/",
          note: "What happens in a whiteboard challenge, what to ask, and how to practise with a friend.",
        },
        {
          title: "UX Hiring: Insights from a Design Recruiter",
          author: "Megan Chan, Nielsen Norman Group",
          kind: "Post",
          url: "https://www.nngroup.com/articles/ux-hiring-insights/",
          note: "Hang Xu, a designer who became a recruiter, on who reads your application first and what applicant tracking systems really do.",
        },
        {
          title: "State of UX 2026: Design Deeper to Differentiate",
          author: "Kate Moran, Raluca Budiu and Sarah Gibbons, Nielsen Norman Group",
          kind: "Post",
          url: "https://www.nngroup.com/articles/state-of-ux-2026/",
          note: "Where the field is this year, and what counts now: breadth and judgment, not only screens.",
        },
        {
          title: "Why demand for designers is on the rise",
          author: "Andrew Hogan, Figma",
          kind: "Post",
          url: "https://www.figma.com/blog/why-demand-for-designers-is-on-the-rise/",
          note: "What design hiring managers told Figma in 2026: the need for designers is steady or growing, AI tools are expected, and core design skills still come first.",
        },
        {
          title: "The Design Report 2026",
          author: "Design Better",
          kind: "Post",
          optional: true,
          url: "https://designbetter.com/design-report",
          note: "Optional. A survey of working designers this year: the tools they use, how many now build with AI, and how the job search is going.",
        },
        {
          title: "Whiteboard Challenge, from Land Your Dream Design Job",
          author: "Dan Shilov, Holloway",
          kind: "Book chapter",
          optional: true,
          url: "https://holloway.com/g/land-your-dream-design-job/sections/whiteboard-challenge",
          note: "Optional. A longer guide to the whiteboard challenge: how to split the time and the mistakes people make.",
        },
        {
          title: "5 Steps to Creating a UX-Design Portfolio",
          author: "Rachel Krause, Nielsen Norman Group",
          kind: "Post",
          optional: true,
          url: "https://www.nngroup.com/articles/ux-design-portfolios/",
          note: "Optional. From Week 6. Read it again now that you are building the whole site and not one page.",
        },
        {
          title: "Cofolios",
          author: "Cofolios",
          kind: "Post",
          optional: true,
          url: "https://www.cofolios.com/",
          note: "Optional. Portfolios of students who got design internships. Look at how many projects they show and what the first screen says.",
        },
      ],
      materials: [],
      docs: [
        {
          name: "Recruiting checklist.md",
          kind: "Read Me",
          state: "Start here",
          body: [
            "# Recruiting checklist",
            "",
            "What to have ready before you apply for a design internship or a first job.",
            "",
            "---",
            "",
            "## Your portfolio site",
            "",
            "- A first screen that passes the 3-second scan: who you are, what you do",
            "  and what you want, with a project visible right away.",
            "- Two or three projects, each one click away.",
            "- Each project is a case study, in the shape from Week 6.",
            "- Each project says how you used AI: the tools, what it made, and which",
            "  decisions were yours.",
            "- At least one thing that works, such as a prototype someone can click.",
            "- An About page with a photo or something personal, and a way to reach you.",
            "- A link to your resume as a PDF.",
            "- It works on a phone.",
            "- Every link works. Ask a friend to click all of them.",
            "",
            "## Your projects from this class",
            "",
            "- Project 1: your group case study page and prototype. Say which parts",
            "  were yours.",
            "- Project 2, with AGI, Inc.: you signed an NDA. Ask Julia what you can",
            "  show before you put any of it online.",
            "",
            "## Your resume",
            "",
            "- One page.",
            "- Written in a text editor such as Google Docs, not in Figma, so the text",
            "  can be read by the systems companies use.",
            "- Your portfolio link at the top.",
            "- Each line says what you did and what came of it.",
            "",
            "## Applying",
            "",
            "- Keep a list: company, role, date applied, who you know there, status.",
            "- Check each company's careers page. Dates are different everywhere.",
            "- Ask for a referral from someone who has seen your work.",
            "",
            "## Interviews",
            "",
            "- One or two case studies on your portfolio that you can present out loud.",
            "- Ask the recruiter how long you have, who will be there, and whether",
            "  they want you to present from your portfolio or from slides.",
            "- If they want slides: one idea on each slide, the prototype as a video.",
            "- A PDF copy, in case the site will not load.",
            "- Present it out loud with a timer, once to a friend who does not design.",
            "- Practise a whiteboard challenge with a friend, with a timer.",
            "- Pick one app you use every day and practise critiquing it out loud.",
            "- Ask which AI tools are allowed in a take-home or a live exercise.",
            "- Be ready to answer: how did you use AI on this project?",
            "- Three stories ready: a disagreement, a mistake, and something you are",
            "  proud of.",
            "",
            "---",
            "",
            "## Reading",
            "",
            "Cornell's two pages on design interviews:",
            "<https://career.cornell.edu/resources/design-interviews-portfolio-review/>",
            "<https://career.cornell.edu/resources/design-interviews-whiteboard-challenge/>",
            "",
            "A recruiter on who reads your application:",
            "<https://www.nngroup.com/articles/ux-hiring-insights/>",
          ],
        },
      ],
      slides: [
        { layout: "title" },
        {
          layout: "points",
          heading: "Today",
          points: [
            "What you leave this class with",
            "Recruiting in 2026",
            "How recruiting works",
            "The portfolio site",
            "What goes in it",
            "Resume and applying",
            "Interviews",
            "The interview presentation",
            "Start tonight",
          ],
        },

        /* ========== 01 WHAT YOU LEAVE WITH ========== */
        { layout: "section", text: "What you leave with", num: "01" },
        {
          layout: "two",
          heading: "Two projects",
          left: { label: "Project 1", body: "A feature for a real app.\nResearch, a prototype, a case study page." },
          right: { label: "Project 2", body: "A product with AGI, Inc.\nA real client, a team, four weeks." },
        },
        {
          layout: "statement",
          text: "In September you had no portfolio. Now you have the start of one.",
        },

        /* ========== 02 RECRUITING IN 2026 ========== */
        /* Sources, wording kept where quoted:
           - NN/g, "State of UX 2026: Design Deeper to Differentiate",
             Jan 16 2026.
           - Andrew Hogan, Figma, "Why demand for designers is on the
             rise", Feb 10 2026, from Figma's survey of design hiring
             managers. Sample size is in the full report, not the post.
           - Design Better, "The Design Report 2026": tools (n=591), and
             the share of designers directing AI agents that write code.
           The "What changed" slide is a summary, not a quote. */
        { layout: "section", text: "Recruiting in 2026", num: "02" },
        {
          layout: "statement",
          text: "Companies still need designers.",
          sub: "82% of design leaders say their need for designers has increased or stayed steady. Figma, February 2026.",
        },
        {
          layout: "points",
          heading: "What they ask for now",
          points: [
            "73% see an increasing need for candidates to be proficient in AI tools.",
            "79% say the same of designing AI products.",
            "“Core design skills are more important than ever.”",
            "“taste and intuition take an increasingly important role in hiring”",
            "Andrew Hogan, Figma, from a survey of design hiring managers.",
          ],
        },
        {
          layout: "two",
          heading: "What changed",
          left: { label: "A few years ago", body: "Polished screens showed skill.\nA working prototype took weeks.\nDesigners handed off to engineers." },
          right: { label: "2026", body: "AI makes polished screens in minutes.\nA working prototype takes a day.\nMany designers build." },
        },
        {
          layout: "statement",
          text: "37% of designers now direct AI agents that write code.",
          sub: "14% ship production code. The Design Report 2026, Design Better.",
        },
        {
          layout: "statement",
          text: "So show more than screens.",
          sub: "NN/g: roles “will increasingly demand breadth and judgment, not just artifacts”",
        },
        {
          layout: "points",
          heading: "What this means for your portfolio",
          points: [
            "Show judgment: why this version, and not the other three.",
            "Show something that works, not only pictures of it.",
            "Say how you used AI, and which decisions were yours.",
            "Be a generalist: research, design, and build a little.",
            "Look at small companies too.",
          ],
        },
        {
          layout: "quote",
          quote: "If you’re looking, keep making real work and keep it visible.",
          attribution: "The Design Report 2026, Design Better",
        },

        /* ========== 03 HOW RECRUITING WORKS ========== */
        { layout: "section", text: "How recruiting works", num: "03" },
        {
          layout: "points",
          heading: "The steps",
          points: [
            "You apply: resume and a portfolio link.",
            "Someone looks at your portfolio.",
            "A recruiter calls you.",
            "Portfolio review: you present one or two projects.",
            "A design exercise: whiteboard, app critique, or take-home.",
            "Conversations with the team.",
            "An offer.",
          ],
        },
        {
          layout: "statement",
          text: "Your portfolio decides whether steps 3 to 7 happen.",
        },
        /* Megan Chan, NN/g, quoting Hang Xu. Also on the Week 6 deck. */
        {
          layout: "quote",
          quote: "Oftentimes, you’re being evaluated by a recruiter who’s never done design before",
          attribution: "Hang Xu, design recruiter, on the NN/g UX Podcast",
        },
        /* A rough pattern, not a rule. Julia: correct from experience. */
        {
          layout: "points",
          heading: "When",
          points: [
            "Summer internships at large companies: many open August to October.",
            "Some open later, into winter.",
            "Startups hire closer to the start date, often in spring.",
            "Dates are different at every company. Check the careers page.",
          ],
        },
        {
          layout: "columns",
          heading: "Where the roles are",
          items: [
            { label: "Large companies", body: "A set program.", list: ["Opens early", "Many applicants", "Several interview rounds"] },
            { label: "Startups", body: "No program.", list: ["Hires late", "Often found through people", "You do more kinds of work"] },
            { label: "Agencies and studios", body: "Client work.", list: ["Many short projects", "Visual craft matters a lot"] },
            { label: "On campus", body: "Clubs, labs, student startups.", list: ["Easiest first project with real users"] },
          ],
        },
        {
          layout: "statement",
          text: "Apply to all four kinds.",
          sub: "The first real project is the hardest one to get.",
        },

        /* ========== 04 THE PORTFOLIO SITE ========== */
        { layout: "section", text: "The portfolio site", num: "04" },
        {
          layout: "statement",
          text: "Week 6 was one case study. The portfolio is the site that holds them.",
        },
        {
          layout: "points",
          heading: "Four parts",
          points: [
            "Home: who you are, and your projects.",
            "Two or three case studies.",
            "About: you as a person, and how to reach you.",
            "Resume: a PDF, one click away.",
          ],
        },
        /* Cornell Career Network, "Design Interviews | Portfolio Review". */
        {
          layout: "quote",
          quote: "Going deep into just a few projects is better than having many shallow ones",
          attribution: "Cornell Career Network",
        },
        {
          layout: "statement",
          text: "Two or three projects.",
          sub: "Cornell: “2-3 big projects in the industry that you’re looking to join but definitely have some variety”",
        },
        /* The 3-second scan is Julia's figure, from her own experience.
           It is not from a source, so it carries no attribution. */
        {
          layout: "statement",
          text: "The 3-second scan.",
          sub: "Someone opens your portfolio and decides in about three seconds whether to keep looking.",
        },
        {
          layout: "points",
          heading: "In 3 seconds, they should know",
          points: [
            "Who you are.",
            "What kind of designer you are.",
            "What you are looking for.",
            "That the work is good: one strong picture, not ten small ones.",
          ],
        },
        {
          layout: "two",
          heading: "What the scan sees",
          left: { label: "Lost them", body: "A loading animation.\n“Welcome to my portfolio.”\nProjects below the fold." },
          right: { label: "Kept them", body: "Your name and one clear sentence.\nA project, visible right away.\nNothing to wait for." },
        },
        {
          layout: "points",
          heading: "The first screen",
          points: [
            "Your name.",
            "One sentence: what you do and what you are looking for.",
            "Your projects, visible without clicking.",
            "For each project: a picture, a title, and one line on what it is.",
          ],
        },
        {
          layout: "two",
          heading: "One sentence",
          left: { label: "Vague", body: "“Passionate designer who loves solving problems.”" },
          right: { label: "Clear", body: "“Third-year at Berkeley studying cognitive science. Looking for a product design internship for summer 2027.”" },
        },
        {
          layout: "points",
          heading: "About",
          points: [
            "A photo, or something else that is yours.",
            "Where you study and what you are interested in.",
            "What you do outside design.",
            "Your email and LinkedIn.",
          ],
        },
        {
          layout: "columns",
          heading: "Ways to build it",
          items: [
            { label: "A site builder", body: "Framer, Webflow, Squarespace.", list: ["Fastest", "Templates look alike"] },
            { label: "Code, with AI", body: "The class skills, Claude Code, GitHub Pages.", list: ["Free", "Looks like yours", "You did this in Project 1"] },
            { label: "A PDF or slides", body: "Fine for a first application.", list: ["Some interviews ask for slides anyway"] },
          ],
        },
        {
          layout: "statement",
          text: "The site is a design project too.",
          sub: "But the case studies get you the interview. Write them first.",
        },

        /* ========== 05 WHAT GOES IN IT ========== */
        { layout: "section", text: "What goes in it", num: "05" },
        {
          layout: "points",
          heading: "From this class",
          points: [
            "Project 1: your case study page is already written. Move it to your own site.",
            "Say which parts were yours. It was group work.",
            "Project 2: a real client and a team. Rare for a first portfolio.",
            "You signed an NDA for Project 2. Ask Julia what you can show before it goes online.",
          ],
        },
        {
          layout: "points",
          heading: "Where a third project comes from",
          points: [
            "A club, a lab, or a student startup that needs a designer.",
            "A hackathon.",
            "A problem of your own, with real people you tested it on.",
            "A class project, with more research added.",
          ],
        },
        /* The last point is the course's Using AI policy, from the Read
           Me. */
        {
          layout: "points",
          heading: "Show how you used AI",
          points: [
            "Name the tools.",
            "Say what AI made, and what you changed.",
            "Say which decisions were yours, and why.",
            "“A prototype generated in one prompt with no account of the decisions inside it is not an assignment, it is a screenshot.”",
          ],
        },
        /* Rachel Krause, NN/g. */
        {
          layout: "quote",
          quote: "Quality over quantity is the best rule to follow when putting together your portfolio.",
          attribution: "Rachel Krause, Nielsen Norman Group",
        },
        {
          layout: "points",
          heading: "Leave out",
          points: [
            "Anything you can't explain the reasons for.",
            "Screens with no reasons. AI can make those.",
            "Old work that is weaker than your new work.",
            "A list of every tool you have opened.",
            "Skill bars and percentages.",
          ],
        },

        /* ========== 06 RESUME AND APPLYING ========== */
        { layout: "section", text: "Resume and applying", num: "06" },
        {
          layout: "points",
          heading: "The resume",
          points: [
            "One page.",
            "Portfolio link at the top.",
            "Each line: what you did, and what came of it.",
            "Plain layout. The portfolio shows your design.",
          ],
        },
        /* Megan Chan, NN/g: Hang Xu says the ATS does not decide who gets
           an interview, and to write the resume in a text editor, not
           Figma. */
        {
          layout: "statement",
          text: "Write it in a text editor, not in Figma.",
          sub: "Hang Xu: “A legible resume means you save time each time you apply to a job.”",
        },
        {
          layout: "two",
          heading: "One line of a resume",
          left: { label: "What you were", body: "“UI/UX designer for a class project.”" },
          right: { label: "What you did", body: "“Interviewed 6 students and designed a shared-list feature for Reminders. Tested it with 5 people and changed the flow twice.”" },
        },
        {
          layout: "points",
          heading: "Applying",
          points: [
            "Keep a list: company, role, date, who you know there, status.",
            "Ask for referrals from people who have seen your work.",
            "Talk to designers one or two years ahead of you. Ask how they got in.",
            "No reply is common. Keep applying.",
          ],
        },

        /* ========== 07 INTERVIEWS ========== */
        { layout: "section", text: "Interviews", num: "07" },
        {
          layout: "columns",
          heading: "Four kinds",
          items: [
            { label: "Portfolio review", body: "You present your portfolio.", list: ["One or two projects", "Sometimes as slides", "Then questions"] },
            { label: "Whiteboard challenge", body: "You solve a new problem, live.", list: ["30 to 60 minutes", "Out loud"] },
            { label: "App critique", body: "You talk through an app you know.", list: ["What works", "What you would change, and why"] },
            { label: "Conversation", body: "How you work with people.", list: ["Stories from your projects"] },
          ],
        },
        /* Take-homes: Hang Xu in Megan Chan's NN/g article, Jan 2026.
           The AI round comes from career guides and job boards in 2026,
           not from a strong source, and it varies by company: Julia,
           check against what you have seen. */
        {
          layout: "points",
          heading: "New in 2026",
          points: [
            "Take-home exercises are back. Hang Xu: they “disappeared overnight” in 2021 and 2022, and returned as hiring slowed.",
            "Some companies ask you to prototype with AI during the interview.",
            "Expect the question: how did you use AI on this project?",
            "Ask the recruiter which tools are allowed.",
          ],
        },
        {
          layout: "statement",
          text: "We'll start with the one you can prepare for the most.",
        },

        /* ========== 08 THE INTERVIEW PRESENTATION ========== */
        /* Cornell Career Network, "Design Interviews | Portfolio Review":
           outline your structure first, the project presentation flow,
           and the tips. Wording is theirs where quoted. Julia's framing:
           you present your portfolio itself to the interviewer, and in
           some cases present it as slides. The time split, the advice on
           presenting from the site and the slide advice are general
           practice, not from a source. */
        { layout: "section", text: "The interview presentation", num: "08" },
        {
          layout: "statement",
          text: "You present your portfolio to your interviewer, live.",
          sub: "One or two projects from your site, then questions.",
        },
        {
          layout: "two",
          heading: "The page and the presentation",
          left: { label: "Read alone", body: "You are not there.\nSkimmed, in minutes.\nHeadings do the work." },
          right: { label: "Presented", body: "The same page, with you talking.\nHeard once, in order.\nThey can ask you anything." },
        },
        {
          layout: "two",
          heading: "Two forms",
          left: { label: "Your portfolio", body: "The usual one.\nYou open your site and walk through a case study.\nMost first interviews." },
          right: { label: "Slides", body: "In some cases.\nThey ask for a deck.\nA longer slot, or a panel of several people." },
        },
        {
          layout: "statement",
          text: "Either way, you are telling the story of a project.",
          sub: "Ask which form they expect.",
        },
        {
          layout: "points",
          heading: "Before you build it, ask the recruiter",
          points: [
            "How long do I have?",
            "How many people will be there, and what do they do?",
            "How many projects do you want to see?",
            "Do I present from my portfolio, or do you want slides?",
            "Is it in person or on a call?",
          ],
        },
        {
          layout: "points",
          heading: "The order",
          points: [
            "You, in one minute.",
            "What you are about to show, in a sentence or two.",
            "Project one, in depth.",
            "Project two, shorter.",
            "What you learned.",
            "Questions.",
          ],
        },
        {
          layout: "points",
          heading: "One project, in order",
          points: [
            "The user problem, and why it mattered.",
            "Your role, and who else was on the team.",
            "How you made decisions.",
            "What didn't go to plan, and what you did about it.",
            "What you made, running.",
            "How you know it worked.",
            "What you would do differently.",
          ],
        },
        {
          layout: "quote",
          quote: "Have a solid flow and clear process; don’t jump around the project timeline",
          attribution: "Cornell Career Network",
        },
        {
          layout: "points",
          heading: "Presenting from your portfolio",
          points: [
            "Open the case study before the call. Don't search for it live.",
            "Scroll slowly. Stop on each picture and talk about it.",
            "Don't read the page out loud. They can read.",
            "Skip what doesn't matter for this role. Say that you are skipping it.",
            "Show the prototype as a video. Live demos break.",
            "Leave about a third of the time for questions.",
          ],
        },
        {
          layout: "points",
          heading: "If they ask for slides",
          points: [
            "Build them from the case study. Same story, same order.",
            "One idea on each slide.",
            "Big pictures, few words. You say the rest.",
            "Mark what was yours on group work.",
          ],
        },
        {
          layout: "two",
          heading: "One slide",
          left: { label: "A page pasted in", body: "Four paragraphs.\nSix small screenshots.\nYou read it to them." },
          right: { label: "A slide", body: "One screen, large.\nOne line: what changed after testing.\nYou tell the story." },
        },
        {
          layout: "points",
          heading: "Be ready to answer",
          points: [
            "Why did you choose this problem?",
            "How did you validate your design decisions?",
            "What did your teammates rely on you for?",
            "What didn't go to plan?",
            "“What would you do differently if you had to do this project again?”",
          ],
        },
        {
          layout: "points",
          heading: "Practise",
          points: [
            "Out loud, with a timer.",
            "Record yourself once and watch it.",
            "Present to a friend who doesn't design. Ask what they understood.",
            "If it runs long, cut a section. Don't talk faster.",
            "“Tell a story; know your portfolio”",
          ],
        },
        {
          layout: "points",
          heading: "On the day",
          points: [
            "Have a PDF copy, in case the site or the wifi fails.",
            "Test the screen share before the call.",
            "Say the structure first, then follow it.",
            "Stop for questions between projects.",
            "If you don't know, say so, and say how you would find out.",
          ],
        },

        /* ========== 09 THE OTHER INTERVIEWS ========== */
        { layout: "section", text: "The other interviews", num: "09" },
        /* Cornell's general process for the whiteboard challenge. */
        {
          layout: "points",
          heading: "Whiteboard challenge",
          points: [
            "The interviewer gives you a problem.",
            "You ask questions.",
            "You brainstorm and sketch.",
            "You sum up and present one solution.",
          ],
        },
        /* Cornell: "Journey to end results matter more than the final
           product", "Vocalize your thought process". */
        {
          layout: "quote",
          quote: "You are being evaluated on your design thinking and problem solving so talk out loud",
          attribution: "Cornell Career Network",
        },
        /* Left from Cornell's do's. Right from Cornell's don'ts and Dan
           Shilov's common mistakes. */
        {
          layout: "two",
          heading: "In the room",
          left: { label: "Do", body: "Ask questions first.\nSay your assumptions.\nSketch.\nUse the interviewer's feedback." },
          right: { label: "Don't", body: "Jump straight to a solution.\nSpend more than half the time on questions.\nWork in silence." },
        },
        {
          layout: "points",
          heading: "App critique",
          points: [
            "Who is it for, and what are they trying to do?",
            "Walk through one task, screen by screen.",
            "What works, and why?",
            "What would you change, and what would it cost?",
          ],
        },
        {
          layout: "points",
          heading: "Three stories to have ready",
          points: [
            "A time you disagreed with a teammate.",
            "A time you were wrong.",
            "Something you are proud of.",
          ],
        },
        {
          layout: "statement",
          text: "You have done all of these in this class.",
          sub: "Critique, presenting to a client, working in a team, changing your mind after a test.",
        },

        /* ========== 08 START TONIGHT ========== */
        { layout: "section", text: "Start tonight", num: "10" },
        {
          layout: "exercise",
          heading: "On your own",
          prompt: "Write the one sentence for your first screen: who you are and what you are looking for. Then list the two or three projects that go under it.",
          time: "10 min",
        },
        {
          layout: "exercise",
          heading: "In pairs",
          prompt: "Present one of your projects to your partner in three minutes, in order: the problem, your role, one decision, what went wrong, what you made. Your partner asks: what would you do differently? Then switch.",
          time: "10 min",
        },
        {
          layout: "points",
          heading: "Over break",
          points: [
            "Put your site online with two projects.",
            "Show someone your first screen for three seconds. Ask what they remember.",
            "Make the list of places to apply.",
            "Practise one whiteboard challenge with a friend.",
          ],
        },
        {
          layout: "statement",
          text: "Thank you for a great semester.",
        },
      ],
    },
  ],
};

/* ============================================================================
   SLIDE CHEATSHEET

   Add a `slides: [...]` array to any week. If you leave it out, the deck is
   generated automatically from that week's title, agenda, readings and
   assignment, so every week has a usable deck from day one.

   All thirteen layouts are below. Week 1 uses every one of them, so scroll up
   for a real example of any of these. CONTINUE.md explains them at length.

   { layout: "title" }
       Auto-fills course code, week number, title and date.

   { layout: "section", text: "Teardown", num: "01" }
       Full-bleed divider. Number them.

   { layout: "statement", text: "One big line.", sub: "Optional second line." }

   { layout: "points", heading: "Heading", points: ["one", "two", "three"] }
       A point can also be { text: "...", font: "Georgia" } when the point is
       what a typeface actually looks like, not just a description of it.

   { layout: "two",
     heading: "Optional",
     left:  { label: "The case", body: "Use \n for line breaks." },
     right: { label: "However",  body: "..." } }
       Two columns. Best for a claim and its counter-claim.

   { layout: "columns",
     heading: "Three jobs people confuse",
     items: [ { label: "UI/UX design",
                body: "The screens and the path through them.",
                list: ["optional", "bullets"] }, ... ] }
       Like "two", but for three or more, each with its own list.

   { layout: "quote", quote: "...", attribution: "Who said it" }
       Do not type the quotation marks. The layout draws them.

   { layout: "person",
     role: "TA", name: "Their name", detail: "name[at]berkeley[dot]edu",
     photo: "img/w1/theirname.jpg",
     lines: ["Their introduction, in their own words."] }
       Portraits crop to 4:5. `photo` is optional: without it the slide still
       renders and leaves the frame empty until you have the picture.

   { layout: "gallery",
     heading: "All six of these are chairs",
     items: [ { src: "img/w1/chair-eames.jpg", label: "Eames Lounge Chair",
                note: "$6495" }, ... ],
     caption: "Optional line underneath." }
       A row of captioned images. `note` is set apart from the label, which is
       what makes a row of prices read as a range. Six items get a six-across
       grid; other counts wrap. Images are fitted, not cropped.

   { layout: "figure", src: "img/w1/thing.jpg", caption: "What we're looking at" }
       One image, full width. Credit the source in the caption.

   { layout: "exercise", heading: "In pairs", prompt: "Do this.", time: "10 min" }

   { layout: "nametag", heading: "...", name: "your name", caption: "..." }
       The interactive nametag: type on it, click to recolour, it tilts toward
       the pointer. Specific to the Week 1 homework.

   { layout: "assignment" }
       Auto-fills this week's assignment block. Good last slide.

   Any slide can also take:
     note: "presenter note"   shown under the card in the deck
     tap:  "\u{1F501} \u00D710"        a badge that appears when the card is clicked,
                              and goes away when it is clicked again
     bg:   "#3a0a0a"          fills the whole slide with this background
     fg:   "#3a0a0a"          sets the text color on a bg/fg slide
                              (bg/fg are for demonstrating a color choice
                              live, e.g. a slide that is deliberately hard to
                              read. Set either one and the slide goes
                              full-bleed instead of sitting in a white card.
                              Leave them out and it's a normal slide.)
   ========================================================================== */

if (typeof module !== "undefined") module.exports = COURSE;
