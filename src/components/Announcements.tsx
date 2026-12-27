"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Calendar,
  X,
  ChevronLeft,
  ChevronRight,
  Expand,
} from "lucide-react";

type FeedItem = {
  id: string;
  tag: string;
  date: string;
  title: string;
  summary: string;
  image: string;
  ctaLabel: string;
  ctaHref: string;
  external?: boolean;
};

const announcementItems: FeedItem[] = [
  {
    id: "ann-4",
    tag: "Call for Speakers",
    date: "25 Jan – 2 Apr 2027",
    title: "Call for Speakers & Mentors for CVA 1.0",
    summary: `🎉 Exciting Announcement!

Computer Vision Africa is thrilled to officially open its CALL FOR SPEAKERS & MENTORS! 🚀

Want to speak or mentor at our AI Bootcamp with 4,000+ registered participants?

Computer Vision Africa is inviting AI professionals, researchers, engineers and industry experts to share their knowledge and mentor the next generation of AI talent across Africa.

🚀 CVA 1.0 – 3-Month FREE AI Bootcamp
📅 25 January – 2 April 2027

Topics Include:
✅ Neural Networks & Deep Learning
✅ Convolutional Neural Networks (CNNs)
✅ Computer Vision
✅ Large Language Models (LLMs)
✅ AI Agents
✅ AI APIs & Integration
✅ Cloud Computing (AWS & GCP, Docker)
✅ AI Deployment & Server Infrastructure

🌍 Share your knowledge. Inspire 4,000+ aspiring AI engineers. Help shape Africa's AI future!

📝 Apply to speak or mentor:
https://forms.gle/Xm3x6m4QLHm5WjXq7

📧 computervisionafrica@gmail.com
🌐 computervisionafrica.org
📱 WhatsApp: +254 748 703 778

Follow our LinkedIn: https://www.linkedin.com/company/computer-vision-africa/

Organised by @ComputerVisionAfrica

#ComputerVisionAfrica #CVA1 #AI #ArtificialIntelligence #CallForSpeakers #CallForMentors #AfricaTech`,
    image: "/events/cva-1-0-speakers-mentors.jpg",
    ctaLabel: "Apply to Speak or Mentor",
    ctaHref: "https://forms.gle/Xm3x6m4QLHm5WjXq7",
    external: true,
  },
  {
    id: "ann-3",
    tag: "Sponsorship",
    date: "25 Jan – 2 Apr 2027",
    title: "Call for Sponsors & Partners for CVA 1.0",
    summary: `🚀 CALL FOR SPONSORS & PARTNERS FOR (CVA 1.0)

Africa's next generation of AI innovators is being built, and we want you to be part of the journey!

Computer Vision Africa is inviting organizations, companies, institutions, and individuals to sponsor or partner with us for our upcoming 3-Month FREE AI Bootcamp (CVA 1.0), running from January 25 to April 2, 2027.

With over 3,000 participants expected from across Africa and beyond, this is an opportunity to support AI education, connect with emerging AI talents, increase your organization's visibility, and contribute to building Africa's AI ecosystem.

What makes CVA 1.0 special?

Participants will receive practical, hands-on training across the AI ecosystem, covering:

🧠 AI, Neural Networks & Deep Learning Mathematics
👁️ Computer Vision & CNNs
🐍 AI Development with Python
🤖 Large Language Models (LLMs)
🧩 AI Agents & Agentic Systems
⚙️ Building APIs for AI Applications
☁️ Deploying AI Models on Google Cloud & AWS
🖥️ Setting Up and Running AI Servers
🚀 Turning AI Ideas into Startups

Why Sponsor or Partner with Us?

By supporting CVA 1.0, you can:

• Reach and connect with 3,000+ aspiring AI engineers, developers, researchers, and innovators.
• Showcase your brand to a growing international AI community.
• Support accessible, practical AI education across Africa.
• Connect with emerging talents and potential future collaborators.
• Contribute to building a stronger African AI ecosystem.

We welcome partnerships and sponsorships in various forms, including financial support, cloud credits, computing resources, software tools, mentorship, learning resources, and other forms of collaboration.

Let's work together to make AI education accessible and empower the next generation of African innovators!

📅 Bootcamp: January 25 – April 2, 2027
🌍 Participants: 3,000+
💰 Participation: 100% FREE

Interested in sponsoring or partnering with us?

📧 Email: computervisionafrica@gmail.com
📱 WhatsApp: +254 748 703 778

Let's build the future of AI in Africa, together! 🌍🚀

Computer Vision Africa (CVA)

#ComputerVisionAfrica #CVA10 #AISponsorship #Partnerships #AIinAfrica #ArtificialIntelligence #MachineLearning #TechEducation #AfricaTech`,
    image: "/events/cva-1-0-sponsors.jpg",
    ctaLabel: "Partner With Us",
    ctaHref: "#contact",
  },
  {
    id: "ann-1",
    tag: "Bootcamp",
    date: "25 Jan – 2 Apr 2027",
    title: "CVA 1.0 — Intensive 3-Month Free AI Bootcamp",
    summary: `🎉 Exciting Announcement!

We’re thrilled to share that Computer Vision Africa is hosting a free 3-month AI Bootcamp — from AI math to Computer Vision, LLMs, AI Agents, and deploying AI models in the cloud! 🚀

This program is designed to help you gain hands-on experience in AI, machine learning, computer vision, LLMs, AI Agents, and hosting AI models, guided by industry mentors passionate about building Africa’s next generation of AI innovators.

What You’ll Learn at Computer Vision Africa:
1. 🧠 AI, Neural Networks & Deep Learning Mathematics
2. 👁️ Computer Vision, CNNs & Their Mathematics
3. 🐍 Computer Vision and AI with Python
4. 🤖 Large Language Models (LLMs)
5. 🧩 AI Agents and Agentic Systems
6. ⚙️ Building APIs for AI Applications
7. ☁️ Deploying AI Models on Google Cloud and AWS
8. 🖥️ Setting Up and Running Your Own AI Servers
9. 🛠️ Hands-on AI Implementations
10. How to turn your AI ideas into startups 🚀
11. Real-world AI applications in health, agriculture, and security 🌍

📅 Duration: 3 months (25th Jan – 2nd April 2027)
💰 Cost: Free
🎯 Who can join: Anyone passionate about AI and innovation
👉 Register before Jan 21st, 2027: https://lnkd.in/dFKQ7nnr
👥 Join our community: https://lnkd.in/eN8qzGSc

Big thank you to our sponsors iClearer and MealLensAI.`,
    image: "/events/cva-1-0-bootcamp.png",
    ctaLabel: "Register Before Jan 21, 2027",
    ctaHref: "https://lnkd.in/dFKQ7nnr",
    external: true,
  },
  {
    id: "ann-2",
    tag: "Milestone",
    date: "25 Jan – 2 Apr 2027",
    title: "CVA 1.0 Reaches 2,700+ Registrations from 80+ Countries",
    summary: `🎉 Exciting Announcement!

We’re thrilled to share that our upcoming 3-Month FREE AI Bootcamp (CVA 1.0) has received 2,700+ registrations from 80+ countries around the world in just 3 days!

If you haven't registered yet, don't miss out on this opportunity!

Topics to Be Covered:
1. 🧠 AI, Neural Networks and Deep Learning Mathematics
2. 👁️ Computer Vision and CNN Mathematics
3. 🐍 Computer Vision and AI with Python
4. 🤖 Large Language Models (LLMs)
5. 🧩 AI Agents
6. ⚙️ Writing APIs for AI
7. ☁️ Deploying AI Models on Google Cloud and AWS
8. 🖥️ Setting Up Your Own AI Servers

📅 Bootcamp Dates: January 25 – April 2, 2027
⏳ Application Deadline: January 20, 2027

🔗 REGISTER HERE:
https://forms.gle/NWeiZxiYfGhGkbpc6

Join our community: https://chat.whatsapp.com/BIOmpWqVgRyAe7JtoMmonG?mode=gi_t

Don't miss out, and don't let your friends miss out either.
Share this announcement with someone who should be part of CVA 1.0!

Computer Vision Africa (CVA) 🚀

#ComputerVisionAfrica #CVA10 #AIBootc`,
    image: "/events/cva-1-0-registrations.jpg",
    ctaLabel: "Register Now",
    ctaHref: "https://forms.gle/NWeiZxiYfGhGkbpc6",
    external: true,
  },
];

