import React from 'react';
import {ArrowRight} from 'lucide-react';
import {useDocumentMeta} from '../hooks/useDocumentMeta';
import {TEAM_PLACEHOLDERS} from '../data/siteConfig';
import {AgencyGeometryArtwork, MediaFrame} from '../components/MediaFrame';
import {SratoLogo} from '../components/SratoLogo';
import {LinkButton} from '../components/Button';
import {Reveal} from '../components/Reveal';

const VALUES = [
  {
    number: '01',
    title: 'Clarity Over Complexity',
    description:
      'Good digital work feels effortless to use and straightforward to understand—both for your customers and for your internal team.',
  },
  {
    number: '02',
    title: 'Craft With Purpose',
    description:
      'Visual quality matters only when it serves comprehension, credibility, and commercial progress.',
  },
  {
    number: '03',
    title: 'Honest Partnership',
    description:
      'We communicate plainly about scope, trade-offs, timelines, and performance—never hiding behind inflated promises or vague metrics.',
  },
  {
    number: '04',
    title: 'Continuous Stewardship',
    description:
      'Strong digital presence is maintained, tested, and improved steadily rather than treated as a one-time delivery.',
  },
];

const APPROACH_STEPS = [
  {
    title: 'Listen before prescribing',
    detail: 'We begin by understanding your business model, customers, internal constraints, and practical objectives.',
  },
  {
    title: 'Unite disciplines early',
    detail: 'Engineering, creative direction, and performance marketing collaborate from the first planning session.',
  },
  {
    title: 'Ship cleanly and iterate',
    detail: 'Modular systems allow rapid launch readiness followed by structured refinement and ongoing management.',
  },
];

