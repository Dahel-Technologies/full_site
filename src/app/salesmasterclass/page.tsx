import type { Metadata } from "next";
import Image from "next/image";
import SpotlightCard from "@/components/SpotlightCard";
import SalesMasterclassFaq from "@/components/SalesMasterclassFaq";
import SalesMasterclassCountdown from "@/components/SalesMasterclassCountdown";
import FoldText from "@/components/animations/FoldText";

export const metadata: Metadata = {
  title: "Sales Masterclass — KB Matrix × Dahel Technologies",
  description:
    "You're more qualified for a sales job than you think. Join KB Matrix and Dahel Technologies for a practical two-hour live masterclass on how to sell, build confidence in sales, and get hired into sales roles. Saturday, 5 December 2026 on Google Meet.",
  openGraph: {
    title: "Sales Masterclass — KB Matrix × Dahel Technologies",
    description:
      "A practical two-hour live masterclass on how to sell, build confidence in sales and get hired into sales roles. Top performers get an internship offer.",
    type: "website",
  },
};

const REGISTRATION_URL = "https://nestuge.com/salesmasterclass";
const YOUTUBE_VIDEO_ID = "gdy7Wnb7PnA";
const YOUTUBE_EMBED_URL = `https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}?rel=0&modestbranding=1&playsinline=1`;
const YOUTUBE_WATCH_URL = "https://youtube.com/shorts/gdy7Wnb7PnA?feature=share";
const WHATSAPP_URL =
  "https://wa.me/2347047581704?text=Hello!%20I%20have%20an%20enquiry%20about%20the%20KB%20Matrix%20%C3%97%20Dahel%20Technologies%20Sales%20Masterclass.";

const HERO_HEADLINE_SEGMENTS = [
  { text: "YOU'RE MORE QUALIFIED FOR A" },
  {
    text: "SALES JOB",
    className:
      "text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-cyan-200 to-pink-400",
  },
  { text: "THAN YOU THINK." },
];

const WHY_SALES_PILLARS = [
  {
    number: "01",
    title: "Understanding Needs",
    desc: "Listening deeply to uncover what people and businesses truly require.",
  },
  {
    number: "02",
    title: "Communicating Solutions",
    desc: "Translating complex products and services into clear, compelling value.",
  },
  {
    number: "03",
    title: "Building Relationships",
    desc: "Earning trust and nurturing long-term professional connections.",
  },
  {
    number: "04",
    title: "Creating Value",
    desc: "Identifying opportunities and helping turn customer interest into revenue.",
  },
];

const CURRICULUM_MODULES = [
  {
    number: "01",
    title: "Understanding Sales",
    img: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80&auto=format&fit=crop",
    imgAlt: "Professionals discussing modern sales strategy in a meeting",
    points: [
      "What sales really means in today's business environment.",
      "How sales teams contribute to business growth.",
      "Different sales opportunities across technology and corporate environments.",
      "The skills employers look for when recruiting sales professionals.",
    ],
  },
  {
    number: "02",
    title: "How to Sell",
    img: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&q=80&auto=format&fit=crop",
    imgAlt: "Business leaders building trust in a client conversation",
    points: [
      "Understanding customer needs and identifying opportunities.",
      "Communicating the value of a product or service.",
      "Building customer trust and professional relationships.",
      "Approaching potential customers.",
      "Handling questions and objections.",
      "Developing confidence in sales conversations.",
    ],
  },
  {
    number: "03",
    title: "How to Get Hired into Sales",
    img: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&q=80&auto=format&fit=crop",
    imgAlt: "Candidate positioning transferable experience for sales interviews",
    points: [
      "Identifying transferable skills that make you suitable for sales roles.",
      "Understanding what companies look for in sales candidates.",
      "Positioning your existing professional experience for sales opportunities.",
      "Presenting yourself during sales job applications and interviews.",
      "Understanding how to pursue opportunities in technology and corporate sales.",
    ],
  },
  {
    number: "04",
    title: "Exploring Sales Career Opportunities",
    img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80&auto=format&fit=crop",
    imgAlt: "Technology and B2B sales team collaborating on growth pathways",
    points: [
      "Understanding sales roles within technology companies.",
      "Exploring business-to-business (B2B) sales opportunities.",
      "Understanding the relationship between sales, marketing and business development.",
      "Identifying possible career pathways in sales.",
    ],
  },
];

