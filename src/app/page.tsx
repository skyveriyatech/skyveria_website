import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { INITIATIVE_LIST } from "@/data/ventures";
import { VentureEmblem } from "@/components/VentureEmblem";
import { ParallaxLayer, ParallaxReveal } from "@/components/Parallax";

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
      "https://images.unsplash.com/photo-1722916857603-b48184d6b732?auto=format&fit=crop&w=1000&q=80",
    imageAlt:
      "Modern architectural atrium and institutional interior space curated with art",
  },
  {
    index: "03",
    title: "Community Art Programmes",
    desc: "Projects led by artists, where local people help shape the work.",
    accentBorder: "border-t-[#10B981]",
    imageUrl:
      "https://images.unsplash.com/photo-1577083300575-b42d4598b25b?auto=format&fit=crop&w=1000&q=80",
    imageAlt:
      "Collaborative painting studio and community workshop canvases in progress",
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
      {/* 01. Home Landing Hero */}
      <section
        id="home"
        aria-labelledby="hero-heading"
        className="architectural-grid relative flex min-h-[82vh] items-center overflow-hidden border-b border-[#6C7A89]/15 bg-white px-5 py-16 sm:px-8 sm:py-24"
      >
        <ParallaxLayer
          speed={-0.18}
          className="pointer-events-none absolute inset-x-0 top-10 flex select-none justify-center"
        >
          <span className="font-display text-[17vw] leading-none font-semibold tracking-tight text-[#6C7A89]/[0.04]">
            SKYVERIYA
          </span>
        </ParallaxLayer>

        <div className="relative z-10 mx-auto w-full max-w-6xl">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <ParallaxLayer speed={0.04} className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.22em] text-slate-brand uppercase">
                A creative enterprise · India
              </p>

              <h1
                id="hero-heading"
                className="font-display mt-5 text-5xl leading-[1.04] font-semibold tracking-tight text-ink sm:text-7xl"
              >
                One Vision.{" "}
                <span className="italic text-slate-brand">Infinite Value.</span>
              </h1>

              <p className="mt-7 max-w-2xl text-lg leading-relaxed font-medium text-ink sm:text-xl">
                We bring artists, institutions and communities together to
                create cultural experiences that last.
              </p>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted">
                Skyveriya brings art into public and private spaces. We work
                with government bodies and private clients. We manage every
                stage of an art project, from the first idea to the finished
                work.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link
                  href="/enquiry"
                  className="btn-elegant-dark inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-xs font-semibold tracking-wider uppercase sm:text-sm"
                >
                  <span>Commission a Project</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  href="/enquiry?type=artist"
                  className="btn-elegant-outline inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-xs font-semibold tracking-wider uppercase sm:text-sm"
                >
                  <span>Join the Artist Network</span>
                </Link>
              </div>
            </ParallaxLayer>

            {/* Right Parallax Gallery Photograph */}
            <div className="relative lg:col-span-5">
              <ParallaxLayer
                speed={-0.08}
                className="pointer-events-none absolute -bottom-5 -left-5 hidden h-full w-full rounded-2xl border border-[#6C7A89]/25 lg:block"
              >
                <div className="h-full w-full" />
              </ParallaxLayer>

              <ParallaxLayer speed={0.05}>
                <div className="editorial-panel relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#F8FAFC]">
                  <Image
                    src={HERO_IMAGE.url}
                    alt={HERO_IMAGE.alt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
              </ParallaxLayer>
            </div>
          </div>

          <div className="mt-14 flex justify-end border-t border-[#6C7A89]/15 pt-6 text-xs text-ink-muted">
            <a
              href="#company-profile"
              className="inline-flex items-center gap-1.5 font-medium tracking-wider text-slate-brand uppercase transition-colors hover:text-ink"
            >
              <span>Scroll</span>
              <ArrowDown className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* 02. Company Profile — Slate Blue Parallax Statement */}
      <section
        id="company-profile"
        aria-labelledby="company-profile-heading"
        className="editorial-slate relative overflow-hidden px-5 py-20 sm:px-8 sm:py-24"
      >
        <ParallaxLayer
          speed={-0.14}
          className="pointer-events-none absolute inset-y-0 right-6 flex select-none items-center"
        >
          <span className="font-display text-[14rem] leading-none font-semibold text-white/[0.07]">
            S.
          </span>
        </ParallaxLayer>

        <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2
              id="company-profile-heading"
              className="font-display text-3xl leading-snug font-semibold text-white sm:text-4xl"
            >
              Company Profile
            </h2>
          </div>

          <div className="border-white/25 lg:col-span-8 lg:border-l lg:pl-10">
            <p className="max-w-2xl text-base leading-relaxed text-white/95 sm:text-lg">
              Skyveriya connects artists, institutions, communities and creative
              professionals through projects, partnerships and platforms. Our
              work supports artistic growth, deepens cultural engagement and
              builds opportunities that last.
            </p>
          </div>
        </div>
      </section>

      {/* What We Do & Who We Work With */}
      <section className="bg-white px-5 py-24 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-6xl">
          {/* What We Do */}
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

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {WHAT_WE_DO.map((item, idx) => (
              <ParallaxReveal key={item.index} delayMs={idx * 90}>
                <article
                  className={`editorial-panel group flex h-full flex-col overflow-hidden rounded-2xl border-t-2 ${item.accentBorder}`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F8FAFC]">
                    <Image
                      src={item.imageUrl}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-8 sm:p-9">
                    <span className="font-display text-2xl font-semibold italic text-slate-brand">
                      {item.index}
                    </span>
                    <h3 className="font-display mt-3 text-2xl font-semibold text-ink sm:text-3xl">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                      {item.desc}
                    </p>
                  </div>
                </article>
              </ParallaxReveal>
            ))}
          </div>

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
                  {COLLABORATORS.map((partner) => (
                    <li
                      key={partner}
                      className="flex items-start gap-3 border-b border-[#6C7A89]/15 pb-3 text-sm font-medium text-ink"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#6C7A89]" />
                      <span>{partner}</span>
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

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {INITIATIVE_LIST.map((item, idx) => (
              <ParallaxReveal
                key={item.slug}
                delayMs={idx * 110}
                className="h-full"
              >
                <article className="editorial-panel group flex h-full flex-col justify-between overflow-hidden rounded-2xl transition-colors duration-300 hover:border-[#6C7A89]/45">
                  <div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F8FAFC]">
                      <Image
                        src={item.imageUrl}
                        alt={item.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    </div>

                    <div className="p-8">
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

                  <div className="border-t border-[#6C7A89]/15 px-8 py-6">
                    <Link
                      href={`/${item.slug}`}
                      className="btn-elegant-dark inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-semibold tracking-wider uppercase"
                    >
                      <span>{item.ctaLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              </ParallaxReveal>
            ))}
          </div>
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
                <ParallaxLayer speed={0.04}>
                  <div className="editorial-panel relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#F8FAFC]">
                    <Image
                      src={ARTIST_NETWORK_IMAGE.url}
                      alt={ARTIST_NETWORK_IMAGE.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                </ParallaxLayer>
              </div>
            </div>
          </ParallaxReveal>

          <div className="mt-16">
            <h3 className="text-xs font-semibold tracking-[0.22em] text-slate-brand uppercase">
              How it works
            </h3>

            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {ARTIST_STEPS.map((item, idx) => (
                <ParallaxReveal key={item.step} delayMs={idx * 90}>
                  <div className="editorial-ivory h-full rounded-xl p-6">
                    <span className="font-display text-2xl font-semibold italic text-slate-brand">
                      {item.step}
                    </span>
                    <h4 className="font-display mt-3 text-xl font-semibold text-ink">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {item.desc}
                    </p>
                  </div>
                </ParallaxReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Closing Slate Blue Parallax Callout */}
      <section className="relative overflow-hidden bg-[#F8FAFC] px-5 py-24 sm:px-8 sm:py-28">
        <ParallaxLayer
          speed={-0.1}
          className="pointer-events-none absolute inset-x-0 top-10 flex select-none justify-center"
        >
          <span className="font-display text-[12vw] leading-none font-semibold text-[#6C7A89]/[0.04]">
            COMMISSION
          </span>
        </ParallaxLayer>

        <div className="relative z-10 mx-auto max-w-6xl">
          <ParallaxReveal>
            <div className="editorial-slate rounded-2xl p-8 sm:p-14">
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
            </div>
          </ParallaxReveal>
        </div>
      </section>
    </div>
  );
}
