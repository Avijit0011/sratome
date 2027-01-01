import React, {useEffect, useState} from 'react';
import {Link} from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Clapperboard,
  Code2,
  Download,
  Share2,
  Smartphone,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import {SERVICES} from '../data/services';
import {PROJECTS, PROJECT_CATEGORIES, ProjectCategory} from '../data/projects';
import {FAQ_ITEMS, TESTIMONIAL_PLACEHOLDERS} from '../data/siteConfig';
import {downloadAgencyBrochure} from '../utils/brochure';
import {useDocumentMeta} from '../hooks/useDocumentMeta';
import {ActionButton, LinkButton} from '../components/Button';
import {AgencyGeometryArtwork} from '../components/MediaFrame';
import {SratoLogo} from '../components/SratoLogo';
import {ServiceVisual} from '../components/ServiceVisual';
import {ProjectCard} from '../components/ProjectCard';
import {FaqAccordion} from '../components/FaqAccordion';
import {Reveal} from '../components/Reveal';

const SERVICE_ICONS = [Code2, Smartphone, Sparkles, TrendingUp, Share2, Clapperboard];

const MARQUEE_ITEMS = [
  'Websites',
  'Mobile Applications',
  'AI Creative & Advertising',
  'Performance Marketing',
  'Social Media Management',
  'Video Editing & Design',
];

const STATIC_PILLARS = [
  {
    label: '06 Disciplines',
    detail: 'Web, apps, AI creative, ads, social, and video under one roof.',
    accent: false,
  },
  {
    label: 'Full Lifecycle',
    detail: 'Strategy, production, launch, maintenance, and growth.',
    accent: false,
  },
];

const ADVANTAGES = [
  {
    number: '01',
    title: 'Technology Meets Creativity',
    description:
      'Engineering and art direction sit under one roof, so digital products look refined and perform cleanly from day one.',
  },
  {
    number: '02',
    title: 'Complete Digital Solutions',
    description:
      'From initial website architecture and apps to advertising, social channels, and video production—everything works in alignment.',
  },
  {
    number: '03',
    title: 'Business-Focused Strategy',
    description:
      'Every design decision, campaign structure, and deliverable ties back to clear commercial objectives rather than surface trends.',
  },
  {
    number: '04',
    title: 'Ongoing Management and Support',
    description:
      'Launch is the starting line. We stay available for maintenance, creative refreshes, publishing cadence, and technical care.',
  },
  {
    number: '05',
    title: 'Transparent Collaboration',
    description:
      'Straightforward timelines, clear scope definitions, honest reporting, and direct communication across international time zones.',
  },
];

const PROCESS_STAGES = [
  {number: '01', title: 'Discover', description: 'Understand the business, goals and challenges.'},
  {number: '02', title: 'Strategize', description: 'Build the right digital and creative strategy.'},
  {number: '03', title: 'Create', description: 'Design and develop the solution.'},
  {number: '04', title: 'Launch', description: 'Deploy, publish and execute.'},
  {number: '05', title: 'Grow', description: 'Manage, optimize and improve continuously.'},
];

