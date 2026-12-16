import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { INITIATIVE_LIST } from "@/data/ventures";
import { VentureEmblem } from "@/components/VentureEmblem";
import { KineticMarquee } from "@/components/KineticMarquee";
import {
  LazyParallaxImage,
  MouseParallaxAnchor,
  ParallaxImageFrame,
  ParallaxLayer,
  ParallaxReveal,
  PerspectiveTiltCard,
  ScrollScrubExpand,
} from "@/components/Parallax";

const HERO_IMAGE = {
  url: "https://images.unsplash.com/photo-1773169264121-62f8e884e231?auto=format&fit=crop&w=1200&q=85",
  alt: "Contemporary museum gallery installation and sculptural architectural space",
};

const ARTIST_NETWORK_IMAGE = {
  url: "https://images.unsplash.com/photo-1747311585699-d7a659864cac?auto=format&fit=crop&w=1400&q=80",
  alt: "Artist painting and preparing artworks inside a natural-light studio",
};

const WHAT_WE_DO = [
  {
    index: "01",
    title: "Public and Civic Art",
    desc: "Murals, sculptures and installations for streets, stations, parks, civic buildings and heritage sites.",
    accentBorder: "border-t-[#E85D4E]",
    imageUrl:
      "https://images.unsplash.com/photo-1514193738695-02062d5d22b1?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Vibrant large-scale outdoor civic mural painting on an urban wall",
  },
  {
    index: "02",
    title: "Commissions for Institutions and Businesses",
    desc: "Artworks made for a specific place like offices, campuses, hotels, restaurants and new developments.",
    accentBorder: "border-t-[#0EA5E9]",
    imageUrl:
      "https://images.unsplash.com/photo-1759462692354-404b2c995c99?auto=format&fit=crop&w=1000&q=80",
    imageAlt:
      "Modern hotel and institutional interior space featuring architectural design and commissioned artwork",
  },
  {
    index: "03",
    title: "Community Art Programmes",
    desc: "Projects led by artists, where local people help shape the work.",
    accentBorder: "border-t-[#10B981]",
    imageUrl:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1000&q=80",
    imageAlt:
      "Paintbrushes, pigments, and creative supplies arranged for a community art workshop",
  },
  {
    index: "04",
    title: "Partnerships",
    desc: "We connect artists, organisations and institutions around a shared project.",
    accentBorder: "border-t-[#6C7A89]",
    imageUrl:
      "https://images.unsplash.com/photo-1774514580497-77d821c40d0a?auto=format&fit=crop&w=1000&q=80",
    imageAlt:
      "Visitors and curators engaging inside a contemporary museum exhibition hall",
  },
];

const COLLABORATORS = [
  "Government bodies and public institutions",
  "Architects, developers and urban planners",
  "Corporate and hospitality organisations",
  "Museums, galleries and cultural institutions",
  "Educational and research organisations",
  "Artists and creative practitioners",
];