const AUDIENCE_GROUPS = [
  {
    title: "Technology Professionals",
    description:
      "Software developers, data analysts, cybersecurity professionals, IT specialists, product professionals and other technology practitioners interested in exploring sales opportunities.",
    img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&q=80&auto=format&fit=crop",
    imgAlt: "Technology professionals collaborating with laptops",
  },
  {
    title: "Corporate and Business Professionals",
    description:
      "Individuals working in administration, customer service, operations, marketing, communications, business development and related fields.",
    img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&q=80&auto=format&fit=crop",
    imgAlt: "Corporate and business professionals working together",
  },
  {
    title: "Job Seekers and Career Changers",
    description:
      "People looking to explore sales as a career path, including those without previous sales experience.",
    img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80&auto=format&fit=crop",
    imgAlt: "Career changer preparing for new professional roles",
  },
  {
    title: "Entrepreneurs and Business Owners",
    description:
      "Individuals who want to improve their ability to sell their products, services and business ideas.",
    img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80&auto=format&fit=crop",
    imgAlt: "Business owner planning growth and customer outreach",
  },
  {
    title: "Young Professionals and Graduates",
    description:
      "People interested in developing commercially valuable skills and exploring opportunities in the business world.",
    img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80&auto=format&fit=crop",
    imgAlt: "Graduates and young professionals advancing their careers",
  },
];

const TRANSFERABLE_SKILLS = [
  "Communication.",
  "Problem-solving.",
  "Negotiation.",
  "Customer engagement.",
  "Presentation.",
  "Relationship management.",
  "Technical knowledge.",
  "Persuasion and influencing.",
];

const MASTERCLASS_DETAILS = [
  { label: "Programme", value: "Sales Masterclass" },
  { label: "Organisers", value: "KB Matrix × Dahel Technologies" },
  { label: "Date", value: "Saturday, 5 December 2026" },
  { label: "Duration", value: "2 hours" },
  { label: "Delivery", value: "Live online session" },
  { label: "Platform", value: "Google Meet" },
  {
    label: "Registration Fee",
    value: "₦10,000 (~$7.50 USD outside Nigeria)",
    highlight: true,
  },
  { label: "Experience Required", value: "None" },
  { label: "Availability", value: "Limited slots" },
];

