import { CONTACT_EMAIL, CONTACT_PHONE, SITE_NAME } from "./site";

export const campaign = {
  name: "CVA 1.0",
  title: "Free AI Bootcamp",
  organizer: SITE_NAME,
  description: "Build practical AI skills, from computer vision and neural networks to AI agents and cloud deployment.",
  about: "Explore the maths behind intelligent systems, write Python, and learn how to take a model from your computer to the cloud.",
  speakers: "We’re inviting researchers, engineers and industry experts to teach and mentor. The speaker and mentor lineup is awaiting confirmation.",
  registrationLabel: "Registration details",
  registrationStatus: "The registration link and deadline are awaiting confirmation.",
  start: "25 January 2027",
  end: "2 April 2027",
  eligibility: "Anyone passionate about AI and innovation",
  duration: "Three months",
  cost: "Free",
  schedule: "Session dates, times and delivery format are awaiting confirmation.",
};

export const dates = `${campaign.start} – ${campaign.end}`;
export const navigation = [
  ["Overview", "#about"], ["Curriculum", "#curriculum"], ["Schedule", "#schedule"],
  ["Speakers", "#speakers"], ["Get involved", "#involved"], ["FAQ", "#faq"],
] as const;

export const links = {
  home: "/",
  register: "#register",
  curriculum: "#curriculum",
  speaker: "https://forms.gle/Xm3x6m4QLHm5WjXq7",
  volunteer: "/#contact",
  email: `mailto:${CONTACT_EMAIL}`,
  phone: CONTACT_PHONE,
  whatsapp: `https://wa.me/${CONTACT_PHONE.slice(1)}`,
  // Never expose the provisional milestone form outside development.
  preview: process.env.NODE_ENV === "development"
    ? process.env.CVA_REGISTRATION_PREVIEW_URL || "https://forms.gle/NWeiZxiYfGhGkbpc6"
    : null,
};

export const curriculum = [
  ["AI foundations", "Connect the mathematics of neural networks to deep learning."],
  ["Computer vision", "Explore how convolutional networks recognize patterns in images."],
  ["Python for AI", "Use Python to build and test computer vision applications."],
  ["Language models", "Explore how large language models power AI applications."],
  ["AI agents", "Learn how agents coordinate steps to carry out a task."],
  ["APIs for AI", "Build interfaces that connect AI models to other software."],
  ["Cloud deployment", "Explore AI servers, Docker and model deployment on AWS and Google Cloud."],
  ["Applied AI", "Explore problems in health, agriculture and security, and how ideas become startups."],
];

export const opportunities = [
  { id: "call-for-speakers", title: "Speak or mentor", text: "Share your experience in AI research, engineering or deployment with learners.", action: "Apply to speak or mentor", href: links.speaker },
  { id: "volunteer", title: "Volunteer", text: "Ask the community team how your skills could support the programme.", action: "Enquire about volunteering", href: links.volunteer },
  { id: "sponsor", title: "Sponsor the bootcamp", text: "Help keep training free through funding, cloud credits or computing resources.", action: "Discuss sponsorship", href: links.email },
  { id: "partner", title: "Partner with CVA", text: "Bring your organization’s expertise, learning resources or mentorship to the bootcamp.", action: "Discuss a partnership", href: links.email },
];

export const sponsors = [
  ["MealLensAI", "/partners/meallensai.png"],
  ["iClearer", "/partners/iclearer.png"],
];

export const faq = [
  ["Who can take part?", campaign.eligibility + " is welcome to apply."],
  ["How much does it cost?", "Participation is free."],
  ["When and where are sessions held?", dates + ". " + campaign.schedule],
  ["What will I build?", "The programme includes hands-on AI implementations and projects. Specific project briefs have yet to be announced."],
  ["How can I register?", campaign.registrationStatus + " Contact Computer Vision Africa for registration enquiries."],
];