const ARTIST_STEPS = [
  {
    step: "01",
    title: "Apply",
    desc: "Share your portfolio and practice details.",
  },
  {
    step: "02",
    title: "Review",
    desc: "Every application is assessed individually.",
  },
  {
    step: "03",
    title: "Connect",
    desc: "Selected artists join the network.",
  },
  {
    step: "04",
    title: "Commission",
    desc: "We match artists with suitable projects under professional agreements.",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* 01. Home Landing Hero with Multi-Layer Scroll + Mouse Parallax */}
      <section
        id="home"
        aria-labelledby="hero-heading"
        className="architectural-grid relative flex min-h-[78vh] items-center overflow-hidden border-b border-[#6C7A89]/15 bg-white px-5 py-10 sm:px-8 sm:py-24"
      >
        <ParallaxLayer
          speed={-0.22}
          maxShift={90}
          className="pointer-events-none absolute inset-x-0 top-6 flex select-none justify-center sm:top-10"
        >
          <MouseParallaxAnchor strength={-24}>
            <span className="font-display text-[17vw] leading-none font-semibold tracking-tight text-[#6C7A89]/[0.045]">
              SKYVERIYA
            </span>
          </MouseParallaxAnchor>
        </ParallaxLayer>

        {/* Floating Architectural Wireframe Shapes */}
        <ParallaxLayer
          speed={0.16}
          className="pointer-events-none absolute left-10 top-20 hidden h-28 w-28 rounded-full border border-[#6C7A89]/20 lg:block"
        >
          <div className="float-slow h-full w-full" />
        </ParallaxLayer>

        <div className="relative z-10 mx-auto w-full max-w-6xl">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-14">
            <ParallaxLayer speed={0.05} className="lg:col-span-7">
              <p
                className="hero-fade-up text-[11px] font-semibold tracking-[0.22em] text-slate-brand uppercase sm:text-xs"
                style={{ animationDelay: "40ms" }}
              >
                A creative enterprise · India
              </p>

              <h1
                id="hero-heading"
                className="font-display mt-4 text-[2.65rem] leading-[1.06] font-semibold tracking-tight text-ink sm:mt-5 sm:text-7xl sm:leading-[1.04]"
              >
                <span className="block overflow-hidden">
                  <span
                    className="hero-line-reveal"
                    style={{ animationDelay: "120ms" }}
                  >
                    One Vision.
                  </span>
                </span>
                <span className="block overflow-hidden">
                  <span
                    className="hero-line-reveal italic text-slate-brand"
                    style={{ animationDelay: "260ms" }}
                  >
                    Infinite Value.
                  </span>
                </span>
              </h1>

              <p
                className="hero-fade-up mt-5 max-w-2xl text-base leading-relaxed font-medium text-ink sm:mt-7 sm:text-xl"
                style={{ animationDelay: "380ms" }}
              >
                We bring artists, institutions and communities together to
                create cultural experiences that last.
              </p>

              <p
                className="hero-fade-up mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted sm:mt-4 sm:text-base"
                style={{ animationDelay: "470ms" }}
              >
                Skyveriya brings art into public and private spaces. We work
                with government bodies and private clients. We manage every
                stage of an art project, from the first idea to the finished
                work.
              </p>

              <div
                className="hero-fade-up mt-7 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
                style={{ animationDelay: "560ms" }}
              >
                <Link
                  href="/enquiry"
                  className="btn-elegant-dark inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-xs font-semibold tracking-wider uppercase sm:text-sm"
                >
                  <span>Commission a Project</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  href="/enquiry?type=artist"
                  className="btn-elegant-outline inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-xs font-semibold tracking-wider uppercase sm:text-sm"
                >
                  <span>Join the Artist Network</span>
                </Link>
              </div>
            </ParallaxLayer>

            {/* Right Interactive Mouse + Scroll Parallax Gallery Frame */}
            <div className="relative px-2 sm:px-0 lg:col-span-5">
              <ParallaxLayer
                speed={-0.11}
                className="pointer-events-none absolute -bottom-3 left-0 h-full w-full rounded-2xl border border-[#6C7A89]/25 sm:-bottom-5 sm:-left-5 lg:-bottom-6 lg:-left-6"
              >
                <MouseParallaxAnchor strength={-18} className="h-full w-full">
                  <div className="h-full w-full" />
                </MouseParallaxAnchor>
              </ParallaxLayer>

              <ParallaxLayer speed={0.07}>
                <MouseParallaxAnchor strength={14}>
                  <PerspectiveTiltCard className="editorial-panel rounded-2xl">
                    <ParallaxImageFrame className="aspect-[4/3] rounded-2xl bg-[#F8FAFC] lg:aspect-[4/5]">
                      <Image
                        src={HERO_IMAGE.url}
                        alt={HERO_IMAGE.alt}
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 42vw"
                        className="object-cover"
                      />
                    </ParallaxImageFrame>
                  </PerspectiveTiltCard>
                </MouseParallaxAnchor>
              </ParallaxLayer>
            </div>
          </div>

          <div className="mt-10 flex justify-end border-t border-[#6C7A89]/15 pt-5 text-xs text-ink-muted sm:mt-14 sm:pt-6">
            <a
              href="#company-profile"
              className="inline-flex items-center gap-1.5 font-medium tracking-wider text-slate-brand uppercase transition-colors hover:text-ink"
            >
              <span>Scroll</span>
              <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
            </a>
          </div>
        </div>
      </section>

      {/* Kinetic Editorial Ticker */}
      <KineticMarquee />

      {/* 02. Company Profile — Scroll-Scrubbed Expanding Slate Blue Band */}
      <section
        id="company-profile"
        aria-labelledby="company-profile-heading"
        className="bg-white px-4 py-10 sm:px-8 sm:py-14"
      >
        <div className="mx-auto max-w-6xl">
          <ScrollScrubExpand className="editorial-slate relative overflow-hidden rounded-2xl px-7 py-16 sm:px-14 sm:py-24">
            <ParallaxLayer
              speed={-0.18}
              className="pointer-events-none absolute inset-y-0 right-8 flex select-none items-center"
            >
              <span className="font-display text-[15rem] leading-none font-semibold text-white/[0.08]">
                S.
              </span>
            </ParallaxLayer>

            <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <h2
                  id="company-profile-heading"
                  className="font-display text-3xl leading-snug font-semibold text-white sm:text-5xl"
                >
                  Company Profile
                </h2>
              </div>

              <div className="border-white/25 lg:col-span-8 lg:border-l lg:pl-10">
                <p className="max-w-2xl text-base leading-relaxed text-white/95 sm:text-xl">
                  Skyveriya connects artists, institutions, communities and
                  creative professionals through projects, partnerships and
                  platforms. Our work supports artistic growth, deepens cultural
                  engagement and builds opportunities that last.
                </p>
              </div>
            </div>
          </ScrollScrubExpand>
        </div>
      </section>

      {/* What We Do & Who We Work With */}
      <section className="bg-white px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <ParallaxReveal>
            <div className="flex flex-col justify-between gap-4 border-b border-[#6C7A89]/15 pb-8 sm:flex-row sm:items-end">
              <div>
                <h2 className="font-display text-3xl font-semibold text-ink sm:text-5xl">
                  What We Do
                </h2>
                <p className="font-display mt-1 text-xl italic text-slate-brand">
                  From concept to execution
                </p>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-ink-muted">
                We work with government bodies, institutions, developers,
                architects and private clients, on projects across India.
              </p>
            </div>
          </ParallaxReveal>

          <div className="mt-8 flex items-center justify-end md:hidden">
            <span className="text-[11px] font-semibold tracking-wider text-slate-brand uppercase">
              Swipe to explore →
            </span>
          </div>

          <ParallaxReveal>
            <div className="no-scrollbar -mx-5 mt-3 flex snap-x snap-mandatory scroll-pl-5 gap-4 overflow-x-auto px-5 pb-4 md:mx-0 md:mt-12 md:grid md:grid-cols-2 md:gap-8 md:overflow-visible md:px-0 md:pb-0">
              {WHAT_WE_DO.map((item, idx) => (
                <ParallaxLayer
                  key={item.index}
                  speed={idx % 2 === 0 ? -0.025 : 0.025}
                  maxShift={24}
                  className="w-[78vw] max-w-[350px] shrink-0 snap-start md:w-auto md:max-w-none"
                >
                  <div
                    style={{ transitionDelay: `${idx * 100}ms` }}
                    className="stagger-card h-full"
                  >
                    <PerspectiveTiltCard
                      className={`editorial-panel group flex h-full flex-col overflow-hidden rounded-2xl border-t-2 ${item.accentBorder}`}
                    >
                      <ParallaxImageFrame className="aspect-[16/10] w-full bg-[#F8FAFC]">
                        <LazyParallaxImage
                          src={item.imageUrl}
                          alt={item.imageAlt}
                          sizes="(max-width: 768px) 80vw, 50vw"
                        />
                      </ParallaxImageFrame>
                      <div className="p-6 sm:p-9">
                        <span className="font-display text-2xl font-semibold italic text-slate-brand">
                          {item.index}
                        </span>
                        <h3 className="font-display mt-2.5 text-2xl font-semibold text-ink sm:mt-3 sm:text-3xl">
                          {item.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-ink-muted sm:mt-3 sm:text-base">
                          {item.desc}
                        </p>
                      </div>
                    </PerspectiveTiltCard>
                  </div>
                </ParallaxLayer>
              ))}
            </div>
          </ParallaxReveal>

          {/* Who We Work With */}
          <ParallaxReveal>
            <div className="editorial-ivory mt-20 rounded-2xl p-8 sm:p-12">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <h3 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
                    Who We Work With
                  </h3>
                  <p className="font-display mt-2 text-lg italic text-slate-brand">
                    Connecting people, ideas and institutions.
                  </p>
                  <p className="mt-4 text-sm font-medium text-ink-muted">
                    We welcome collaboration with:
                  </p>
                </div>

                <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
                  {COLLABORATORS.map((partner, idx) => (
                    <li
                      key={partner}
                      className="border-b border-[#6C7A89]/15 pb-3"
                    >
                      <ParallaxReveal delayMs={idx * 65}>
                        <div className="flex items-start gap-3 text-sm font-medium text-ink transition-transform duration-200 hover:translate-x-1">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#6C7A89]" />
                          <span>{partner}</span>
                        </div>
                      </ParallaxReveal>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </ParallaxReveal>
        </div>
      </section>

      {/* 03. Our Initiatives */}
      <section
        id="initiatives"
        aria-labelledby="initiatives-heading"
        className="border-y border-[#6C7A89]/15 bg-[#F8FAFC] px-5 py-24 sm:px-8 sm:py-28"
      >
        <div className="mx-auto max-w-6xl">
          <ParallaxReveal>
            <div className="flex flex-col justify-between gap-4 border-b border-[#6C7A89]/15 pb-8 sm:flex-row sm:items-end">
              <h2
                id="initiatives-heading"
                className="font-display text-3xl font-semibold text-ink sm:text-5xl"
              >
                Our Initiatives
              </h2>
              <p className="max-w-md text-sm leading-relaxed text-ink-muted">
                Each adds something different to art and creative practice, and
                each has its own identity, audience and website.
              </p>
            </div>
          </ParallaxReveal>

          <div className="mt-8 flex items-center justify-end lg:hidden">
            <span className="text-[11px] font-semibold tracking-wider text-slate-brand uppercase">
              Swipe initiatives →
            </span>
          </div>

          <ParallaxReveal>
            <div className="no-scrollbar -mx-5 mt-3 flex snap-x snap-mandatory scroll-pl-5 gap-4 overflow-x-auto px-5 pb-4 lg:mx-0 lg:mt-12 lg:grid lg:grid-cols-3 lg:gap-8 lg:overflow-visible lg:px-0 lg:pb-0">
              {INITIATIVE_LIST.map((item, idx) => (
                <div
                  key={item.slug}
                  style={{ transitionDelay: `${idx * 110}ms` }}
                  className="stagger-card h-full w-[78vw] max-w-[360px] shrink-0 snap-start lg:w-auto lg:max-w-none"
                >
                  <PerspectiveTiltCard className="editorial-panel group flex h-full flex-col justify-between overflow-hidden rounded-2xl transition-colors duration-300 hover:border-[#6C7A89]/45">
                    <div>
                      <ParallaxImageFrame className="aspect-[16/10] w-full bg-[#F8FAFC]">
                        <LazyParallaxImage
                          src={item.imageUrl}
                          alt={item.imageAlt}
                          sizes="(max-width: 1024px) 80vw, 33vw"
                        />
                      </ParallaxImageFrame>

                      <div className="p-6 sm:p-8">
                        <div className="flex items-center justify-between gap-4">
                          <VentureEmblem slug={item.slug} size="md" />
                          <span className="font-display text-3xl leading-none font-semibold text-[#6C7A89]/30 select-none">
                            {item.numeral}
                          </span>
                        </div>

                        <p className="mt-6 text-xs font-semibold tracking-wider text-slate-brand uppercase">
                          {item.category}
                        </p>

                        <h3 className="font-display mt-2 text-2xl font-semibold text-ink sm:text-3xl">
                          {item.name}
                        </h3>

                        <p className="font-display mt-2 text-base italic text-slate-brand">
                          {item.tagline}
                        </p>

                        <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                          {item.description}
                        </p>

                        <p className="mt-6 text-xs font-semibold tracking-wide text-ink">
                          {item.pillars.join("  |  ")}
                        </p>
                      </div>
                    </div>

                    <div className="border-t border-[#6C7A89]/15 px-6 py-5 sm:px-8 sm:py-6">
                      <Link
                        href={`/${item.slug}`}
                        className="btn-elegant-dark inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-semibold tracking-wider uppercase"
                      >
                        <span>{item.ctaLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </PerspectiveTiltCard>
                </div>
              ))}
            </div>
          </ParallaxReveal>
        </div>
      </section>

      {/* 04. Artist Network */}
      <section
        id="artist-network"
        aria-labelledby="artist-network-heading"
        className="bg-white px-5 py-24 sm:px-8 sm:py-28"
      >
        <div className="mx-auto max-w-6xl">
          <ParallaxReveal>
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <h2
                  id="artist-network-heading"
                  className="font-display text-3xl leading-tight font-semibold text-ink sm:text-5xl"
                >
                  A curated network of artists.{" "}
                  <span className="italic text-slate-brand">
                    Real opportunities.
                  </span>
                </h2>

                <p className="mt-6 text-base leading-relaxed text-ink-muted sm:text-lg">
                  The Skyveriya Artist Network brings together visual artists,
                  sculptors, muralists, performing artists and interdisciplinary
                  practitioners. We connect their talent with public art
                  commissions, institutional projects and collaborations.
                </p>

                <div className="mt-8">
                  <Link
                    href="/enquiry?type=artist"
                    className="btn-elegant-dark inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-xs font-semibold tracking-wider uppercase"
                  >
                    <span>Apply to the Artist Network</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <ParallaxLayer speed={0.05} maxShift={36}>
                  <PerspectiveTiltCard className="editorial-panel rounded-2xl">
                    <ParallaxImageFrame className="aspect-[16/10] rounded-2xl bg-[#F8FAFC]">
                      <LazyParallaxImage
                        src={ARTIST_NETWORK_IMAGE.url}
                        alt={ARTIST_NETWORK_IMAGE.alt}
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                    </ParallaxImageFrame>
                  </PerspectiveTiltCard>
                </ParallaxLayer>
              </div>
            </div>
          </ParallaxReveal>

          <div className="mt-16">
            <h3 className="text-xs font-semibold tracking-[0.22em] text-slate-brand uppercase">
              How it works
            </h3>

            <div className="mt-6 grid grid-cols-2 gap-3.5 sm:gap-6 lg:grid-cols-4">
              {ARTIST_STEPS.map((item, idx) => (
                <ParallaxReveal key={item.step} delayMs={idx * 90}>
                  <PerspectiveTiltCard className="editorial-ivory h-full rounded-xl p-4 sm:p-6">
                    <span className="font-display text-xl font-semibold italic text-slate-brand sm:text-2xl">
                      {item.step}
                    </span>
                    <h4 className="font-display mt-2 text-lg font-semibold text-ink sm:mt-3 sm:text-xl">
                      {item.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-muted sm:mt-2 sm:text-sm">
                      {item.desc}
                    </p>
                  </PerspectiveTiltCard>
                </ParallaxReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Closing Slate Blue Parallax Callout */}
      <section className="relative overflow-hidden bg-[#F8FAFC] px-5 py-24 sm:px-8 sm:py-28">
        <ParallaxLayer
          speed={-0.14}
          className="pointer-events-none absolute inset-x-0 top-10 flex select-none justify-center"
        >
          <span className="font-display text-[12vw] leading-none font-semibold text-[#6C7A89]/[0.04]">
            COMMISSION
          </span>
        </ParallaxLayer>

        <div className="relative z-10 mx-auto max-w-6xl">
          <ScrollScrubExpand className="editorial-slate rounded-2xl p-8 sm:p-14">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <h2 className="font-display text-3xl leading-tight font-semibold text-white sm:text-5xl">
                  Have a project in mind?{" "}
                  <span className="italic">
                    Let&apos;s start a conversation.
                  </span>
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-white/85 sm:text-base">
                  For commissions, institutional partnerships, collaborations
                  and artist enquiries, write to us.
                </p>
                <a
                  href="mailto:info@skyveriya.com"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white underline decoration-white/50 underline-offset-4 hover:decoration-white"
                >
                  <Mail className="h-4 w-4" />
                  <span>info@skyveriya.com</span>
                </a>
              </div>

              <div className="flex shrink-0 flex-col items-start gap-3 lg:items-end">
                <Link
                  href="/enquiry"
                  className="btn-elegant-white inline-flex items-center gap-2.5 rounded-full px-8 py-4 text-xs font-semibold tracking-wider uppercase sm:text-sm"
                >
                  <span>Commission a Project</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </ScrollScrubExpand>
        </div>
      </section>
    </div>
  );
}
