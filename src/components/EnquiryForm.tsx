"use client";

import { useState, useSyncExternalStore } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  ClipboardCopy,
  Mail,
  MapPin,
  Send,
  Trash2,
} from "lucide-react";
import {
  MouseParallaxAnchor,
  ParallaxLayer,
  ParallaxReveal,
} from "@/components/Parallax";

type EnquiryKind = "commission" | "artist";

const COMMISSION_TYPES = [
  "Public & Civic Art",
  "Institutional / Corporate Commission",
  "Community Art Programme",
  "Partnership",
  "Website / Digital Platform",
] as const;

const ORGANISATION_TYPES = [
  "Government / Public Body",
  "Architect / Developer / Urban Planner",
  "Corporate / Hospitality",
  "Museum / Cultural / Educational",
  "Private Client",
] as const;

const ARTIST_DISCIPLINES = [
  "Visual Artist",
  "Sculptor",
  "Muralist",
  "Performing Artist",
  "Interdisciplinary Practitioner",
] as const;

interface EnquirySubmission {
  id: string;
  createdAt: string;
  kind: EnquiryKind;
  fullName: string;
  email: string;
  phone: string;
  organisationOrCity: string;
  primarySelection: string;
  secondarySelection: string;
  portfolioOrRefUrl: string;
  details: string;
}

const STORAGE_KEY = "skyveria_llp_enquiries";
const EMPTY_ENQUIRIES: EnquirySubmission[] = [];

let cachedRaw: string | null = null;
let cachedList: EnquirySubmission[] = EMPTY_ENQUIRIES;
const listeners = new Set<() => void>();

function subscribeEnquiries(callback: () => void) {
  listeners.add(callback);
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) callback();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

function getEnquiriesSnapshot(): EnquirySubmission[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedList;
    cachedRaw = raw;
    if (!raw) {
      cachedList = EMPTY_ENQUIRIES;
      return cachedList;
    }
    const parsed = JSON.parse(raw) as EnquirySubmission[];
    cachedList = Array.isArray(parsed) ? parsed : EMPTY_ENQUIRIES;
    return cachedList;
  } catch {
    return EMPTY_ENQUIRIES;
  }
}

function getServerSnapshot(): EnquirySubmission[] {
  return EMPTY_ENQUIRIES;
}

function generateReferenceId(kind: EnquiryKind): string {
  const prefix = kind === "artist" ? "ART" : "SKY";
  const randomPart = Math.floor(100000 + Math.random() * 900000);
  return `${prefix}-${randomPart}`;
}