const WHATSAPP_COMMUNITY_URL =
  "https://chat.whatsapp.com/BIOmpWqVgRyAe7JtoMmonG?mode=gi_t";

const pastEventItems: FeedItem[] = [
  {
    id: "past-29",
    tag: "Workshop",
    date: "12 Sep 2026",
    title: "Advanced Machine Learning Workshop: From Model Building to Deployment",
    summary:
      "Joint Zindi × Computer Vision Africa workshop hosted by Zindi Ambassador Elvis K.A. Nkrumah and facilitated by Daniel Etukudo, walking builders from ML model training through production deployment.",
    image: "/events/past/event-29.png",
    ctaLabel: "Join Next Session",
    ctaHref: WHATSAPP_COMMUNITY_URL,
    external: true,
  },
  {
    id: "past-30",
    tag: "Career Session",
    date: "5 Sep 2026",
    title: "Navigating the UK Global Talent Visa Pathway: No Sponsor Needed",
    summary:
      "Interactive session with Chidozie Managwu (Founder, TalentHacked & AI Engineer, UK) and Daniel Etukudo guiding African AI engineers through the UK Global Talent Visa pathway.",
    image: "/events/past/event-30.png",
    ctaLabel: "Join Next Session",
    ctaHref: WHATSAPP_COMMUNITY_URL,
    external: true,
  },
  {
    id: "past-27",
    tag: "Bootcamp",
    date: "9–11 Jul 2026",
    title: "LLM Engineering From Beginning to Production",
    summary:
      "Three-day hands-on bootcamp led by Daniel Etukudo covering Large Language Model engineering, workflows, and taking LLM applications from prototype to production.",
    image: "/events/past/event-27.png",
    ctaLabel: "Join Next Session",
    ctaHref: WHATSAPP_COMMUNITY_URL,
    external: true,
  },
  {
    id: "past-23",
    tag: "Bootcamp",
    date: "20–27 Apr 2026",
    title: "Intensive 1-Week Free AI and Computer Vision Bootcamp",
    summary:
      "Free one-week intensive bootcamp covering AI and deep learning math, computer vision math, Python implementations, neural networks, CNNs, and collaborative builder projects.",
    image: "/events/past/event-23.png",
    ctaLabel: "Join Next Session",
    ctaHref: WHATSAPP_COMMUNITY_URL,
    external: true,
  },
  {
    id: "past-31",
    tag: "Hands-On Session",
    date: "30 Mar 2026",
    title: "Run AI Coding & Automation Assistants Locally Using Ollama (On CPU)",
    summary:
      "Practical session with Daniel Etukudo demonstrating how to run Claude-Code, Cursor, and OpenClaw locally using Ollama on CPU with zero API costs.",
    image: "/events/past/event-31.png",
    ctaLabel: "Join Next Session",
    ctaHref: WHATSAPP_COMMUNITY_URL,
    external: true,
  },
  {
    id: "past-32",
    tag: "Hands-On Session",
    date: "27 Jan 2026",
    title: "Getting Started with AI Agents in LangGraph (2026 Cohort)",
    summary:
      "Beginner-friendly hands-on session with AI Engineer Felix Ibeamaka and host Daniel Etukudo on building agentic AI workflows with LangGraph.",
    image: "/events/past/event-32.png",
    ctaLabel: "Join Next Session",
    ctaHref: WHATSAPP_COMMUNITY_URL,
    external: true,
  },
  {
    id: "past-18",
    tag: "Hands-On Session",
    date: "5 Sep 2025",
    title: "Getting Started with AI Agents in LangGraph",
    summary:
      "Interactive beginner workshop with Felix Ibeamaka and Daniel Etukudo introducing graph-based AI agents, state management, and tool-calling with LangGraph.",
    image: "/events/past/event-18.png",
    ctaLabel: "Join Next Session",
    ctaHref: WHATSAPP_COMMUNITY_URL,
    external: true,
  },
  {
    id: "past-17",
    tag: "Hands-On Session",
    date: "1 Sep 2025",
    title: "From Code to Cloud: Deploying LLM Models with Flask",
    summary:
      "Step-by-step live coding session led by Daniel Etukudo showing builders how to wrap Large Language Models in Flask APIs and deploy them to the cloud.",
    image: "/events/past/event-17.png",
    ctaLabel: "Join Next Session",
    ctaHref: WHATSAPP_COMMUNITY_URL,
    external: true,
  },
  {
    id: "past-25",
    tag: "Partnership",
    date: "4-Month Track",
    title: "Computer Vision Africa × KodeCamp 5X AI Bootcamp",
    summary:
      "Partnership between Computer Vision Africa and KodeCamp to run a dedicated 4-month Computer Vision AI track inside the KodeCamp 5X AI Bootcamp.",
    image: "/events/past/event-25.png",
    ctaLabel: "Join Next Session",
    ctaHref: WHATSAPP_COMMUNITY_URL,
    external: true,
  },
  {
    id: "past-28",
    tag: "Ecosystem",
    date: "Rwanda",
    title: "CVA Meets the Advisor to the Minister of ICT of Rwanda",
    summary:
      "Computer Vision Africa representatives met with the Advisor to the Minister of ICT of Rwanda at the Digital Transformation Center Rwanda to discuss AI talent and ecosystem collaboration.",
    image: "/events/past/event-28.png",
    ctaLabel: "Join Next Session",
    ctaHref: WHATSAPP_COMMUNITY_URL,
    external: true,
  },
  {
    id: "past-21",
    tag: "In-Person Event",
    date: "Uganda",
    title: "Getting into Artificial Intelligence for Solving Issues in Uganda",
    summary:
      "In-person session in Uganda organized by Mugabe Edwin and Ndabazi Francis Kanuga featuring Daniel Etukudo as guest speaker on applying AI to local challenges.",
    image: "/events/past/event-21.png",
    ctaLabel: "Join Next Session",
    ctaHref: WHATSAPP_COMMUNITY_URL,
    external: true,
  },
  {
    id: "past-19",
    tag: "Weekly Clinic",
    date: "Every Monday",
    title: "Debugging Your AI Projects",
    summary:
      "Recurring weekly community debugging and Q&A clinic hosted by Daniel Etukudo and Felix Ibeamaka to help builders troubleshoot real AI and ML codebases.",
    image: "/events/past/event-19.png",
    ctaLabel: "Join Next Session",
    ctaHref: WHATSAPP_COMMUNITY_URL,
    external: true,
  },
  {
    id: "past-10",
    tag: "Weekly Clinic",
    date: "Every Monday",
    title: "Debugging Your Computer Vision Projects",
    summary:
      "Weekly live troubleshooting clinic with Daniel Etukudo helping African computer vision engineers debug datasets, training pipelines, and model inference.",
    image: "/events/past/event-10.png",
    ctaLabel: "Join Next Session",
    ctaHref: WHATSAPP_COMMUNITY_URL,
    external: true,
  },
  {
    id: "past-20",
    tag: "Tutorial",
    date: "21 Dec 2024",
    title: "Create Flask APIs for AI Models, Dockerize & Host on Trafico Africa",
    summary:
      "Joint Trafico Africa × CVA tutorial with Mauricio Doniz (CEO, Trafico Africa, Cambridge PhD) and Daniel Etukudo covering Flask APIs, Docker containers, and cloud hosting.",
    image: "/events/past/event-20.png",
    ctaLabel: "Join Next Session",
    ctaHref: WHATSAPP_COMMUNITY_URL,
    external: true,
  },
  {
    id: "past-16",
    tag: "Webinar",
    date: "23 Nov 2024",
    title: "From the 70's to the Future: Evolution of Programming, Tech & the Internet",
    summary:
      "CVA webinar featuring Daniel Macmullan (Founder & Senior Software Engineer at Focus, USA) and Daniel Etukudo tracing decades of software engineering evolution.",
    image: "/events/past/event-16.png",
    ctaLabel: "Join Next Session",
    ctaHref: WHATSAPP_COMMUNITY_URL,
    external: true,
  },
  {
    id: "past-14",
    tag: "Webinar",
    date: "9 Nov 2024",
    title: "From Classical CV to Vision-Language Models — A Short Story of Computer Vision",
    summary:
      "Deep-dive webinar with Johannes Kolbe (AI Engineer at Celebrate Company & Hugging Face Fellow, Germany) and Daniel Etukudo exploring the shift from classical CV to VLMs.",
    image: "/events/past/event-14.png",
    ctaLabel: "Join Next Session",
    ctaHref: WHATSAPP_COMMUNITY_URL,
    external: true,
  },
  {
    id: "past-15",
    tag: "Webinar",
    date: "26 Oct 2024",
    title: "LLM Agents From Scratch to Project (Including Live Demo)",
    summary:
      "Technical webinar and live demo with Tariq Jamil (Founder & Principal ML Engineer at TensorDot, Pakistan) and Daniel Etukudo building LLM agents from scratch.",
    image: "/events/past/event-15.png",
    ctaLabel: "Join Next Session",
    ctaHref: WHATSAPP_COMMUNITY_URL,
    external: true,
  },
  {
    id: "past-03",
    tag: "Q&A Session",
    date: "27 Apr 2024",
    title: "Q&A in Computer Vision, AI & Building AI Startups",
    summary:
      "Interactive community Q&A and networking session with Dan Peter (Computer Vision & AI Engineer, USA) and Daniel Etukudo focused on breaking into AI and launching startups.",
    image: "/events/past/event-03.png",
    ctaLabel: "Join Next Session",
    ctaHref: WHATSAPP_COMMUNITY_URL,
    external: true,
  },
  {
    id: "past-11",
    tag: "Webinar",
    date: "12 Apr 2024",
    title: "Getting Started into Computer Vision and AI",
    summary:
      "Foundational webinar featuring Isabella Bicalho Frazeto (Computer Vision & AI Specialist at Aix-Marseille University, France) and Daniel Etukudo.",
    image: "/events/past/event-11.png",
    ctaLabel: "Join Next Session",
    ctaHref: WHATSAPP_COMMUNITY_URL,
    external: true,
  },
  {
    id: "past-02",
    tag: "Hands-On Webinar",
    date: "8 Apr 2024",
    title: "Training Custom Object Detection Models with YOLOv8",
    summary:
      "Hands-on computer vision webinar with Joel Nadar (Computer Vision & AI Engineer, India) and Daniel Etukudo on dataset preparation and training custom YOLOv8 detectors.",
    image: "/events/past/event-02.png",
    ctaLabel: "Join Next Session",
    ctaHref: WHATSAPP_COMMUNITY_URL,
    external: true,
  },
  {
    id: "past-13",
    tag: "Bootcamp",
    date: "2–24 Mar 2024",
    title: "1-Month Free Computer Vision and ML Bootcamp",
    summary:
      "Month-long weekend bootcamp co-hosted with AMA Kings Tech Hub and DalensAI featuring 8 ML and Computer Vision instructors including Daniel Etukudo, Dan Peter, Felix Nanor, and Igata John.",
    image: "/events/past/event-13.png",
    ctaLabel: "Join Next Session",
    ctaHref: WHATSAPP_COMMUNITY_URL,
    external: true,
  },
  {
    id: "past-07",
    tag: "Community Session",
    date: "11 Nov 2023",
    title: "Machine Learning and Computer Vision & Its Uses",
    summary:
      "Cross-continental technical session with ML Engineer Pradeep Selvaraj and Daniel Etukudo exploring real-world applications of machine learning and computer vision.",
    image: "/events/past/event-07.png",
    ctaLabel: "Join Next Session",
    ctaHref: WHATSAPP_COMMUNITY_URL,
    external: true,
  },
  {
    id: "past-08",
    tag: "Bootcamp",
    date: "15–17 Sep 2023",
    title: "3-Day Intro to Machine Learning with TensorFlow Bootcamp",
    summary:
      "Three-day hands-on bootcamp led by Daniel Etukudo and ML Engineer Chigo Huzaifa where participants built and trained an image recognition model using TensorFlow.",
    image: "/events/past/event-08.png",
    ctaLabel: "Join Next Session",
    ctaHref: WHATSAPP_COMMUNITY_URL,
    external: true,
  },
  {
    id: "past-06",
    tag: "Bootcamp",
    date: "13–14 Sep 2023",
    title: "2-Day Intro to Machine Learning: Build & Deploy a House Price Predictor",
    summary:
      "End-to-end Python ML bootcamp with Kafayat Ibrahim, Oluwatobi Victor, and host Daniel Etukudo taking learners from data preprocessing to deploying a live ML model.",
    image: "/events/past/event-06.png",
    ctaLabel: "Join Next Session",
    ctaHref: WHATSAPP_COMMUNITY_URL,
    external: true,
  },
  {
    id: "past-01",
    tag: "Bootcamp",
    date: "28 Aug – 1 Sep 2023",
    title: "5-Day Python Programming Bootcamp: Learn Python for Machine Learning",
    summary:
      "Five-day daily bootcamp led by Daniel Etukudo and Python Engineer Victor Jacob teaching core Python programming tailored for machine learning.",
    image: "/events/past/event-01.png",
    ctaLabel: "Join Next Session",
    ctaHref: WHATSAPP_COMMUNITY_URL,
    external: true,
  },
  {
    id: "past-12",
    tag: "Bootcamp",
    date: "5 Aug 2023",
    title: "ML for Everyone: Machine Learning Basics and Its Types (Day 3)",
    summary:
      "Community bootcamp session with ML Engineer Hassaan Huzaifa and host Daniel Etukudo breaking down supervised, unsupervised, and core machine learning paradigms.",
    image: "/events/past/event-12.png",
    ctaLabel: "Join Next Session",
    ctaHref: WHATSAPP_COMMUNITY_URL,
    external: true,
  },
  {
    id: "past-04",
    tag: "Bootcamp",
    date: "15 Jul 2023",
    title: "5 Days of Mathematics for ML & CV: Vectors (Day 1)",
    summary:
      "Foundational mathematics bootcamp session with ML Engineer Adesope Adewale and host Daniel Etukudo covering vectors for machine learning and computer vision.",
    image: "/events/past/event-04.png",
    ctaLabel: "Join Next Session",
    ctaHref: WHATSAPP_COMMUNITY_URL,
    external: true,
  },
  {
    id: "past-09",
    tag: "Bootcamp",
    date: "14 Jul 2023",
    title: "5 Days Python for ML & CV: Intro to Python (Day 1)",
    summary:
      "Kickoff session of the 5-day Python series with Daniel Etukudo and Data Scientist Prisca Ezeyinwa introducing Python fundamentals for aspiring AI engineers.",
    image: "/events/past/event-09.png",
    ctaLabel: "Join Next Session",
    ctaHref: WHATSAPP_COMMUNITY_URL,
    external: true,
  },
  {
    id: "past-05",
    tag: "Seminar",
    date: "8 Jul 2023",
    title: "Computer Vision & Machine Learning: What You Need to Know to Get Started",
    summary:
      "One of CVA's very first community seminars, featuring Igata John (CEO & Founder, Quantum Innovation Technologies) and host Daniel Etukudo.",
    image: "/events/past/event-05.png",
    ctaLabel: "Join Next Session",
    ctaHref: WHATSAPP_COMMUNITY_URL,
    external: true,
  },
];

