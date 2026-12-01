export interface GuideSection {
  id: string;
  heading: string;
  body: string[];
  bullets?: string[];
}

export interface Guide {
  slug: string;
  title: string;
  description: string;
  updated: string; // YYYY-MM-DD, edit when you update the guide
  readMins: number;
  category: string; // category slug for the "see live listings" link
  sections: GuideSection[];
}

/**
 * EDIT THESE. Google rewards real experience. Add your own stories, screenshots,
 * names of programmes you have seen, and mistakes you have made. Then update "updated".
 */
export const GUIDES: Guide[] = [
  {
    "slug": "fully-funded-scholarships-for-nigerians",
    "title": "Fully Funded Scholarships for Nigerians: How to Apply",
    "description": "What “fully funded” really covers, where Nigerians can look, which documents to prepare early and how to plan around deadlines.",
    "updated": "2026-11-30",
    "readMins": 4,
    "category": "scholarships",
    "sections": [
      {
        "id": "meaning",
        "heading": "What “fully funded” should mean",
        "body": [
          "The phrase is used loosely. Before you get excited, open the official page and list what is paid for and what is left to you."
        ],
        "bullets": [
          "Tuition and compulsory school fees.",
          "A living allowance, and for how long.",
          "Flights, visa and health cover.",
          "Anything you must pay first and claim back."
        ]
      },
      {
        "id": "where",
        "heading": "Where to look",
        "body": [
          "Start with government-backed awards, university funding pages and foundations that publish their own rules. Chevening, Commonwealth Scholarships and DAAD awards are well-known names to check. Each has its own eligibility and timetable, so read the current round on the official site."
        ]
      },
      {
        "id": "documents",
        "heading": "Prepare these early",
        "body": [
          "Documents delay more applications than essays do. Gather what applies to you before a deadline is close."
        ],
        "bullets": [
          "A valid international passport.",
          "Transcripts and degree certificates.",
          "Referees who have agreed to write for you.",
          "A CV and a draft personal statement.",
          "Test results, if the programme asks for them."
        ]
      },
      {
        "id": "timing",
        "heading": "Plan backwards from the deadline",
        "body": [
          "Many awards close months before study begins. Write the closing date down, then set earlier dates for referees, essays and uploads. Check whether you need a university offer first."
        ]
      },
      {
        "id": "safety",
        "heading": "Protect yourself",
        "body": [
          "Never pay an agent for a “guaranteed” scholarship. Nobody outside the selection panel can promise you one."
        ]
      }
    ]
  },
  {
    "slug": "scholarship-personal-statement",
    "title": "How to Write a Scholarship Personal Statement",
    "description": "A simple structure for a scholarship personal statement, with questions to answer, mistakes to cut and a final checklist.",
    "updated": "2026-11-30",
    "readMins": 4,
    "category": "scholarships",
    "sections": [
      {
        "id": "question",
        "heading": "Answer the question asked",
        "body": [
          "Copy the prompt to the top of your page. Underline every thing it asks for. A beautiful essay that misses one part is still incomplete."
        ]
      },
      {
        "id": "structure",
        "heading": "A structure that works",
        "body": [
          "You do not need a dramatic opening. A clear one is better."
        ],
        "bullets": [
          "A real moment or problem that shaped your interest.",
          "What you did about it, with evidence.",
          "What you still need to learn.",
          "Why this course and this award fit that gap.",
          "What you plan to do afterwards."
        ]
      },
      {
        "id": "evidence",
        "heading": "Show, with details",
        "body": [
          "“I am a hardworking leader” proves nothing. “I organised Saturday maths classes for my neighbourhood for a year” gives the reader something to believe. Use only things that are true and that you can explain in an interview."
        ]
      },
      {
        "id": "mistakes",
        "heading": "Cut these",
        "body": [
          "Read your draft aloud and remove what any applicant could have written."
        ],
        "bullets": [
          "Long quotes from famous people.",
          "The same statement sent to every programme.",
          "Praise for the university copied from its website.",
          "Claims you cannot support."
        ]
      },
      {
        "id": "final",
        "heading": "Before you send it",
        "body": [
          "Check the word limit, ask someone you trust to read it, and write it in your own voice. Some programmes restrict AI-written applications, so read their rules."
        ]
      }
    ]
  },
  {
    "slug": "remote-jobs-with-no-experience-africa",
    "title": "Remote Jobs With No Experience: Where to Begin in Africa",
    "description": "A realistic starting plan for beginners in Nigeria and across Africa: build proof, pick a role, apply well and avoid pay-to-start traps.",
    "updated": "2026-11-30",
    "readMins": 4,
    "category": "remote-jobs",
    "sections": [
      {
        "id": "truth",
        "heading": "The honest starting point",
        "body": [
          "Entry-level remote work is competitive because people from many countries apply. “No experience” rarely means “no proof”. Your task is to show you can do one thing well."
        ]
      },
      {
        "id": "pick",
        "heading": "Pick one direction",
        "body": [
          "Choose a role you can practise from where you are, then learn its basic tools."
        ],
        "bullets": [
          "Web development: build small working sites.",
          "Data: clean a public dataset and explain what you found.",
          "Design: redesign one screen and say why.",
          "Customer support: write clear sample replies to hard questions.",
          "Writing: publish a few useful pieces."
        ]
      },
      {
        "id": "proof",
        "heading": "Build proof",
        "body": [
          "Three finished pieces beat ten unfinished ones. Put them where a stranger can open them on a phone, and describe your own part honestly."
        ]
      },
      {
        "id": "apply",
        "heading": "Apply with care",
        "body": [
          "Check the location rule first. Then send a short note that names the role, links to your closest work and answers any question in the post."
        ]
      },
      {
        "id": "traps",
        "heading": "Walk away from these",
        "body": [
          "A real employer does not charge you to start."
        ],
        "bullets": [
          "Registration, training or “activation” fees.",
          "Requests for your bank login or one-time codes.",
          "Large pay for vague tasks.",
          "Jobs offered without any conversation or test."
        ]
      }
    ]
  },
  {
    "slug": "get-paid-from-abroad-nigeria",
    "title": "How to Get Paid for Remote Work From Nigeria",
    "description": "Questions to ask before you start remote work, how to compare payment options, and the records to keep.",
    "updated": "2026-11-30",
    "readMins": 3,
    "category": "remote-jobs",
    "sections": [
      {
        "id": "ask",
        "heading": "Agree these before you start",
        "body": [
          "Settle payment in writing before the first day of work."
        ],
        "bullets": [
          "The amount and the currency.",
          "The pay date.",
          "The payment method.",
          "Who covers transfer and conversion fees.",
          "Whether you are an employee or a contractor."
        ]
      },
      {
        "id": "compare",
        "heading": "Compare payment options",
        "body": [
          "Common routes include a domiciliary account, an international transfer service or a platform your client already uses. Availability, fees and rules change, so check the provider’s own current terms and whether it is properly licensed.",
          "Compare what actually reaches you: the transfer fee plus the exchange rate."
        ]
      },
      {
        "id": "records",
        "heading": "Keep records",
        "body": [
          "Save contracts, invoices and payment receipts. They help with disputes, visa applications and tax. Ask a tax professional what applies to your situation."
        ]
      },
      {
        "id": "safety",
        "heading": "Stay safe",
        "body": [
          "Be wary of anyone who wants you to receive money and forward it elsewhere. That can make you part of a fraud. Never share your PIN, password or one-time code."
        ]
      }
    ]
  },
  {
    "slug": "tech-internships-nigeria-students",
    "title": "Tech Internships in Nigeria: A Student’s Guide",
    "description": "How students can find a tech internship in Nigeria, what to put on a first CV, and how to check an offer before accepting.",
    "updated": "2026-11-30",
    "readMins": 3,
    "category": "internships",
    "sections": [
      {
        "id": "when",
        "heading": "Start before you need it",
        "body": [
          "If your course has a required industrial training period, such as SIWES, find out your school’s dates and paperwork early and begin contacting organisations well ahead."
        ]
      },
      {
        "id": "where",
        "heading": "Where to look",
        "body": [
          "Use more than one route."
        ],
        "bullets": [
          "Careers pages of companies you would like to join.",
          "Your department, lecturers and alumni.",
          "Local tech communities and hubs.",
          "Directories that link to the original listing."
        ]
      },
      {
        "id": "cv",
        "heading": "A first CV that helps",
        "body": [
          "Keep it to one page. Lead with skills you can show, then projects, then education. Link to your work."
        ]
      },
      {
        "id": "message",
        "heading": "A short message to send",
        "body": [
          "Say who you are, what you can already do, the months you are available and one reason you chose that organisation. Attach your CV and follow up once."
        ]
      },
      {
        "id": "check",
        "heading": "Check the offer",
        "body": [
          "Ask about duties, supervision, hours, location, pay or allowance and the end date. Do not pay for a placement."
        ]
      }
    ]
  },
  {
    slug: "find-remote-tech-jobs-africa",
    title: "How to Find Real Remote Tech Jobs as an African Developer",
    description:
      "A practical, honest guide to finding remote tech jobs from Nigeria or anywhere in Africa: where to look, how to read a job post, and how to avoid scams.",
    updated: "2026-11-14",
    readMins: 6,
    category: "remote-jobs",
    sections: [
      {
        id: "start-here",
        heading: "Start here: what “remote” really means",
        body: [
          "When a post says “remote”, it can mean three very different things. It can mean work from anywhere in the world. It can mean work from specific countries only. Or it can mean remote inside one time zone, which quietly rules out many of us.",
          "Before you write a single line of a cover letter, find the sentence about location. If it says “US only” or “must be authorised to work in the EU”, move on. Your time is worth more than a long shot.",
        ],
      },
      {
        id: "where-to-look",
        heading: "Where to look (and where not to)",
        body: [
          "The best leads usually come from three places: a company’s own careers page, a hiring post by a real person on a professional network, and a curated directory like this one that links to the original source.",
          "Be careful with posts that only exist on a random chat group with no company name. If you can’t find the employer’s website, treat the post as unverified.",
        ],
        bullets: [
          "Check the company has a real website and real people on a professional profile.",
          "Search the company name with the word “scam” before you apply.",
          "Apply on the company’s own page when you can, not through a middleman form.",
        ],
      },
      {
        id: "read-the-post",
        heading: "How to read a job post in two minutes",
        body: [
          "Look for the stack, the level and the time zone. A role asking for 8 years of experience and paying junior money is a red flag. So is a role that is vague about what you will actually build.",
          "Then check the hours. If the team works 9 to 5 in New York, you will be working from about 2 pm to 10 pm in Lagos. Some people love that. Some burn out. Decide before you apply.",
        ],
      },
      {
        id: "get-paid",
        heading: "Getting paid across borders",
        body: [
          "Ask early how you will be paid. Many African developers use a mix of bank transfers, payment platforms and, in some cases, a local contractor agreement. Whatever the method, get the terms in writing and keep records for tax.",
          "A real employer will never ask you to pay for equipment, training or a “processing fee” before you start.",
        ],
      },
      {
        id: "scam-signs",
        heading: "Quick signs of a fake offer",
        body: ["If you see two or more of these, stop and check again."],
        bullets: [
          "The offer arrives before any real interview.",
          "They ask for money, gift cards or your bank login.",
          "The email comes from a free address that does not match the company.",
          "The pay is far above the market for the job.",
        ],
      },
      {
        id: "next-step",
        heading: "Your next step",
        body: [
          "Pick five roles from the live list, write a short, specific note for each, and send them this week. Small and steady beats perfect and never sent.",
        ],
      },
    ],
  },
  {
    slug: "fellowships-for-african-tech-talent",
    title: "Fellowships for African Tech Talent: How to Apply and Stand Out",
    description:
      "How fellowships work, who they are for, and a simple method for writing an application that gets read, with a checklist you can reuse.",
    updated: "2026-11-14",
    readMins: 5,
    category: "fellowships",
    sections: [
      {
        id: "what-is-a-fellowship",
        heading: "What a fellowship actually is",
        body: [
          "A fellowship is a structured programme that gives you funding, mentorship, a network, or all three, usually for a fixed period. Some are for researchers, some for founders, some for early-career engineers. They are not the same as a job, and they are not the same as a scholarship.",
          "Read the first paragraph of the official page twice. It tells you who the programme is built for. If that person is not you, save your energy for the next one.",
        ],
      },
      {
        id: "who-qualifies",
        heading: "Who usually qualifies",
        body: [
          "Eligibility is where most people lose time. Look for age limits, residency rules, education level, and whether you must already have a project or a company.",
        ],
        bullets: [
          "Age and career stage (student, early-career, mid-career).",
          "Country of citizenship or residence.",
          "Whether English proficiency or a test is required.",
          "Whether you need a reference letter, and from whom.",
        ],
      },
      {
        id: "write-it",
        heading: "A simple way to write the application",
        body: [
          "Selectors read hundreds of applications. Make yours easy. Say what you have built, what you want to build next, and why this programme is the right place to do it. Use numbers where you can, like users, sales, or hours saved.",
          "Write the first draft in plain words, as if you were telling a friend. Then cut every sentence that does not prove something.",
        ],
      },
      {
        id: "checklist",
        heading: "Before you press submit",
        body: ["Run through this once, slowly."],
        bullets: [
          "Did I answer exactly the question that was asked?",
          "Did I check the deadline in my own time zone?",
          "Did someone else read it for typos?",
          "Did I save a copy of everything I sent?",
        ],
      },
    ],
  },
  {
    slug: "spot-fake-jobs-and-scholarships",
    title: "How to Spot Fake Jobs, Scholarships and Fellowships (Scam Checklist)",
    description:
      "A short checklist to tell real opportunities from scams, with the red flags we see most often and what to do if you already paid.",
    updated: "2026-11-14",
    readMins: 4,
    category: "news",
    sections: [
      {
        id: "golden-rule",
        heading: "The golden rule",
        body: [
          "Real opportunities do not charge you to be considered. If you are asked to pay an application fee, a “processing” fee or a “slot” fee, walk away. Genuine programmes make their money elsewhere.",
        ],
      },
      {
        id: "red-flags",
        heading: "Red flags that show up again and again",
        body: ["Scammers copy real brands, so the logo alone proves nothing."],
        bullets: [
          "Pressure to act today, or you will “lose your slot”.",
          "Contact only through chat apps, never a company email.",
          "Spelling and grammar that a real organisation would not publish.",
          "A link that looks like the real site but has a slightly different address.",
          "Promises of guaranteed admission or guaranteed income.",
        ],
      },
      {
        id: "verify",
        heading: "How to verify in five minutes",
        body: [
          "Open the organisation’s official website by typing the address yourself, not by clicking a message. Find the same opportunity there. If it isn’t listed, ask them by email using the address on their own site.",
          "Search the programme name together with “scam” or “fake”. Real people usually warn each other.",
        ],
      },
      {
        id: "paid-already",
        heading: "If you already paid",
        body: [
          "Stop sending money. Keep screenshots and receipts. Tell your bank or payment provider quickly, and report the account to your local cybercrime unit. It may not bring the money back, but it protects the next person.",
        ],
      },
    ],
  },
];

export const guideBySlug = (slug: string) => GUIDES.find((g) => g.slug === slug);
