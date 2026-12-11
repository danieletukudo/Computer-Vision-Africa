export const faqItems = [
  {
    question: "What is Computer Vision Africa (CVA)?",
    answer:
      "Computer Vision Africa (CVA) is an AI and computer vision community founded to raise African AI talent and startups that build advanced solutions for the continent across healthcare, agriculture, security, and infrastructure.",
  },
  {
    question: "What does Computer Vision Africa teach and build?",
    answer:
      "CVA covers AI, neural networks, deep learning and CNN mathematics, computer vision with Python, Large Language Models (LLMs), AI agents and agentic systems, building AI APIs, deploying models on Google Cloud and AWS, running self-hosted AI servers, hands-on implementations, and turning AI ideas into startups.",
  },
  {
    question: "Who can join Computer Vision Africa, and is it free?",
    answer:
      "Builders, learners, engineers, and mentors across Africa and the global diaspora can join Computer Vision Africa through our WhatsApp community. Our training bootcamps and community sessions are kept free for builders through grants, sponsorships, and donations.",
  },
  {
    question: "How big is the Computer Vision Africa community?",
    answer:
      "Computer Vision Africa has grown to 3,000+ members and applicants across 104 countries worldwide, with 30+ bootcamps and technical community sessions hosted over the past 3 years.",
  },
  {
    question: "Who founded Computer Vision Africa and how did it start?",
    answer:
      "Computer Vision Africa was founded by AI engineer Daniel Etukudo. It began in July 2023 in Lagos, Nigeria as a small WhatsApp group hosting free AI and computer vision sessions with speakers from the US, Europe, India, and Nigeria. After growing to 400 members in four months, it formally expanded and became Computer Vision Africa in March 2024.",
  },
  {
    question: "Where does Computer Vision Africa operate and what is its startup goal?",
    answer:
      "CVA connects 3,000+ members across 104 countries worldwide and is expanding physical bootcamps and meetups across Nigeria, Ghana, Kenya, Rwanda, and beyond. Our goal is to launch 100 AI startups solving real African problems in healthcare, agriculture, security, and infrastructure.",
  },
  {
    question: "How can organizations, sponsors, or investors partner with CVA?",
    answer:
      "Sponsors, grant partners, physical venue hosts, incubators, investors, and volunteer speakers can reach out through the Get in Touch section on this page, email computervisionafrica@gmail.com, or message +254 748 703 778 on WhatsApp.",
  },
] as const;

export function FAQ() {
  return (
    <section
      id="faq"
      className="w-full border-b border-white/10 bg-black px-6 py-20 text-white md:px-14 lg:px-20"
    >
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/60">
            Quick Answers
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl">
            Frequently Asked Questions
          </h2>
        </div>

        <dl className="mt-10 divide-y divide-white/15 border-y border-white/15">
          {faqItems.map((item) => (
            <div key={item.question} className="py-6">
              <dt className="font-display text-base font-bold tracking-wide text-white sm:text-lg">
                {item.question}
              </dt>
              <dd className="mt-2 text-sm leading-relaxed text-white/75">
                {item.answer}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