export function HomePage() {
  useDocumentMeta({
    title: 'SRATO me — Websites, Apps, AI and Growth',
    description:
      'Hello world, we are SRATO me — a global digital growth agency crafting websites, mobile apps, AI creative, performance marketing, social media, and video production.',
  });

  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const [stats, setStats] = useState({clientsCount: 12, revenueLakhs: '2.5'});

  useEffect(() => {
    let active = true;
    fetch('/api/stats')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: {clientsCount?: number; revenueLakhs?: string} | null) => {
        if (!active || !data) return;
        if (typeof data.clientsCount === 'number' && typeof data.revenueLakhs === 'string') {
          setStats({clientsCount: data.clientsCount, revenueLakhs: data.revenueLakhs});
        }
      })
      .catch(() => {
        // Keep initial verified defaults if stats endpoint is temporarily unreachable
      });
    return () => {
      active = false;
    };
  }, []);

  const upfrontPillars = [
    {
      label: `${stats.clientsCount} Clients`,
      detail: 'Brands and businesses we have already worked with.',
      accent: true,
    },
    {
      label: `₹${stats.revenueLakhs} Lakhs`,
      detail: 'Total revenue generated till now.',
      accent: true,
    },
    ...STATIC_PILLARS,
  ];

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS.slice(0, 4)
      : PROJECTS.filter((p) => p.category === activeCategory);

  const activeService = SERVICES[spotlightIndex];

  return (
    <div className="bg-[#FEF4E4]">
      {/* HERO — Inspired by markitup.in's bold conversational greeting + crisp dual CTA + interactive capability showcase */}
      <section className="relative overflow-hidden bg-[#FEF4E4] border-b border-[#EADBC3]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 right-[12%] w-[480px] h-[480px] rounded-full bg-[#F4B938]/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-[4%] w-[360px] h-[360px] rounded-full bg-[#F95A2C]/14 blur-3xl"
        />

        <div className="max-w-[1280px] mx-auto px-6 md:px-10 pt-12 pb-16 md:pt-16 md:pb-24 lg:py-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Dominant Copy + Animated Hand-Coded SRATO me Logo */}
            <div className="lg:col-span-7 space-y-6">
              <p className="font-display text-[15px] md:text-[17px] font-medium text-[#555C6E]">
                Hello world, we are
              </p>

              <h1 className="sr-only">SRATO me — Websites, Apps, AI and Growth</h1>
              <div className="w-full max-w-[490px]">
                <SratoLogo
                  variant="full"
                  tone="light"
                  showTagline
                  drawOnMount
                  waveFlag
                  className="w-full h-auto"
                />
              </div>

              <p className="font-display text-[24px] sm:text-[28px] md:text-[34px] font-bold leading-[1.14] tracking-[-0.028em] text-[#0E1324] max-w-[26ch]">
                A creative digital agency built to move ambitious brands forward.
              </p>

              <p className="text-[16px] leading-[1.7] text-[#555C6E] max-w-[52ch]">
                From conversion-focused websites and mobile apps to AI-assisted advertising, paid
                growth, social media management, and sharp video editing—we turn ideas into lasting
                momentum.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <LinkButton to="/contact" variant="primary" size="lg">
                  Contact Us
                  <ArrowRight className="w-4 h-4" />
                </LinkButton>
                <ActionButton
                  type="button"
                  onClick={downloadAgencyBrochure}
                  variant="dark"
                  size="lg"
                >
                  <Download className="w-4 h-4" />
                  Download Brochure
                </ActionButton>
              </div>
            </div>

            {/* Right Interactive Capability Spotlight Card (zero copy-pasted logos, pure coded interactive switcher) */}
            <div className="lg:col-span-5">
              <div className="bg-[#0E1324] text-white rounded-[10px] border border-[#0E1324] shadow-[0_24px_60px_rgba(14,19,36,0.16)] overflow-hidden">
                <div className="p-6 sm:p-7 border-b border-white/10 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <SratoLogo variant="symbol" tone="dark" waveFlag className="w-8 h-9 shrink-0" />
                    <div>
                      <p className="font-display text-[12px] font-semibold uppercase tracking-[0.14em] text-[#F4B938]">
                        Capability Preview
                      </p>
                      <p className="text-[13px] text-white/70">Select a service to explore</p>
                    </div>
                  </div>
                  <span className="font-display text-[13px] font-bold text-[#F4B938] tabular-nums">
                    {activeService.number}/06
                  </span>
                </div>

                {/* Preview Visual */}
                <div className="border-b border-white/10">
                  <ServiceVisual service={activeService} aspectClass="aspect-[16/9]" />
                </div>

                {/* Active Service Detail */}
                <div className="p-6 sm:p-7 space-y-4">
                  <h2 className="font-display text-[22px] font-semibold text-white">
                    {activeService.title}
                  </h2>
                  <p className="text-[14px] leading-relaxed text-white/75">
                    {activeService.summary}
                  </p>

                  {/* Interactive 6-service selector buttons */}
                  <div className="pt-2 grid grid-cols-3 sm:grid-cols-6 gap-1.5">
                    {SERVICES.map((svc, idx) => {
                      const Icon = SERVICE_ICONS[idx];
                      const active = idx === spotlightIndex;
                      return (
                        <button
                          key={svc.id}
                          type="button"
                          onClick={() => setSpotlightIndex(idx)}
                          aria-label={`Preview ${svc.title}`}
                          aria-pressed={active}
                          className={`flex flex-col items-center justify-center gap-1 py-2.5 px-1 rounded-[4px] border text-[11px] font-medium transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#D9232E] border-[#D9232E] text-white'
                              : 'bg-white/5 border-white/10 text-white/65 hover:bg-white/10 hover:text-white'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                          <span className="tabular-nums">{svc.number}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="pt-2 flex items-center justify-between border-t border-white/10">
                    <span className="text-[12.5px] text-white/60">
                      {activeService.deliverables.length} core deliverables
                    </span>
                    <Link
                      to={`/services/${activeService.slug}`}
                      className="inline-flex items-center gap-1 text-[13.5px] font-semibold text-[#F4B938] hover:text-white transition-colors"
                    >
                      Explore
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* KINETIC TICKER */}
      <div className="bg-[#0E1324] text-[#FEF4E4] py-4 overflow-hidden border-b border-[#0E1324]">
        <div className="marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map(
            (item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="inline-flex items-center gap-7 px-7 font-display text-[13.5px] font-medium tracking-[0.08em] uppercase whitespace-nowrap"
              >
                <span>{item}</span>
                <span
                  aria-hidden="true"
                  className={`w-2 h-2 rounded-full ${
                    idx % 3 === 0
                      ? 'bg-[#F95A2C]'
                      : idx % 3 === 1
                        ? 'bg-[#D9232E]'
                        : 'bg-[#F4B938]'
                  }`}
                />
              </span>
            ),
          )}
        </div>
      </div>

      {/* UPFRONT TRACK RECORD & AGENCY FOCUS STRIP */}
      <section className="bg-white border-b border-[#EADBC3]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-12 md:py-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {upfrontPillars.map((item, idx) => (
              <div
                key={item.label}
                className={`space-y-1.5 ${
                  idx > 0 ? 'lg:border-l lg:border-[#EADBC3] lg:pl-7' : ''
                }`}
              >
                <p
                  className={`font-display text-[26px] md:text-[30px] font-bold tracking-[-0.025em] tabular-nums ${
                    item.accent ? 'text-[#D9232E]' : 'text-[#0E1324]'
                  }`}
                >
                  {item.label}
                </p>
                <p className="text-[14px] leading-relaxed text-[#555C6E]">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES — Bold Modern Agency Grid */}
      <section id="services" className="py-20 md:py-28 bg-[#FEF4E4] border-b border-[#EADBC3]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
              <div className="max-w-2xl">
                <p className="font-display text-[12px] font-semibold tracking-[0.16em] uppercase text-[#D9232E] mb-3">
                  What We Do
                </p>
                <h2 className="font-display text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#0E1324] mb-3">
                  Everything you need to grow online.
                </h2>
                <p className="text-[16px] leading-[1.65] text-[#555C6E]">
                  One digital partner. Six connected capabilities built to move your business forward.
                </p>
              </div>
              <Link
                to="/services"
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#0E1324] hover:text-[#D9232E] transition-colors whitespace-nowrap shrink-0"
              >
                All service details
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service, idx) => {
              const Icon = SERVICE_ICONS[idx];
              const isDark = service.surface === 'dark';
              return (
                <Reveal key={service.id} delayMs={idx * 45}>
                  <article
                    className={`group h-full rounded-[8px] border flex flex-col overflow-hidden transition-all duration-300 ${
                      isDark
                        ? 'bg-[#0E1324] text-white border-[#0E1324] hover:shadow-[0_18px_40px_rgba(14,19,36,0.18)]'
                        : 'bg-white text-[#0E1324] border-[#EADBC3] hover:border-[#0E1324]/30 hover:shadow-[0_18px_40px_rgba(14,19,36,0.06)]'
                    }`}
                  >
                    <ServiceVisual
                      service={service}
                      aspectClass="aspect-[16/10]"
                      className={isDark ? 'border-b border-white/10' : 'border-b border-[#EADBC3]'}
                    />
                    <div className="p-7 flex flex-col flex-1">
                      <div className="flex items-center justify-between mb-4">
                        <span
                          className={`font-display text-[13px] font-bold tabular-nums ${
                            isDark ? 'text-[#F4B938]' : 'text-[#D9232E]'
                          }`}
                        >
                          {service.number}. {service.shortTitle}
                        </span>
                        <Icon
                          className={`w-4 h-4 ${isDark ? 'text-[#F4B938]' : 'text-[#0E1324]/60'}`}
                        />
                      </div>

                      <h3
                        className={`font-display text-[22px] font-semibold tracking-[-0.02em] mb-2.5 ${
                          isDark ? 'text-white' : 'text-[#0E1324]'
                        }`}
                      >
                        {service.title}
                      </h3>

                      <p
                        className={`text-[14.5px] leading-[1.65] mb-5 ${
                          isDark ? 'text-white/75' : 'text-[#555C6E]'
                        }`}
                      >
                        {service.summary}
                      </p>

                      <p
                        className={`text-[12.5px] leading-relaxed mb-6 ${
                          isDark ? 'text-white/60' : 'text-[#555C6E]'
                        }`}
                      >
                        {service.deliverables.slice(0, 4).join(' · ')}
                      </p>

                      <div className="mt-auto">
                        <Link
                          to={`/services/${service.slug}`}
                          className={`inline-flex items-center gap-1.5 text-[14px] font-semibold transition-colors ${
                            isDark
                              ? 'text-[#F4B938] group-hover:text-white'
                              : 'text-[#0E1324] group-hover:text-[#D9232E]'
                          }`}
                        >
                          Learn More
                          <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </Link>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SELECTED WORK — Editorial Concept Portfolio */}
      <section className="py-20 md:py-28 border-b border-[#EADBC3] bg-white">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-10">
              <div className="max-w-2xl">
                <p className="font-display text-[12px] font-semibold tracking-[0.16em] uppercase text-[#D9232E] mb-3">
                  Selected Work
                </p>
                <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#0E1324] mb-3">
                  Good ideas deserve exceptional execution.
                </h2>
                <p className="text-[14.5px] text-[#555C6E]">
                  These concept demonstrations illustrate our craft and capability. Verified
                  client outcomes are added only for commissioned engagements.
                </p>
              </div>
              <Link
                to="/work"
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#0E1324] hover:text-[#D9232E] transition-colors whitespace-nowrap shrink-0"
              >
                Explore all work
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          <div
            role="tablist"
            aria-label="Filter concept projects by category"
            className="flex items-center gap-2 overflow-x-auto pb-2 mb-12 border-b border-[#EADBC3]"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2.5 text-[13.5px] font-semibold whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer min-h-[40px] ${
                    active
                      ? 'border-[#D9232E] text-[#0E1324]'
                      : 'border-transparent text-[#555C6E] hover:text-[#0E1324]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-14">
            {filteredProjects.map((project, idx) => (
              <Reveal key={project.id} delayMs={idx * 60}>
                <ProjectCard project={project} aspectClass="aspect-[16/10]" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHY SRATO me — Bold Ink Navy Contrast Split */}
      <section className="py-20 md:py-28 bg-[#0E1324] text-white border-b border-[#1E2640]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <div className="lg:col-span-5 flex flex-col">
              <Reveal>
                <p className="font-display text-[12px] font-semibold tracking-[0.16em] uppercase text-[#F4B938] mb-3">
                  Why SRATO me
                </p>
                <h2 className="font-display text-[clamp(2rem,3.4vw,2.9rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white mb-5">
                  Built around your ambition.
                </h2>
                <p className="text-[15.5px] leading-[1.7] text-white/75 mb-10 max-w-[44ch]">
                  One winding path from first idea to planted flag—clear strategy, coordinated
                  creative, and dependable technical stewardship.
                </p>
              </Reveal>
              <div className="mt-auto aspect-[4/3.6] max-w-[400px] w-full">
                <AgencyGeometryArtwork />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="divide-y divide-white/12 border-y border-white/12">
                {ADVANTAGES.map((adv, index) => (
                  <Reveal key={adv.number} delayMs={index * 50}>
                    <div className="py-7 grid grid-cols-12 gap-4 items-start">
                      <span className="col-span-2 sm:col-span-1 font-display text-[14px] font-bold text-[#F4B938] tabular-nums pt-1">
                        {adv.number}.
                      </span>
                      <div className="col-span-10 sm:col-span-11 space-y-2">
                        <h3 className="font-display text-[20px] md:text-[22px] font-semibold tracking-[-0.02em] text-white">
                          {adv.title}
                        </h3>
                        <p className="text-[15px] leading-[1.65] text-white/75 max-w-[58ch]">
                          {adv.description}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS — Signature Golden Marigold Band */}
      <section className="py-20 md:py-28 border-b border-[#0E1324]/15 bg-[#F4B938] text-[#0E1324]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
              <div className="max-w-2xl">
                <p className="font-display text-[12px] font-semibold tracking-[0.16em] uppercase text-[#0E1324]/75 mb-3">
                  Our Process
                </p>
                <h2 className="font-display text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#0E1324]">
                  From first idea to lasting impact.
                </h2>
              </div>
              <SratoLogo variant="symbol" tone="gold" waveFlag className="w-12 h-14 shrink-0" />
            </div>
          </Reveal>

          <div className="relative">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-[21px] left-0 right-0 h-[1.5px] bg-[#0E1324]/25"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6">
              {PROCESS_STAGES.map((stage, index) => (
                <Reveal key={stage.number} delayMs={index * 65}>
                  <div className="relative flex flex-col">
                    <div className="relative z-10 inline-flex items-center justify-center w-11 h-11 bg-[#0E1324] text-[#FEF4E4] font-display text-[13px] font-bold tabular-nums rounded-[4px] mb-6">
                      {stage.number}
                    </div>
                    <h3 className="font-display text-[21px] font-bold tracking-[-0.02em] text-[#0E1324] mb-2">
                      {stage.title}
                    </h3>
                    <p className="text-[14.5px] leading-[1.6] text-[#0E1324]/80">
                      {stage.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS (Honest Clearly Marked Placeholders) */}
      <section className="py-20 md:py-28 border-b border-[#EADBC3] bg-white">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
              <div className="lg:col-span-7">
                <p className="font-display text-[12px] font-semibold tracking-[0.16em] uppercase text-[#D9232E] mb-3">
                  Client Voices
                </p>
                <h2 className="font-display text-[clamp(2rem,3.4vw,2.9rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#0E1324]">
                  Good work speaks through the people behind it.
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-[14.5px] leading-[1.65] text-[#555C6E]">
                  Verified client testimonials will be published here as engagements conclude. No
                  fictional quotes or unverified ratings are displayed.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIAL_PLACEHOLDERS.map((slot, index) => (
              <Reveal key={slot.id} delayMs={index * 60}>
                <div className="h-full border border-dashed border-[#D8C7AB] bg-[#FEF4E4]/60 rounded-[8px] p-7 md:p-8 flex flex-col">
                  <div className="flex items-center justify-between text-[12px] text-[#555C6E] mb-6">
                    <span>{slot.label}</span>
                    <span>Placeholder</span>
                  </div>
                  <blockquote className="text-[15px] leading-[1.7] text-[#0E1324]/85 mb-8 flex-1">
                    “{slot.prompt}”
                  </blockquote>
                  <div className="pt-5 border-t border-[#EADBC3] text-[13px]">
                    <p className="font-semibold text-[#0E1324]">{slot.attributionPlaceholder}</p>
                    <p className="text-[#555C6E] mt-0.5">{slot.engagementType}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-28 border-b border-[#EADBC3] bg-[#FEF4E4]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-4">
              <Reveal>
                <p className="font-display text-[12px] font-semibold tracking-[0.16em] uppercase text-[#D9232E] mb-3">
                  Frequently Asked
                </p>
                <h2 className="font-display text-[clamp(1.85rem,3vw,2.5rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[#0E1324] mb-4">
                  Clear answers before we begin.
                </h2>
                <p className="text-[15px] leading-[1.65] text-[#555C6E] mb-7">
                  Have a specific question about scope, timelines, or international collaboration?
                </p>
                <LinkButton to="/contact" variant="dark" size="sm">
                  Ask a Question
                </LinkButton>
              </Reveal>
            </div>
            <div className="lg:col-span-8">
              <Reveal delayMs={60}>
                <FaqAccordion items={FAQ_ITEMS} />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#D9232E] text-white relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-[#F4B938]/20 blur-3xl"
        />
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-20 md:py-28 relative z-10">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-8 space-y-5">
                <SratoLogo
                  variant="full"
                  tone="dark"
                  waveFlag
                  className="w-[240px] h-auto"
                />
                <h2 className="font-display text-[clamp(2.3rem,4.5vw,3.8rem)] font-bold leading-[1.04] tracking-[-0.035em] text-white">
                  Let&apos;s build what&apos;s next.
                </h2>
                <p className="text-[17px] leading-[1.65] text-white/90 max-w-[50ch]">
                  Ready to launch a website, app, creative campaign, or full growth partnership?
                </p>
              </div>
              <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3.5">
                <LinkButton to="/contact" variant="dark" size="lg">
                  Start a Project
                  <ArrowRight className="w-4 h-4" />
                </LinkButton>
                <ActionButton
                  type="button"
                  onClick={downloadAgencyBrochure}
                  variant="gold"
                  size="lg"
                >
                  <Download className="w-4 h-4" />
                  Brochure
                </ActionButton>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