export function EnquiryForm() {
  const searchParams = useSearchParams();
  const initialKind: EnquiryKind =
    searchParams.get("type") === "artist" ? "artist" : "commission";

  const [kind, setKind] = useState<EnquiryKind>(initialKind);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [organisationOrCity, setOrganisationOrCity] = useState("");
  const [commissionType, setCommissionType] = useState<string>(
    COMMISSION_TYPES[0]
  );
  const [organisationType, setOrganisationType] = useState<string>(
    ORGANISATION_TYPES[1]
  );
  const [artistDiscipline, setArtistDiscipline] = useState<string>(
    ARTIST_DISCIPLINES[0]
  );
  const [portfolioOrRefUrl, setPortfolioOrRefUrl] = useState("");
  const [details, setDetails] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedTicket, setSubmittedTicket] =
    useState<EnquirySubmission | null>(null);
  const savedEnquiries = useSyncExternalStore(
    subscribeEnquiries,
    getEnquiriesSnapshot,
    getServerSnapshot
  );
  const [copied, setCopied] = useState(false);

  const persistEnquiries = (list: EnquirySubmission[]) => {
    try {
      const nextRaw = JSON.stringify(list);
      window.localStorage.setItem(STORAGE_KEY, nextRaw);
      cachedRaw = nextRaw;
      cachedList = list;
      listeners.forEach((listener) => listener());
    } catch {
      // Ignore storage quota errors
    }
  };

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};

    if (!fullName.trim()) {
      nextErrors.fullName = "Please enter your name.";
    }
    if (!email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!details.trim() || details.trim().length < 10) {
      nextErrors.details =
        kind === "artist"
          ? "Please share a brief note about your artistic practice (at least 10 characters)."
          : "Please share a brief description of your project or enquiry (at least 10 characters).";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const ticket: EnquirySubmission = {
      id: generateReferenceId(kind),
      createdAt: new Date().toLocaleString("en-IN", {
        dateStyle: "medium",
        timeStyle: "short",
      }),
      kind,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      organisationOrCity: organisationOrCity.trim(),
      primarySelection:
        kind === "artist" ? artistDiscipline : commissionType,
      secondarySelection:
        kind === "artist" ? "Artist Network Application" : organisationType,
      portfolioOrRefUrl: portfolioOrRefUrl.trim(),
      details: details.trim(),
    };

    const updated = [ticket, ...savedEnquiries].slice(0, 5);
    persistEnquiries(updated);
    setSubmittedTicket(ticket);
    setCopied(false);
  };

  const handleResetForm = () => {
    setSubmittedTicket(null);
    setFullName("");
    setEmail("");
    setPhone("");
    setOrganisationOrCity("");
    setCommissionType(COMMISSION_TYPES[0]);
    setOrganisationType(ORGANISATION_TYPES[1]);
    setArtistDiscipline(ARTIST_DISCIPLINES[0]);
    setPortfolioOrRefUrl("");
    setDetails("");
    setErrors({});
    setCopied(false);
  };

  const handleCopySummary = async (ticket: EnquirySubmission) => {
    const summary = [
      `Skyveriya LLP — ${
        ticket.kind === "artist"
          ? "Artist Network Application"
          : "Project Commission Enquiry"
      } (${ticket.id})`,
      `Name: ${ticket.fullName}`,
      `Email: ${ticket.email}`,
      ticket.phone ? `Phone: ${ticket.phone}` : null,
      ticket.organisationOrCity
        ? `${ticket.kind === "artist" ? "City / Studio" : "Organisation"}: ${ticket.organisationOrCity}`
        : null,
      `${ticket.kind === "artist" ? "Discipline" : "Project Focus"}: ${ticket.primarySelection}`,
      ticket.kind === "commission"
        ? `Collaborator Type: ${ticket.secondarySelection}`
        : null,
      ticket.portfolioOrRefUrl
        ? `${ticket.kind === "artist" ? "Portfolio URL" : "Reference URL"}: ${ticket.portfolioOrRefUrl}`
        : null,
      `Details: ${ticket.details}`,
    ]
      .filter(Boolean)
      .join("\n");

    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleClearSaved = () => {
    persistEnquiries([]);
  };

  return (
    <div className="architectural-grid relative overflow-hidden bg-white px-5 py-8 sm:px-8 sm:py-20">
      <ParallaxLayer
        speed={-0.16}
        className="pointer-events-none absolute right-8 top-6 select-none"
      >
        <MouseParallaxAnchor strength={-20}>
          <span className="font-display text-[12vw] leading-none font-semibold text-[#6C7A89]/[0.05]">
            SKYVERIYA
          </span>
        </MouseParallaxAnchor>
      </ParallaxLayer>

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-10">
        {/* Top Navigation Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#6C7A89]/15 pb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-ink-muted uppercase transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Skyveriya</span>
          </Link>

          <a
            href="mailto:info@skyveriya.com"
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-slate-brand uppercase transition-colors hover:text-ink"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>info@skyveriya.com</span>
          </a>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Form or Confirmation Ticket */}
          <div className="lg:col-span-8">
            <ParallaxReveal>
              {submittedTicket ? (
                <section
                  aria-live="polite"
                  className="editorial-panel rounded-2xl p-8 sm:p-12"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#6C7A89]/15 pb-6">
                    <div>
                      <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#047857] uppercase">
                        <Check className="h-3.5 w-3.5" />
                        {submittedTicket.kind === "artist"
                          ? "Application Logged"
                          : "Enquiry Logged"}
                      </span>
                      <h1 className="font-display mt-2 text-3xl font-semibold text-ink sm:text-4xl">
                        Thank You, {submittedTicket.fullName}.
                      </h1>
                    </div>

                    <span className="editorial-ivory rounded-full px-4 py-1.5 font-mono text-xs font-semibold text-ink">
                      {submittedTicket.id}
                    </span>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-ink-muted sm:text-base">
                    Your{" "}
                    {submittedTicket.kind === "artist"
                      ? "Artist Network application"
                      : "project commission enquiry"}{" "}
                    has been recorded locally. Copy the summary below to share
                    with{" "}
                    <a
                      href="mailto:info@skyveriya.com"
                      className="font-semibold text-ink underline decoration-[#6C7A89]/40 underline-offset-4"
                    >
                      info@skyveriya.com
                    </a>{" "}
                    or submit another entry.
                  </p>

                  <div className="editorial-ivory mt-7 grid grid-cols-1 gap-5 rounded-xl p-6 sm:grid-cols-2">
                    <div>
                      <span className="block text-[11px] font-semibold tracking-wider text-slate-brand uppercase">
                        {submittedTicket.kind === "artist"
                          ? "Practice Discipline"
                          : "Project Focus"}
                      </span>
                      <span className="mt-1 block text-sm font-semibold text-ink">
                        {submittedTicket.primarySelection}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[11px] font-semibold tracking-wider text-slate-brand uppercase">
                        {submittedTicket.kind === "artist"
                          ? "Submission Type"
                          : "Collaborator"}
                      </span>
                      <span className="mt-1 block text-sm font-semibold text-ink">
                        {submittedTicket.secondarySelection}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[11px] font-semibold tracking-wider text-slate-brand uppercase">
                        Contact Email
                      </span>
                      <span className="mt-1 block text-sm font-semibold text-ink">
                        {submittedTicket.email}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[11px] font-semibold tracking-wider text-slate-brand uppercase">
                        {submittedTicket.kind === "artist"
                          ? "City / Studio"
                          : "Organisation"}
                      </span>
                      <span className="mt-1 block text-sm font-semibold text-ink">
                        {submittedTicket.organisationOrCity || "Not specified"}
                      </span>
                    </div>
                    <div className="sm:col-span-2">
                      <span className="block text-[11px] font-semibold tracking-wider text-slate-brand uppercase">
                        {submittedTicket.kind === "artist"
                          ? "Practice & Portfolio Note"
                          : "Project Brief"}
                      </span>
                      <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                        {submittedTicket.details}
                      </p>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleCopySummary(submittedTicket)}
                      className="btn-elegant-dark inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-semibold tracking-wider uppercase"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>Copied Summary</span>
                        </>
                      ) : (
                        <>
                          <ClipboardCopy className="h-3.5 w-3.5" />
                          <span>Copy Summary</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleResetForm}
                      className="btn-elegant-outline inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-semibold tracking-wider uppercase"
                    >
                      <span>Submit Another</span>
                    </button>
                  </div>
                </section>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="editorial-panel rounded-2xl p-6 sm:p-12"
                >
                  {/* Mode Switcher: Commission a Project vs Join the Artist Network */}
                  <div className="flex flex-col gap-2 border-b border-[#6C7A89]/15 pb-6 sm:flex-row">
                    <button
                      type="button"
                      onClick={() => {
                        setKind("commission");
                        setErrors({});
                      }}
                      className={`rounded-full px-5 py-2.5 text-center text-xs font-semibold tracking-wider uppercase transition-colors ${
                        kind === "commission"
                          ? "bg-[#1D252D] text-white"
                          : "border border-[#6C7A89]/25 text-ink-muted hover:text-ink"
                      }`}
                    >
                      Commission a Project
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setKind("artist");
                        setErrors({});
                      }}
                      className={`rounded-full px-5 py-2.5 text-center text-xs font-semibold tracking-wider uppercase transition-colors ${
                        kind === "artist"
                          ? "bg-[#1D252D] text-white"
                          : "border border-[#6C7A89]/25 text-ink-muted hover:text-ink"
                      }`}
                    >
                      Join the Artist Network
                    </button>
                  </div>

                  <div className="mt-7">
                    <h1 className="font-display text-3xl font-semibold text-ink sm:text-5xl">
                      {kind === "artist"
                        ? "Apply to the Artist Network"
                        : "Have a Project in Mind?"}
                    </h1>
                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-muted sm:text-base">
                      {kind === "artist"
                        ? "Share your portfolio and practice details. Every application is assessed individually to match artists with suitable commissions."
                        : "For commissions, institutional partnerships, collaborations and custom digital platforms, share your vision below."}
                    </p>
                  </div>

                  <div className="my-8 h-[1px] bg-[#6C7A89]/15" />

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-xs font-semibold tracking-wider text-ink uppercase"
                      >
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Meera Krishnan"
                        className="editorial-input mt-2 w-full rounded-lg px-4 py-3 text-sm"
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-xs font-medium text-[#C94436]">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-semibold tracking-wider text-ink uppercase"
                      >
                        Email Address *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="editorial-input mt-2 w-full rounded-lg px-4 py-3 text-sm"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs font-medium text-[#C94436]">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-xs font-semibold tracking-wider text-ink uppercase"
                      >
                        Phone (Optional)
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="editorial-input mt-2 w-full rounded-lg px-4 py-3 text-sm"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="organisationOrCity"
                        className="block text-xs font-semibold tracking-wider text-ink uppercase"
                      >
                        {kind === "artist"
                          ? "City / Studio Location"
                          : "Organisation / Institution"}
                      </label>
                      <input
                        id="organisationOrCity"
                        name="organisationOrCity"
                        type="text"
                        autoComplete="organization"
                        value={organisationOrCity}
                        onChange={(e) => setOrganisationOrCity(e.target.value)}
                        placeholder={
                          kind === "artist"
                            ? "e.g. Bengaluru / Delhi"
                            : "e.g. Civic Body / Studio / Company"
                        }
                        className="editorial-input mt-2 w-full rounded-lg px-4 py-3 text-sm"
                      />
                    </div>
                  </div>

                  {kind === "commission" ? (
                    <>
                      <div className="mt-7">
                        <span className="block text-xs font-semibold tracking-wider text-ink uppercase">
                          Project Focus
                        </span>
                        <div className="mt-3 flex flex-wrap gap-2.5">
                          {COMMISSION_TYPES.map((type) => {
                            const selected = commissionType === type;
                            return (
                              <button
                                key={type}
                                type="button"
                                onClick={() => setCommissionType(type)}
                                aria-pressed={selected}
                                className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                                  selected
                                    ? "border-[#1D252D] bg-[#1D252D] text-white"
                                    : "border-[#6C7A89]/25 bg-white text-ink-muted hover:border-[#6C7A89] hover:text-ink"
                                }`}
                              >
                                {type}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="mt-7">
                        <span className="block text-xs font-semibold tracking-wider text-ink uppercase">
                          Collaborator Type
                        </span>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {ORGANISATION_TYPES.map((org) => {
                            const selected = organisationType === org;
                            return (
                              <button
                                key={org}
                                type="button"
                                onClick={() => setOrganisationType(org)}
                                aria-pressed={selected}
                                className={`rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors ${
                                  selected
                                    ? "border-[#6C7A89] bg-[#6C7A89] text-white"
                                    : "border-[#6C7A89]/20 bg-[#F8FAFC] text-ink-muted hover:border-[#6C7A89]/50 hover:text-ink"
                                }`}
                              >
                                {org}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="mt-7">
                      <span className="block text-xs font-semibold tracking-wider text-ink uppercase">
                        Primary Practice
                      </span>
                      <div className="mt-3 flex flex-wrap gap-2.5">
                        {ARTIST_DISCIPLINES.map((discipline) => {
                          const selected = artistDiscipline === discipline;
                          return (
                            <button
                              key={discipline}
                              type="button"
                              onClick={() => setArtistDiscipline(discipline)}
                              aria-pressed={selected}
                              className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                                selected
                                  ? "border-[#1D252D] bg-[#1D252D] text-white"
                                  : "border-[#6C7A89]/25 bg-white text-ink-muted hover:border-[#6C7A89] hover:text-ink"
                              }`}
                            >
                              {discipline}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  <div className="mt-7">
                    <label
                      htmlFor="portfolioOrRefUrl"
                      className="block text-xs font-semibold tracking-wider text-ink uppercase"
                    >
                      {kind === "artist"
                        ? "Portfolio or Website Link (Optional)"
                        : "Site / Reference Link (Optional)"}
                    </label>
                    <input
                      id="portfolioOrRefUrl"
                      name="portfolioOrRefUrl"
                      type="url"
                      value={portfolioOrRefUrl}
                      onChange={(e) => setPortfolioOrRefUrl(e.target.value)}
                      placeholder="https://example.com"
                      className="editorial-input mt-2 w-full rounded-lg px-4 py-3 text-sm"
                    />
                  </div>

                  <div className="mt-7">
                    <label
                      htmlFor="details"
                      className="block text-xs font-semibold tracking-wider text-ink uppercase"
                    >
                      {kind === "artist"
                        ? "Practice & Medium Details *"
                        : "Project Vision & Scope *"}
                    </label>
                    <textarea
                      id="details"
                      name="details"
                      rows={4}
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder={
                        kind === "artist"
                          ? "Describe your medium, past public/institutional projects, and artistic focus..."
                          : "Tell us about the space, project timeline, goals, or collaboration you have in mind..."
                      }
                      className="editorial-input mt-2 w-full resize-y rounded-lg px-4 py-3 text-sm"
                    />
                    {errors.details && (
                      <p className="mt-1.5 text-xs font-medium text-[#C94436]">
                        {errors.details}
                      </p>
                    )}
                  </div>

                  <div className="mt-8 flex flex-col gap-3 border-t border-[#6C7A89]/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <span className="text-xs text-ink-muted">
                      Fields marked * are required.
                    </span>

                    <button
                      type="submit"
                      className="btn-elegant-dark inline-flex items-center justify-center gap-2 rounded-full px-8 py-3.5 text-xs font-semibold tracking-wider uppercase"
                    >
                      <span>
                        {kind === "artist"
                          ? "Submit Application"
                          : "Submit Enquiry"}
                      </span>
                      <Send className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </form>
              )}
            </ParallaxReveal>

            {/* Locally Saved Submissions */}
            {savedEnquiries.length > 0 && (
              <section className="editorial-panel mt-8 rounded-2xl p-7">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h2 className="font-display text-xl font-semibold text-ink">
                      Recent Submissions
                    </h2>
                    <p className="text-xs text-ink-muted">
                      Saved locally in your browser for reference.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleClearSaved}
                    className="btn-elegant-outline inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Clear</span>
                  </button>
                </div>

                <div className="mt-5 flex flex-col gap-3">
                  {savedEnquiries.map((item) => (
                    <div
                      key={item.id}
                      className="editorial-ivory flex flex-col justify-between gap-3 rounded-xl p-4 sm:flex-row sm:items-center"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-xs font-semibold text-slate-brand">
                            {item.id}
                          </span>
                          <span className="text-xs font-semibold text-ink">
                            {item.primarySelection}
                          </span>
                          <span className="text-xs text-ink-muted">
                            • {item.createdAt}
                          </span>
                        </div>
                        <p className="mt-1 line-clamp-1 text-xs text-ink-muted">
                          {item.organisationOrCity
                            ? `${item.organisationOrCity} — `
                            : ""}
                          {item.details}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSubmittedTicket(item)}
                        className="btn-elegant-outline shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold"
                      >
                        View Ticket
                      </button>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Right Slate Blue Sidebar */}
          <ParallaxLayer speed={0.04} className="lg:col-span-4">
            <aside className="flex flex-col gap-6">
              <div className="editorial-slate rounded-2xl p-8">
                <span className="text-xs font-semibold tracking-[0.2em] text-white/75 uppercase">
                  Skyveriya LLP
                </span>
                <h2 className="font-display mt-2 text-2xl font-semibold text-white">
                  Let&apos;s Start a Conversation.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-white/85">
                  We manage every stage of an art project—from the first idea to
                  the finished work—across India.
                </p>

                <div className="mt-7 flex flex-col gap-4">
                  {[
                    {
                      step: "01",
                      title: "Concept & Alignment",
                      desc: "We align on site context, community goals, and creative direction.",
                    },
                    {
                      step: "02",
                      title: "Artist Curation",
                      desc: "Matching public and institutional briefs with vetted practitioners.",
                    },
                    {
                      step: "03",
                      title: "Execution & Delivery",
                      desc: "End-to-end production and professional agreements through completion.",
                    },
                  ].map((item) => (
                    <div
                      key={item.step}
                      className="border-t border-white/20 pt-4"
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-display text-lg font-semibold italic text-white/75">
                          {item.step}
                        </span>
                        <span className="text-sm font-semibold text-white">
                          {item.title}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-white/80">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-col gap-2.5 border-t border-white/20 pt-5 text-xs text-white/90">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>A creative enterprise · India</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="h-3.5 w-3.5" />
                    <a
                      href="mailto:info@skyveriya.com"
                      className="underline decoration-white/50 underline-offset-4 hover:decoration-white"
                    >
                      info@skyveriya.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="editorial-panel rounded-2xl p-6">
                <h3 className="font-display text-xl font-semibold text-ink">
                  Skyveriya Initiatives
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                  Explore our dedicated platforms across services, applied
                  education, and cultural research.
                </p>
                <div className="mt-4 flex flex-col gap-2.5">
                  <Link
                    href="/artxoon"
                    className="btn-elegant-outline rounded-full px-4 py-2 text-center text-xs font-semibold"
                  >
                    ArtXoon →
                  </Link>
                  <Link
                    href="/taksh"
                    className="btn-elegant-outline rounded-full px-4 py-2 text-center text-xs font-semibold"
                  >
                    TAKSH: School of Applied Studies →
                  </Link>
                  <Link
                    href="/abc-foundation"
                    className="btn-elegant-outline rounded-full px-4 py-2 text-center text-xs font-semibold"
                  >
                    Art Beyond Contemporary Foundation →
                  </Link>
                </div>
              </div>
            </aside>
          </ParallaxLayer>
        </div>
      </div>
    </div>
  );
}