export default function SalesMasterclassPage() {
  return (
    <div className="min-h-screen bg-white text-navy-900 pb-20 w-full max-w-full overflow-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative isolate pt-10 sm:pt-14 md:pt-18 pb-16 md:pb-24 px-4 sm:px-6 bg-gradient-to-b from-[#041026] via-[#0a192f] to-[#0f2447] text-white overflow-hidden">
        {/* Ambient architectural glows */}
        <div
          className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full bg-electric-blue/25 blur-[130px] -z-10"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute top-1/3 -right-24 w-[420px] h-[420px] rounded-full bg-magenta-600/20 blur-[120px] -z-10"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-0 -left-24 w-[380px] h-[380px] rounded-full bg-cyan-500/15 blur-[120px] -z-10"
          aria-hidden="true"
        />

        <div className="max-w-6xl mx-auto">
          {/* Top Co-Branded Badges (clean typography, no icons) */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-6 text-center">
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-blue-100 font-bold text-xs sm:text-sm tracking-wide backdrop-blur-md">
              KB Matrix × Dahel Technologies
            </span>
            <span className="inline-block px-4 py-1.5 rounded-full bg-magenta-600/25 border border-magenta-500/40 text-pink-200 font-extrabold text-xs sm:text-sm uppercase tracking-wider">
              Before 2027, make the move.
            </span>
          </div>

          {/* FoldText Headline & Subheadline */}
          <div className="max-w-4xl mx-auto text-center mb-8 sm:mb-9">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1] text-white mb-5">
              <FoldText segments={HERO_HEADLINE_SEGMENTS} />
            </h1>

            <p className="text-base sm:text-xl md:text-2xl text-blue-100/95 font-semibold leading-relaxed max-w-3xl mx-auto mb-7">
              A practical two-hour masterclass on how to sell, build confidence
              in sales and get hired into sales roles.
            </p>

            {/* Quick Event Strip */}
            <div className="inline-flex flex-wrap items-center justify-center gap-x-3.5 gap-y-2 px-5 py-3 rounded-2xl bg-white/8 border border-white/15 backdrop-blur-md text-xs sm:text-sm font-semibold text-blue-100">
              <span>Saturday, 5 December 2026</span>
              <span className="text-white/25 hidden sm:inline">•</span>
              <span>Two Hours</span>
              <span className="text-white/25 hidden sm:inline">•</span>
              <span>Live on Google Meet</span>
              <span className="text-white/25 hidden sm:inline">•</span>
              <span className="text-amber-300 font-extrabold">
                ₦10,000 (~$7.50 USD)
              </span>
            </div>
          </div>

          {/* LIVE COUNTDOWN TIMER (React Bits Counter Animation) */}
          <div className="mb-8 sm:mb-10">
            <SalesMasterclassCountdown />
          </div>

          {/* WIDE, MOBILE-RESPONSIVE IMMEDIATE HERO VIDEO PLAYER */}
          <div className="w-full max-w-4xl mx-auto mb-10 sm:mb-12">
            <div className="rounded-2xl sm:rounded-3xl p-2 sm:p-3 bg-gradient-to-b from-white/15 via-white/8 to-white/5 border border-white/20 shadow-[0_25px_70px_-15px_rgba(0,0,0,0.65)] backdrop-blur-md">
              {/* Clean Video Top Bar (no vector icons) */}
              <div className="flex items-center justify-between gap-3 px-3 sm:px-4 py-2 sm:py-2.5 mb-2 rounded-xl bg-navy-900/80 border border-white/10 text-xs sm:text-sm">
                <div className="flex items-center gap-2.5 font-bold text-white min-w-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-magenta-500 animate-pulse shrink-0" />
                  <span className="truncate">
                    Watch Now: Sales Masterclass Overview
                  </span>
                </div>
                <a
                  href={YOUTUBE_WATCH_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-200 hover:text-white font-semibold shrink-0 transition-colors text-xs underline underline-offset-2"
                >
                  Open on YouTube
                </a>
              </div>

              {/* Responsive Wide YouTube Embed */}
              <div className="relative w-full aspect-[4/5] sm:aspect-video rounded-xl sm:rounded-2xl overflow-hidden bg-black">
                <iframe
                  src={YOUTUBE_EMBED_URL}
                  title="Sales Masterclass — KB Matrix × Dahel Technologies"
                  className="absolute inset-0 w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            </div>
          </div>

          {/* Hero Supporting Copy + Primary CTA */}
          <div className="max-w-4xl mx-auto">
            <div className="bg-white/[0.06] border border-white/15 rounded-3xl p-6 sm:p-9 backdrop-blur-md">
              <div className="space-y-4 text-sm sm:text-base md:text-lg text-blue-100/95 leading-relaxed font-normal text-left sm:text-center mb-8">
                <p>
                  You don&apos;t need years of sales experience to start a career
                  in sales. You may already have skills, experience and
                  professional knowledge that make you a strong candidate for
                  sales opportunities.
                </p>
                <p>
                  Join{" "}
                  <strong className="text-white font-bold">
                    KB Matrix and Dahel Technologies
                  </strong>{" "}
                  for an engaging, practical two-hour live masterclass designed
                  to help people in technology and corporate environments
                  understand sales, develop practical selling skills and explore
                  opportunities to build careers in sales.
                </p>
                <p>
                  Whether you&apos;re a technology professional, business owner,
                  job seeker or someone considering a career change, this
                  session will help you understand how to turn your existing
                  abilities into valuable sales capabilities.
                </p>
              </div>

              <div className="flex flex-col items-center gap-5 pt-6 border-t border-white/15 text-center">
                <p className="text-sm sm:text-base font-extrabold uppercase tracking-[0.16em] text-cyan-300">
                  One class. Two hours. Live on Google Meet.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
                  <a
                    href={REGISTRATION_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center bg-gradient-to-r from-[#ff1675] to-[#d81159] hover:from-[#e0005e] hover:to-[#b80c4b] text-white font-extrabold text-base sm:text-lg px-8 sm:px-10 py-4 rounded-full shadow-[0_14px_34px_-6px_rgba(216,17,89,0.6)] hover:shadow-[0_18px_40px_-6px_rgba(216,17,89,0.75)] transition-all hover:-translate-y-0.5"
                  >
                    REGISTER NOW – RESERVE YOUR SEAT
                  </a>

                  <a
                    href="#masterclass-details"
                    className="w-full sm:w-auto inline-flex items-center justify-center bg-white/10 hover:bg-white/20 text-white border border-white/25 font-bold text-sm sm:text-base px-7 py-4 rounded-full transition-all"
                  >
                    View Programme Details
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHY SALES? SECTION */}
      <section className="py-16 sm:py-22 px-4 sm:px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Editorial Narrative */}
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-block px-3.5 py-1.5 rounded-full bg-electric-light text-electric-blue font-extrabold text-xs uppercase tracking-widest">
                Why Sales Matters
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-navy-900">
                WHY SALES?
              </h2>

              <div className="space-y-4 text-base sm:text-lg text-gray-700 leading-relaxed">
                <p>
                  Sales is more than convincing someone to buy a product. It
                  involves understanding people&apos;s needs, communicating
                  solutions, building relationships and creating value.
                </p>
                <p>
                  Businesses need people who can communicate effectively,
                  understand customers, identify opportunities and help turn
                  interest into revenue.
                </p>
                <p className="font-semibold text-navy-900">
                  You may already possess some of these abilities without
                  recognising them as sales skills.
                </p>
                <p>
                  Your experience in technology, customer support,
                  communications, administration, business operations, marketing
                  or other professional fields could provide a foundation for a
                  career in sales.
                </p>
              </div>

              {/* Key Reframe Callout */}
              <div className="mt-6 rounded-2xl bg-gradient-to-r from-[#eef5ff] to-[#f8faff] border-l-4 border-electric-blue p-6 sm:p-7 shadow-2xs">
                <p className="text-base sm:text-lg font-extrabold text-navy-900 leading-snug mb-2">
                  The question is not simply whether you have sales experience.
                  It&apos;s whether you understand how to apply your existing
                  skills to sales opportunities.
                </p>
                <p className="text-sm sm:text-base font-bold text-electric-blue">
                  This masterclass is designed to help you make that connection.
                </p>
              </div>
            </div>

            {/* Right Realistic Photo + Clean Numbered Pillars */}
            <div className="lg:col-span-5 space-y-4">
              <div className="relative w-full h-56 sm:h-64 rounded-3xl overflow-hidden border border-gray-200/80 shadow-md">
                <Image
                  src="https://images.unsplash.com/photo-1556761175-b413da4baf72?w=900&q=80&auto=format&fit=crop"
                  alt="Professionals collaborating on sales communication and customer value"
                  fill
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/75 via-navy-900/15 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 text-white">
                  <p className="text-xs font-extrabold uppercase tracking-widest text-cyan-300">
                    Real-World Capability
                  </p>
                  <p className="text-sm sm:text-base font-bold leading-snug">
                    Turn your existing professional expertise into high-impact
                    sales conversations.
                  </p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3.5">
                {WHY_SALES_PILLARS.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="p-5 rounded-2xl bg-slate-50 border border-gray-200/80 hover:border-blue-200 hover:bg-white hover:shadow-md transition-all"
                  >
                    <span className="inline-block text-xs font-black tracking-widest text-electric-blue mb-1.5">
                      {pillar.number}
                    </span>
                    <h3 className="font-extrabold text-base text-navy-900 mb-1">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHAT YOU WILL LEARN SECTION */}
      <section
        id="curriculum"
        className="py-16 sm:py-22 px-4 sm:px-6 bg-slate-50 border-y border-gray-200/80"
      >
        <div className="max-w-6xl mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-14">
            <span className="inline-block px-3.5 py-1.5 rounded-full bg-white border border-blue-200 text-electric-blue font-extrabold text-xs uppercase tracking-widest mb-4 shadow-2xs">
              Masterclass Curriculum
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-navy-900 mb-4">
              WHAT YOU WILL LEARN
            </h2>
            <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
              The two-hour session will introduce you to practical sales
              principles and help you understand how to position yourself for
              opportunities in the sales profession.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {CURRICULUM_MODULES.map((mod) => (
              <SpotlightCard
                key={mod.number}
                className="group bg-white rounded-3xl border border-gray-200/90 shadow-sm hover:shadow-xl hover:border-blue-200 transition-all duration-300"
              >
                {/* Realistic Module Cover Photo */}
                <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-navy-900">
                  <Image
                    src={mod.img}
                    alt={mod.imgAlt}
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/85 via-navy-900/25 to-transparent" />
                  <div className="absolute bottom-4 left-6 right-6">
                    <span className="inline-block text-[11px] font-extrabold uppercase tracking-[0.16em] px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-cyan-200 mb-2">
                      Module {mod.number}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black text-white leading-tight drop-shadow-xs">
                      {Number(mod.number)}. {mod.title}
                    </h3>
                  </div>
                </div>

                {/* Module Points */}
                <div className="p-6 sm:p-8 flex-1">
                  <ul className="space-y-3">
                    {mod.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-sm sm:text-base text-gray-700 leading-relaxed"
                      >
                        <span
                          aria-hidden="true"
                          className="w-2 h-2 rounded-full bg-electric-blue shrink-0 mt-2.5"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHO SHOULD ATTEND? SECTION */}
      <section className="py-16 sm:py-22 px-4 sm:px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-14">
            <span className="inline-block px-3.5 py-1.5 rounded-full bg-magenta-light text-magenta-600 font-extrabold text-xs uppercase tracking-widest mb-4">
              Built For Ambitious Professionals
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-navy-900 mb-3">
              WHO SHOULD ATTEND?
            </h2>
            <p className="text-base sm:text-lg text-gray-700 font-medium">
              This masterclass is particularly suitable for:
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-6 gap-6">
            {AUDIENCE_GROUPS.map((group, index) => {
              const desktopSpan =
                index < 3 ? "lg:col-span-2" : "lg:col-span-3";
              return (
                <div
                  key={group.title}
                  className={`${desktopSpan} group rounded-3xl overflow-hidden bg-[#f8fbff] border border-blue-100 hover:border-electric-blue/40 hover:bg-white hover:shadow-lg transition-all duration-300 flex flex-col`}
                >
                  <div className="relative h-44 sm:h-48 w-full overflow-hidden bg-navy-900">
                    <Image
                      src={group.img}
                      alt={group.imgAlt}
                      fill
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-900/55 via-transparent to-transparent" />
                  </div>
                  <div className="p-6 sm:p-7 flex flex-col flex-1">
                    <h3 className="text-lg sm:text-xl font-black text-navy-900 mb-2.5">
                      {group.title}
                    </h3>
                    <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                      {group.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. YOU DO NOT NEED PREVIOUS SALES EXPERIENCE SECTION */}
      <section className="py-16 sm:py-22 px-4 sm:px-6 bg-gradient-to-b from-[#f4f8ff] to-white border-t border-blue-100/80">
        <div className="max-w-6xl mx-auto">
          <div className="rounded-3xl bg-white border border-blue-200/70 shadow-sm p-6 sm:p-10 md:p-12">
            <div className="max-w-3xl mx-auto text-center mb-10">
              <span className="inline-block px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-extrabold text-xs uppercase tracking-widest mb-4">
                Zero Prior Sales Experience Needed
              </span>
              <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-navy-900 mb-4">
                YOU DO NOT NEED PREVIOUS SALES EXPERIENCE.
              </h2>
              <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-3">
                This masterclass is designed for people who are interested in
                sales but may not have worked in a dedicated sales position
                before.
              </p>
              <p className="text-sm sm:text-base font-bold text-electric-blue">
                You could already possess valuable transferable skills such as:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 mb-10">
              {TRANSFERABLE_SKILLS.map((skill, idx) => (
                <div
                  key={skill}
                  className="flex items-center gap-3.5 p-4 sm:p-5 rounded-2xl bg-[#f8fbff] border border-blue-100/90 hover:border-electric-blue/50 hover:bg-blue-50/40 transition-colors"
                >
                  <span className="text-xs font-black tracking-widest text-electric-blue bg-white border border-blue-100 rounded-lg px-2.5 py-1.5 shrink-0 shadow-2xs">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="font-extrabold text-sm sm:text-base text-navy-900">
                    {skill}
                  </span>
                </div>
              ))}
            </div>

            <p className="text-center text-base sm:text-lg font-bold text-navy-900 max-w-2xl mx-auto pt-6 border-t border-gray-100">
              The goal is to help you understand how these abilities can be
              applied in sales environments.
            </p>
          </div>
        </div>
      </section>

      {/* 6. AN OPPORTUNITY BEYOND THE CLASSROOM BANNER */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#041026] via-[#0b234d] to-[#041026] text-white px-6 sm:px-10 md:px-14 py-10 sm:py-14 shadow-2xl border border-blue-800/60">
            <div
              className="pointer-events-none absolute -top-24 right-1/4 w-80 h-80 rounded-full bg-amber-400/15 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 left-1/4 w-80 h-80 rounded-full bg-magenta-500/15 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative z-10 grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-7 space-y-4 text-center lg:text-left">
                <span className="inline-block px-4 py-1.5 rounded-full bg-amber-400/15 border border-amber-400/35 text-amber-300 font-extrabold text-xs uppercase tracking-widest">
                  AN OPPORTUNITY BEYOND THE CLASSROOM
                </span>

                <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight">
                  Top performers get an{" "}
                  <span className="text-amber-400">internship offer.</span>
                </h2>

                <div className="space-y-3 text-base sm:text-lg text-blue-100/95 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                  <p>
                    This masterclass is designed to provide more than
                    theoretical knowledge.
                  </p>
                  <p>
                    Top-performing participants will get an opportunity for an
                    internship offer, providing an additional pathway to gain
                    practical exposure to sales.
                  </p>
                  <p className="font-bold text-white">
                    Come prepared to participate, learn and demonstrate your
                    abilities.
                  </p>
                </div>

                <div className="pt-2">
                  <a
                    href={REGISTRATION_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center bg-gradient-to-r from-[#ff1675] to-[#d81159] hover:from-[#e0005e] hover:to-[#b80c4b] text-white font-extrabold text-base px-9 py-4 rounded-full shadow-[0_12px_30px_-6px_rgba(216,17,89,0.55)] transition-all hover:scale-105"
                  >
                    RESERVE MY SEAT
                  </a>
                </div>
              </div>

              {/* Realistic Workplace Handshake / Internship Pathway Photo */}
              <div className="lg:col-span-5">
                <div className="relative w-full h-64 sm:h-72 rounded-2xl overflow-hidden border border-white/20 shadow-2xl">
                  <Image
                    src="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=900&q=80&auto=format&fit=crop"
                    alt="Professional handshake welcoming a top performer into a sales internship"
                    fill
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#041026]/85 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-5 right-5">
                    <p className="text-xs font-extrabold uppercase tracking-widest text-amber-300">
                      Career Pathway
                    </p>
                    <p className="text-sm sm:text-base font-bold text-white">
                      Practical sales exposure for standout participants.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. MASTERCLASS DETAILS & REGISTRATION CARD */}
      <section
        id="masterclass-details"
        className="py-16 sm:py-22 px-4 sm:px-6 bg-slate-50 border-y border-gray-200/80 scroll-mt-24"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-block px-3.5 py-1.5 rounded-full bg-white border border-blue-200 text-electric-blue font-extrabold text-xs uppercase tracking-widest mb-4 shadow-2xs">
              Key Information
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-navy-900">
              MASTERCLASS DETAILS
            </h2>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-stretch">
            {/* Left: Structured Details Table (clean typography, no icons) */}
            <div className="lg:col-span-7 bg-white rounded-3xl border border-gray-200/90 shadow-sm overflow-hidden flex flex-col">
              <div className="grid grid-cols-12 bg-navy-900 text-white px-5 sm:px-7 py-4 text-xs sm:text-sm font-extrabold uppercase tracking-wider">
                <div className="col-span-5">Information</div>
                <div className="col-span-7">Details</div>
              </div>

              <div className="divide-y divide-gray-100 flex-1">
                {MASTERCLASS_DETAILS.map((row) => (
                  <div
                    key={row.label}
                    className={`grid grid-cols-12 items-center px-5 sm:px-7 py-4 text-sm sm:text-base transition-colors ${
                      row.highlight
                        ? "bg-blue-50/70"
                        : "hover:bg-slate-50/80"
                    }`}
                  >
                    <div className="col-span-5 font-bold text-gray-600 pr-2">
                      {row.label}
                    </div>
                    <div
                      className={`col-span-7 font-extrabold ${
                        row.highlight
                          ? "text-magenta-600 text-base sm:text-lg"
                          : "text-navy-900"
                      }`}
                    >
                      {row.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: ONE CLASS. TWO HOURS. LIVE. Registration Card */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="h-full rounded-3xl bg-gradient-to-b from-navy-900 via-[#0d2247] to-navy-900 text-white p-7 sm:p-9 shadow-xl border border-blue-900/70 flex flex-col justify-between relative overflow-hidden">
                <div
                  className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full bg-electric-blue/30 blur-3xl"
                  aria-hidden="true"
                />

                <div className="relative z-10">
                  <span className="inline-block px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-cyan-300 font-extrabold text-xs uppercase tracking-widest mb-5">
                    Live on Google Meet
                  </span>

                  <h3 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight mb-4">
                    ONE CLASS. TWO HOURS. LIVE.
                  </h3>

                  <div className="rounded-2xl bg-white/10 border border-white/15 p-5 mb-6">
                    <div className="text-xs font-bold uppercase tracking-widest text-blue-200 mb-1">
                      Registration Fee
                    </div>
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <span className="text-4xl sm:text-5xl font-black text-white tracking-tight">
                        ₦10,000
                      </span>
                      <span className="text-base sm:text-lg font-extrabold text-cyan-300">
                        (~$7.50 USD)
                      </span>
                    </div>
                    <div className="text-xs sm:text-sm text-blue-100/90 font-medium mt-2">
                      Approx. $7.50 USD for participants outside Nigeria
                    </div>
                    <div className="text-xs sm:text-sm text-amber-300 font-semibold mt-1.5">
                      Limited slots available • Saturday, 5 December 2026
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-blue-100/95 leading-relaxed mb-7">
                    Your opportunity to explore sales, develop practical
                    knowledge and position yourself for new professional
                    opportunities.
                  </p>
                </div>

                <div className="relative z-10">
                  <a
                    href={REGISTRATION_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center bg-gradient-to-r from-[#ff1675] to-[#d81159] hover:from-[#e0005e] hover:to-[#b80c4b] text-white font-extrabold text-base sm:text-lg px-7 py-4 rounded-full shadow-[0_12px_30px_-6px_rgba(216,17,89,0.6)] transition-all hover:-translate-y-0.5"
                  >
                    RESERVE MY SEAT
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FREQUENTLY ASKED QUESTIONS */}
      <section id="faq" className="py-16 sm:py-22 px-4 sm:px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block px-3.5 py-1.5 rounded-full bg-electric-light text-electric-blue font-extrabold text-xs uppercase tracking-widest mb-4">
              Got Questions?
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-navy-900">
              FREQUENTLY ASKED QUESTIONS
            </h2>
          </div>

          <SalesMasterclassFaq />
        </div>
      </section>

      {/* 9. FINAL CTA & ENQUIRIES SECTION */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 bg-slate-50 border-t border-gray-200/80">
        <div className="max-w-5xl mx-auto">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#041026] via-navy-900 to-[#0d2247] text-white px-6 sm:px-10 md:px-14 py-12 sm:py-16 text-center shadow-2xl border border-blue-900/60">
            <div
              className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[520px] h-[280px] rounded-full bg-electric-blue/25 blur-[110px]"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 right-1/4 w-72 h-72 rounded-full bg-magenta-500/20 blur-[100px]"
              aria-hidden="true"
            />

            <div className="relative z-10 max-w-3xl mx-auto">
              <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-amber-300 font-extrabold text-xs sm:text-sm uppercase tracking-widest mb-5">
                Take The First Step
              </span>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight mb-6">
                BEFORE 2027, MAKE THE MOVE.
              </h2>

              <div className="space-y-3 text-base sm:text-lg text-blue-100/95 leading-relaxed mb-8">
                <p>
                  You don&apos;t have to wait until you have a sales job to
                  start developing sales skills.
                </p>
                <p>
                  You don&apos;t have to abandon your existing professional
                  experience to explore a new career direction.
                </p>
                <p className="font-bold text-white">
                  You may already be more qualified for sales than you think.
                </p>
                <p className="text-cyan-300 font-extrabold">
                  Take the first step.
                </p>
              </div>

              <div className="flex flex-col items-center gap-4 mb-10">
                <a
                  href={REGISTRATION_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center bg-gradient-to-r from-[#ff1675] to-[#d81159] hover:from-[#e0005e] hover:to-[#b80c4b] text-white font-extrabold text-base sm:text-lg px-9 sm:px-11 py-4.5 rounded-full shadow-[0_14px_34px_-6px_rgba(216,17,89,0.65)] transition-all hover:scale-105"
                >
                  REGISTER NOW. RESERVE YOUR SEAT.
                </a>

                <p className="text-sm sm:text-base font-extrabold text-white tracking-wide">
                  ₦10,000 (~$7.50 USD){" "}
                  <span className="text-white/40 mx-1.5">|</span> Two Hours{" "}
                  <span className="text-white/40 mx-1.5">|</span> Live on Google
                  Meet
                </p>
              </div>

              {/* Enquiries & Registration Assistance */}
              <div className="pt-8 border-t border-white/15">
                <p className="text-xs sm:text-sm font-bold uppercase tracking-widest text-blue-200 mb-4">
                  For enquiries and registration assistance:
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-8">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-sm sm:text-base font-bold text-white transition-all"
                  >
                    WhatsApp: +234 704 758 1704
                  </a>

                  <a
                    href="tel:+2347047581704"
                    className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-sm sm:text-base font-bold text-white transition-all"
                  >
                    Call: +234 704 758 1704
                  </a>

                  <a
                    href="mailto:info@kbmatrix.co.uk"
                    className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-sm sm:text-base font-bold text-white transition-all break-all"
                  >
                    info@kbmatrix.co.uk
                  </a>
                </div>

                {/* Joint Initiative Sign-off */}
                <div className="inline-flex flex-col items-center gap-1 px-6 py-3.5 rounded-2xl bg-white/5 border border-white/10">
                  <p className="text-xs sm:text-sm font-black uppercase tracking-[0.16em] text-white">
                    Presented by KB MATRIX × DAHEL TECHNOLOGIES
                  </p>
                  <p className="text-xs sm:text-sm text-blue-200 font-medium">
                    A joint initiative.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