export function AboutPage() {
  useDocumentMeta({
    title: 'About Us',
    description:
      'Learn about SRATO me—our story, mission, vision, values, brand identity, and approach to websites, apps, AI creative, and growth.',
  });

  return (
    <div className="bg-[#FEF4E4]">
      {/* Header featuring the Main Title */}
      <section className="border-b border-[#EADBC3] py-16 md:py-24 bg-[#FEF4E4]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8 space-y-5">
              <div className="flex items-center">
                <SratoLogo variant="full" tone="light" drawOnMount waveFlag className="w-[210px] h-auto" />
              </div>
              <h1 className="font-display text-[clamp(2.4rem,4.6vw,3.9rem)] font-bold leading-[1.05] tracking-[-0.035em] text-[#0E1324]">
                Technology, creativity and growth built as one discipline.
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-[15.5px] leading-[1.7] text-[#555C6E]">
                We help startups, growing businesses, e-commerce brands, and established
                organizations establish, manage, and grow their digital presence worldwide.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Official Brand Identity Showcase */}
      <section className="py-20 md:py-24 border-b border-[#EADBC3] bg-white">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <Reveal>
            <div className="max-w-2xl mb-12">
              <p className="font-display text-[12px] font-semibold tracking-[0.16em] uppercase text-[#D9232E] mb-3">
                Official Brand Identity
              </p>
              <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.1] tracking-[-0.025em] text-[#0E1324] mb-3">
                One bold voice. One unmistakable mark.
              </h2>
              <p className="text-[15px] leading-[1.65] text-[#555C6E]">
                The SRATO me horizontal title leads every headline and touchpoint, paired with our
                winding S-path and crimson flag emblem symbolizing direction and forward progress.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 bg-[#FEF4E4] border border-[#EADBC3] rounded-[8px] p-8 md:p-12 flex flex-col justify-between">
              <span className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#555C6E]">
                01 · Primary Coded Logo (Light Canvas)
              </span>
              <div className="my-10 flex items-center justify-center">
                <SratoLogo
                  variant="full"
                  tone="light"
                  showTagline
                  waveFlag
                  className="w-full max-w-[400px] h-auto"
                />
              </div>
              <div className="flex flex-wrap gap-3 text-[12.5px] text-[#555C6E]">
                <span>Warm Cream #FEF4E4</span>
                <span aria-hidden="true">·</span>
                <span>Ink Navy #0E1324</span>
                <span aria-hidden="true">·</span>
                <span>Crimson #D9232E</span>
                <span aria-hidden="true">·</span>
                <span>Orange #F95A2C</span>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#F4B938] border border-[#0E1324]/15 rounded-[8px] p-8 flex flex-col justify-between">
              <span className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#0E1324]/80">
                02 · Animated Flag Symbol (Marigold)
              </span>
              <div className="my-6 flex items-center justify-center flex-1">
                <SratoLogo
                  variant="symbol"
                  tone="gold"
                  waveFlag
                  className="w-full max-w-[180px] h-auto"
                />
              </div>
              <span className="text-[12.5px] font-medium text-[#0E1324]/80">
                Marigold Gold #F4B938 · Header &amp; Favicon
              </span>
            </div>

            <div className="lg:col-span-12 bg-[#0E1324] border border-[#0E1324] rounded-[8px] p-8 md:p-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
              <div>
                <span className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#F4B938] block mb-1">
                  03 · Dark Surface Variant
                </span>
                <p className="text-[14px] text-white/70">
                  Pure scalable SVG logo — crisp on every screen size with zero raster blur.
                </p>
              </div>
              <SratoLogo variant="full" tone="dark" showTagline waveFlag className="w-[260px] h-auto shrink-0" />
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 md:py-28 border-b border-[#EADBC3] bg-[#FEF4E4]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <div className="lg:col-span-6">
              <MediaFrame
                src="/src/assets/images/portfolio_showcase_arch_1798630566506.jpg"
                alt="Minimalist architectural studio interior representing the calm, intentional aesthetic of SRATO me"
                aspectClass="aspect-[4/3] lg:h-full"
                className="border border-[#EADBC3] rounded-[8px] lg:h-full"
              />
            </div>
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <Reveal>
                <p className="font-display text-[12px] font-semibold tracking-[0.16em] uppercase text-[#D9232E]">
                  Our Story
                </p>
                <h2 className="font-display text-[clamp(1.85rem,3vw,2.6rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[#0E1324] mt-3 mb-5">
                  Created to replace disconnected digital execution.
                </h2>
                <div className="space-y-4 text-[15.5px] leading-[1.75] text-[#555C6E]">
                  <p>
                    Ambitious businesses frequently juggle separate vendors: one team builds the
                    website, another produces creative assets, and a third manages advertising or
                    social channels. Momentum slows when strategy, design, and engineering live in
                    separate rooms.
                  </p>
                  <p>
                    SRATO me was shaped around a more cohesive model—bringing digital development,
                    mobile applications, AI-assisted creative workflows, performance marketing,
                    social management, and creative production into one unified agency partner.
                  </p>
                  <p className="text-[13.5px] text-[#555C6E]/90 pt-2 border-t border-[#EADBC3]">
                    Company history note: Founding timeline, regional registration details, and
                    verified milestones are kept editable until supplied by your team.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 md:py-24 border-b border-[#EADBC3] bg-white">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            <Reveal>
              <div className="bg-[#FEF4E4] border border-[#EADBC3] rounded-[8px] p-9 md:p-11 h-full">
                <p className="font-display text-[12px] font-semibold tracking-[0.16em] uppercase text-[#D9232E] mb-4">
                  Our Mission
                </p>
                <h2 className="font-display text-[26px] md:text-[30px] font-semibold leading-[1.18] tracking-[-0.025em] text-[#0E1324] mb-4">
                  Build digital foundations that genuinely serve business ambition.
                </h2>
                <p className="text-[15.5px] leading-[1.7] text-[#555C6E]">
                  To help founders and organizations turn ideas into durable digital products,
                  disciplined brand communication, and steady online growth through thoughtful
                  engineering and creative precision.
                </p>
              </div>
            </Reveal>
            <Reveal delayMs={70}>
              <div className="bg-[#0E1324] text-white border border-[#0E1324] rounded-[8px] p-9 md:p-11 h-full">
                <p className="font-display text-[12px] font-semibold tracking-[0.16em] uppercase text-[#F4B938] mb-4">
                  Our Vision
                </p>
                <h2 className="font-display text-[26px] md:text-[30px] font-semibold leading-[1.18] tracking-[-0.025em] text-white mb-4">
                  Make thoughtful digital craft accessible across global markets.
                </h2>
                <p className="text-[15.5px] leading-[1.7] text-white/75">
                  To be a trusted long-term partner for modern businesses seeking clarity,
                  intelligent creative workflows, and reliable stewardship in a rapidly shifting
                  digital landscape.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20 md:py-28 border-b border-[#EADBC3] bg-[#FEF4E4]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-8">
              <Reveal>
                <p className="font-display text-[12px] font-semibold tracking-[0.16em] uppercase text-[#D9232E] mb-3">
                  Our Approach
                </p>
                <h2 className="font-display text-[clamp(1.85rem,3.2vw,2.7rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[#0E1324]">
                  Practical collaboration from strategy through stewardship.
                </h2>
              </Reveal>
              <div className="divide-y divide-[#EADBC3] border-y border-[#EADBC3]">
                {APPROACH_STEPS.map((item, idx) => (
                  <Reveal key={item.title} delayMs={idx * 60}>
                    <div className="py-6">
                      <h3 className="font-display text-[19px] font-semibold text-[#0E1324] mb-2">
                        {item.title}
                      </h3>
                      <p className="text-[15px] leading-[1.65] text-[#555C6E]">
                        {item.detail}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="aspect-[4/4.3] max-w-[400px] lg:ml-auto w-full">
                <AgencyGeometryArtwork />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 md:py-24 border-b border-[#EADBC3] bg-white">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <Reveal>
            <div className="max-w-xl mb-14">
              <p className="font-display text-[12px] font-semibold tracking-[0.16em] uppercase text-[#D9232E] mb-3">
                Our Values
              </p>
              <h2 className="font-display text-[clamp(1.85rem,3.2vw,2.7rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[#0E1324]">
                Standards that guide every engagement.
              </h2>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-[#EADBC3]">
            {VALUES.map((val, idx) => (
              <Reveal key={val.number} delayMs={idx * 50}>
                <div
                  className={`py-8 h-full ${
                    idx > 0 ? 'border-t lg:border-t-0 lg:border-l border-[#EADBC3] lg:pl-7' : ''
                  } ${idx < 3 ? 'lg:pr-7' : ''}`}
                >
                  <span className="font-display text-[13px] font-bold text-[#D9232E] tabular-nums block mb-4">
                    {val.number}.
                  </span>
                  <h3 className="font-display text-[19px] font-semibold text-[#0E1324] mb-2.5 leading-snug">
                    {val.title}
                  </h3>
                  <p className="text-[14.5px] leading-[1.65] text-[#555C6E]">
                    {val.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 md:py-28 border-b border-[#EADBC3] bg-[#FEF4E4]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
              <div className="max-w-xl">
                <p className="font-display text-[12px] font-semibold tracking-[0.16em] uppercase text-[#D9232E] mb-3">
                  Team
                </p>
                <h2 className="font-display text-[clamp(1.85rem,3.2vw,2.7rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[#0E1324]">
                  Multidisciplinary capability, kept intentionally agile.
                </h2>
              </div>
              <p className="text-[14px] text-[#555C6E] max-w-[38ch]">
                Team profiles and headcount below are editable placeholders. Replace them with
                verified leadership details in siteConfig.ts.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TEAM_PLACEHOLDERS.map((member, idx) => (
              <Reveal key={member.id} delayMs={idx * 60}>
                <div className="h-full bg-white border border-[#EADBC3] rounded-[8px] p-7 md:p-8 flex flex-col">
                  <div className="w-16 h-16 bg-[#F4B938] border border-[#0E1324]/15 rounded-[6px] flex items-center justify-center font-display text-[18px] font-bold text-[#0E1324] mb-6">
                    {member.monogram}
                  </div>
                  <p className="text-[12.5px] font-semibold text-[#D9232E] mb-1.5">
                    {member.roleTitle}
                  </p>
                  <h3 className="font-display text-[19px] font-semibold text-[#0E1324] mb-2">
                    {member.namePlaceholder}
                  </h3>
                  <p className="text-[12.5px] text-[#555C6E] mb-4">{member.focus}</p>
                  <p className="text-[14.5px] leading-[1.65] text-[#555C6E] mt-auto">
                    {member.bioPlaceholder}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 bg-[#F4B938]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-display text-[28px] md:text-[34px] font-bold tracking-[-0.025em] text-[#0E1324]">
              Ready to discuss your next digital initiative?
            </h2>
            <p className="text-[15.5px] text-[#0E1324]/80">
              Tell us what you&apos;re building and we&apos;ll help map the right scope.
            </p>
          </div>
          <LinkButton to="/contact" variant="dark" size="lg">
            Start a Project
            <ArrowRight className="w-4 h-4" />
          </LinkButton>
        </div>
      </section>
    </div>
  );
}
