"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ExternalLink,
  Globe,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";
import {
  INITIATIVE_LIST,
  type InitiativeInfo,
} from "@/data/ventures";
import { VentureEmblem } from "@/components/VentureEmblem";
import {
  MouseParallaxAnchor,
  ParallaxImageFrame,
  ParallaxLayer,
  ParallaxReveal,
  PerspectiveTiltCard,
} from "@/components/Parallax";

interface VentureRedirectGatewayProps {
  initiative: InitiativeInfo;
}

const COUNTDOWN_SECONDS = 5;

const ENV_KEY_BY_SLUG: Record<InitiativeInfo["slug"], string> = {
  artxoon: "NEXT_PUBLIC_ARTXOON_URL",
  taksh: "NEXT_PUBLIC_TAKSH_URL",
  "abc-foundation": "NEXT_PUBLIC_ABC_FOUNDATION_URL",
};

export function VentureRedirectGateway({
  initiative,
}: VentureRedirectGatewayProps) {
  const [autoRedirectActive, setAutoRedirectActive] = useState(
    initiative.hasConfiguredLiveUrl
  );
  const [secondsLeft, setSecondsLeft] = useState(COUNTDOWN_SECONDS);
  const [redirectNotice, setRedirectNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!autoRedirectActive || secondsLeft <= 0) return;

    const timer = window.setTimeout(() => {
      if (secondsLeft <= 1) {
        setSecondsLeft(0);
        if (initiative.hasConfiguredLiveUrl) {
          window.location.assign(initiative.externalUrl);
        } else {
          setAutoRedirectActive(false);
          setRedirectNotice(
            `Preview redirect completed for ${initiative.displayDomain}. Set ${
              ENV_KEY_BY_SLUG[initiative.slug]
            } in .env.local to redirect to your live domain automatically.`
          );
        }
      } else {
        setSecondsLeft((prev) => prev - 1);
      }
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [
    autoRedirectActive,
    secondsLeft,
    initiative.displayDomain,
    initiative.externalUrl,
    initiative.hasConfiguredLiveUrl,
    initiative.slug,
  ]);

  const progressPercent =
    ((COUNTDOWN_SECONDS - secondsLeft) / COUNTDOWN_SECONDS) * 100;

  const handleToggleCountdown = () => {
    setRedirectNotice(null);
    if (autoRedirectActive) {
      setAutoRedirectActive(false);
    } else {
      if (secondsLeft <= 0) setSecondsLeft(COUNTDOWN_SECONDS);
      setAutoRedirectActive(true);
    }
  };

  const handleResetCountdown = () => {
    setRedirectNotice(null);
    setSecondsLeft(COUNTDOWN_SECONDS);
    setAutoRedirectActive(true);
  };

  const otherInitiatives = INITIATIVE_LIST.filter(
    (item) => item.slug !== initiative.slug
  );

  return (
    <div className="architectural-grid relative overflow-hidden bg-white px-5 py-8 sm:px-8 sm:py-20">
      <ParallaxLayer
        speed={-0.18}
        className="pointer-events-none absolute right-6 top-6 select-none sm:right-10 sm:top-8"
      >
        <MouseParallaxAnchor strength={-20}>
          <span className="font-display text-[7.5rem] leading-none font-semibold text-[#6C7A89]/[0.05] sm:text-[16rem]">
            {initiative.numeral}
          </span>
        </MouseParallaxAnchor>
      </ParallaxLayer>

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-10">
        {/* Top Editorial Navigation Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#6C7A89]/15 pb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-ink-muted uppercase transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Skyveriya</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2.5">
            {otherInitiatives.map((other) => (
              <Link
                key={other.slug}
                href={`/${other.slug}`}
                className="btn-elegant-outline inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold tracking-wider uppercase"
              >
                <span>{other.shortName}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            ))}
          </div>
        </div>

        {/* Split Editorial Gateway */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Initiative Details */}
          <ParallaxLayer speed={-0.03} className="lg:col-span-7">
            <ParallaxReveal>
              <PerspectiveTiltCard className="editorial-panel flex h-full flex-col justify-between overflow-hidden rounded-2xl">
                <ParallaxImageFrame className="aspect-[16/9] w-full bg-[#F8FAFC]">
                  <Image
                    src={initiative.imageUrl}
                    alt={initiative.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                </ParallaxImageFrame>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-12">
                  <div>
                    <div className="flex flex-wrap items-center gap-4">
                      <VentureEmblem slug={initiative.slug} size="lg" />
                      <div>
                        <p className="text-xs font-semibold tracking-[0.18em] text-slate-brand uppercase">
                          {initiative.category}
                        </p>
                        <p className="mt-1 text-xs font-medium text-ink-muted">
                          An initiative within Skyveriya LLP
                        </p>
                      </div>
                    </div>

                    <h1 className="font-display mt-8 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
                      {initiative.name}
                    </h1>
                    <p className="font-display mt-3 text-lg italic text-slate-brand sm:text-xl">
                      {initiative.tagline}
                    </p>
                    <p className="mt-5 text-sm leading-relaxed text-ink-muted sm:text-base">
                      {initiative.description}
                    </p>

                    <div className="my-8 h-[1px] bg-[#6C7A89]/15" />

                    <h2 className="text-xs font-semibold tracking-[0.2em] text-slate-brand uppercase">
                      Focus Areas
                    </h2>
                    <ul className="mt-4 flex flex-col gap-3">
                      {initiative.focusAreas.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm text-ink"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-slate-brand" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-10 flex flex-wrap gap-2">
                    {initiative.pillars.map((tag) => (
                      <span
                        key={tag}
                        className="editorial-ivory rounded-full px-4 py-1.5 text-xs font-medium text-ink"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </PerspectiveTiltCard>
            </ParallaxReveal>
          </ParallaxLayer>

          {/* Right Slate Blue Redirect Panel */}
          <ParallaxLayer speed={0.04} className="lg:col-span-5">
            <ParallaxReveal delayMs={120}>
              <div className="editorial-slate flex h-full flex-col justify-between rounded-2xl p-8 sm:p-10">
                <div>
                  <div className="flex items-center justify-between border-b border-white/20 pb-4">
                    <span className="text-xs font-semibold tracking-[0.2em] text-white/80 uppercase">
                      Redirect Gateway
                    </span>
                    <span className="inline-flex items-center gap-2 text-xs font-medium text-white">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          autoRedirectActive
                            ? "animate-pulse bg-[#FFB020]"
                            : "bg-[#10B981]"
                        }`}
                      />
                      {autoRedirectActive ? "Redirecting" : "Ready"}
                    </span>
                  </div>

                  <p className="mt-6 text-sm leading-relaxed text-white/85">
                    {initiative.gatewayNote}
                  </p>

                  <div className="mt-6 rounded-xl border border-white/20 bg-white/[0.08] p-4">
                    <span className="block text-[11px] font-semibold tracking-wider text-white/70 uppercase">
                      Destination URL
                    </span>
                    <div className="mt-1.5 flex items-center gap-2 text-sm font-medium text-white">
                      <Globe className="h-4 w-4 shrink-0 text-white/75" />
                      <span className="truncate">
                        {initiative.displayDomain}
                      </span>
                    </div>
                  </div>

                  {/* Minimal Hairline Progress Control */}
                  <div className="mt-6 rounded-xl border border-white/20 bg-white/[0.08] p-4">
                    <div className="flex items-center justify-between text-xs font-medium text-white">
                      <span>
                        {autoRedirectActive
                          ? `Redirecting in ${secondsLeft}s...`
                          : initiative.hasConfiguredLiveUrl
                            ? "Auto-redirect paused"
                            : "Manual launch or preview timer"}
                      </span>
                      <span>{Math.round(progressPercent)}%</span>
                    </div>

                    <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-white/20">
                      <div
                        className="h-full rounded-full bg-white transition-all duration-300"
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>

                    <div className="mt-4 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleToggleCountdown}
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-white/30 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/10"
                      >
                        {autoRedirectActive ? (
                          <>
                            <Pause className="h-3.5 w-3.5" />
                            <span>Pause Timer</span>
                          </>
                        ) : (
                          <>
                            <Play className="h-3.5 w-3.5" />
                            <span>
                              {initiative.hasConfiguredLiveUrl
                                ? "Resume Timer"
                                : "Test Redirect Timer"}
                            </span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={handleResetCountdown}
                        aria-label="Reset redirect timer"
                        className="inline-flex items-center justify-center rounded-full border border-white/30 p-2 text-white transition-colors hover:bg-white/10"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {redirectNotice && (
                    <div className="mt-4 rounded-xl border border-white/30 bg-white/15 p-3.5 text-xs leading-relaxed text-white">
                      {redirectNotice}
                    </div>
                  )}
                </div>

                <div className="mt-8 flex flex-col gap-4">
                  <a
                    href={initiative.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-elegant-white flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-xs font-semibold tracking-wider uppercase"
                  >
                    <span>Continue to {initiative.shortName}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>

                  <Link
                    href="/enquiry"
                    className="text-center text-xs font-medium text-white/85 underline decoration-white/40 underline-offset-4 hover:text-white"
                  >
                    Commission a project with Skyveriya →
                  </Link>
                </div>
              </div>
            </ParallaxReveal>
          </ParallaxLayer>
        </div>
      </div>
    </div>
  );
}