type Tab = "announcements" | "past";

export function Announcements() {
  const [tab, setTab] = useState<Tab>("announcements");
  const [modalIdx, setModalIdx] = useState<number | null>(null);
  const [pageStart, setPageStart] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollMobile = (dir: -1 | 1) => {
    const el = scrollRef.current;
    if (!el) return;
    const step = Math.round(el.clientWidth * 0.84);
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const items = tab === "announcements" ? announcementItems : pastEventItems;
  const VISIBLE = 3;
  const canPrevPage = pageStart > 0;
  const canNextPage = pageStart + VISIBLE < items.length;
  const activeItem = modalIdx !== null ? items[modalIdx] : null;

  const closeModal = () => setModalIdx(null);
  const prevItem = () =>
    setModalIdx((i) => (i === null ? null : (i - 1 + items.length) % items.length));
  const nextItem = () =>
    setModalIdx((i) => (i === null ? null : (i + 1) % items.length));

  return (
    <section
      id="announcements"
      className="relative flex min-h-screen w-full items-center overflow-hidden border-b border-white/10 bg-black px-6 py-20 text-white md:px-14 lg:px-20"
    >
      {/* Anchor alias so #events links also land here */}
      <div id="events" className="absolute top-0" />

      {/* Full-bleed keynote auditorium background */}
      <Image
        src="/announcements-bg.jpg"
        alt="CVA Announcements and Past Events"
        fill
        unoptimized
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/55 to-black/85" />

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        {/* Header + 2-Tab Pill Switcher */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl lg:text-5xl">
              Announcements &amp; Past Events
            </h2>
          </div>

          <div className="relative z-20 inline-flex items-center gap-1 rounded-full border border-white/25 bg-black/55 p-1.5 backdrop-blur-md">
            <button
              type="button"
              onClick={() => {
                setTab("announcements");
                setPageStart(0);
                setModalIdx(null);
              }}
              className={`cursor-pointer touch-manipulation rounded-full px-5 py-2 text-xs font-semibold tracking-wide transition-all ${
                tab === "announcements"
                  ? "bg-white text-black shadow-sm"
                  : "text-white/80 hover:text-white"
              }`}
            >
              Announcements ({announcementItems.length})
            </button>
            <button
              type="button"
              onClick={() => {
                setTab("past");
                setPageStart(0);
                setModalIdx(null);
              }}
              className={`cursor-pointer touch-manipulation rounded-full px-5 py-2 text-xs font-semibold tracking-wide transition-all ${
                tab === "past"
                  ? "bg-white text-black shadow-sm"
                  : "text-white/80 hover:text-white"
              }`}
            >
              Past Events ({pastEventItems.length})
            </button>
          </div>
        </div>

        {/* Single-Row 3-Card Showcase with Left/Right Arrows */}
        <div className="relative mt-12">
          {/* Mobile: horizontally scrollable row of all items. Desktop: 3-column grid paged by pageStart. */}
          <div
            ref={scrollRef}
            className={`-mx-6 flex snap-x snap-proximity gap-4 overflow-x-auto px-6 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:grid md:snap-none md:gap-6 md:overflow-visible md:px-0 md:pb-0 ${
              items.length === 1
                ? "justify-center md:mx-auto md:max-w-md md:grid-cols-1"
                : "md:grid-cols-3"
            }`}
          >
            {items.map((item, index) => {
              const inPage = index >= pageStart && index < pageStart + VISIBLE;
              return (
              <button
                key={item.id}
                type="button"
                onClick={() => setModalIdx(index)}
                className={`group flex w-[82%] shrink-0 cursor-pointer touch-manipulation snap-center flex-col overflow-hidden rounded-2xl border border-white/20 bg-black/65 text-left backdrop-blur-md transition-all hover:border-white/50 hover:bg-black/75 focus:outline-none md:w-auto md:shrink ${
                  inPage ? "" : "md:hidden"
                }`}
              >
                {/* Tall Image Preview Area */}
                <div className="relative h-60 w-full overflow-hidden bg-black/80">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <span className="absolute top-3.5 left-3.5 rounded-full border border-white/15 bg-black/75 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
                    {item.tag}
                  </span>
                  <span className="absolute right-3.5 bottom-3.5 inline-flex items-center gap-1 rounded-full bg-black/75 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white/90 opacity-0 transition-opacity group-hover:opacity-100">
                    <Expand className="h-3 w-3" />
                    Expand
                  </span>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-xs text-white/60">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>{item.date}</span>
                    </div>
                    <h3 className="mt-2.5 font-display text-lg font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-white/75">
                      {item.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-white/15 pt-4 text-xs font-semibold uppercase tracking-[0.14em] text-white/90">
                    <span>View Details</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </button>
              );
            })}
          </div>

          {/* Mobile Scroll Arrows when more than 1 item exists */}
          {items.length > 1 && (
            <div className="mt-5 flex items-center justify-between md:hidden">
              <span className="font-mono text-xs text-white/65">
                Swipe or tap arrows ({items.length})
              </span>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => scrollMobile(-1)}
                  className="inline-flex h-10 w-10 cursor-pointer touch-manipulation items-center justify-center rounded-full border border-white/30 bg-black/60 text-white transition-all hover:border-white hover:bg-white hover:text-black"
                  aria-label="Scroll previous events"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollMobile(1)}
                  className="inline-flex h-10 w-10 cursor-pointer touch-manipulation items-center justify-center rounded-full border border-white/30 bg-black/60 text-white transition-all hover:border-white hover:bg-white hover:text-black"
                  aria-label="Scroll next events"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          )}

          {/* Row Navigation Arrows (desktop only) when more than 3 items exist */}
          {items.length > VISIBLE && (
            <div className="mt-7 hidden items-center justify-between md:flex">
              <span className="font-mono text-xs text-white/65">
                Showing {pageStart + 1}–{Math.min(pageStart + VISIBLE, items.length)} of{" "}
                {items.length}
              </span>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  disabled={!canPrevPage}
                  onClick={() => setPageStart((p) => Math.max(0, p - 1))}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-black/60 text-white transition-all hover:border-white hover:bg-white hover:text-black disabled:cursor-not-allowed disabled:opacity-30"
                  aria-label="Previous events"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  disabled={!canNextPage}
                  onClick={() =>
                    setPageStart((p) =>
                      Math.min(items.length - VISIBLE, p + 1)
                    )
                  }
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-black/60 text-white transition-all hover:border-white hover:bg-white hover:text-black disabled:cursor-not-allowed disabled:opacity-30"
                  aria-label="Next events"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Bottom CTA removed */}
      </div>

      {/* Unified Detail Modal (Image + Full Description + CTA) */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          onClick={closeModal}
        >
          {/* Prev Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prevItem();
            }}
            className="hidden rounded-full border border-white/25 bg-black/70 p-2.5 text-white transition-colors hover:bg-white hover:text-black md:absolute md:left-6 md:block"
            aria-label="Previous item"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Modal Card */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative grid max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-3xl border border-white/20 bg-[#0d0f12] text-white shadow-2xl md:grid-cols-12"
          >
            <button
              type="button"
              onClick={closeModal}
              className="absolute top-4 right-4 z-20 rounded-full border border-white/20 bg-black/75 p-2 text-white transition-colors hover:bg-white hover:text-black"
              aria-label="Close modal"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Left: Full Uncropped Image */}
            <div className="flex items-center justify-center bg-black p-4 md:col-span-7 md:p-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activeItem.image}
                alt={activeItem.title}
                className="max-h-[45vh] w-auto rounded-xl object-contain md:max-h-[78vh]"
              />
            </div>

            {/* Right: Full Details & Action */}
            <div className="flex max-h-[45vh] flex-col justify-between overflow-y-auto p-6 md:col-span-5 md:max-h-[90vh] md:p-8">
              <div>
                <div className="flex items-center gap-3">
                  <span className="rounded-full bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-black">
                    {activeItem.tag}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-white/60">
                    <Calendar className="h-3.5 w-3.5" />
                    {activeItem.date}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-bold leading-snug text-white">
                  {activeItem.title}
                </h3>

                <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-white/80">
                  {activeItem.summary}
                </p>
              </div>

              <div className="mt-8 flex flex-col gap-3 border-t border-white/15 pt-6">
                <a
                  href={activeItem.ctaHref}
                  target={activeItem.external ? "_blank" : undefined}
                  rel={activeItem.external ? "noopener noreferrer" : undefined}
                  onClick={() => !activeItem.external && closeModal()}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-black transition-opacity hover:opacity-90"
                >
                  <span>{activeItem.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <div className="flex items-center justify-between text-xs text-white/50 md:hidden">
                  <button
                    type="button"
                    onClick={prevItem}
                    className="rounded-full border border-white/20 px-3 py-1.5 text-white"
                  >
                    Prev
                  </button>
                  <button
                    type="button"
                    onClick={nextItem}
                    className="rounded-full border border-white/20 px-3 py-1.5 text-white"
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Next Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              nextItem();
            }}
            className="hidden rounded-full border border-white/25 bg-black/70 p-2.5 text-white transition-colors hover:bg-white hover:text-black md:absolute md:right-6 md:block"
            aria-label="Next item"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </section>
  );
}
