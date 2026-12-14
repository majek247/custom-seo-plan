"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { FormEvent, ReactNode } from "react";

/** A complete, responsive page. Styles are scoped; Tailwind is not required.
 * Keep the existing public/images/freeseoplanimg.png asset.
 * onSubmitPlan takes precedence over submitEndpoint. The existing HubSpot endpoint is configured by default.
 */
export type SeoPlanRequest = {
  website: string;
  name: string;
  email: string;
  goal: string;
  targetMarket: string;
  source: "free-seo-plan";
};
export type FreeSeoPlanProps = {
  heroImageSrc?: string;
  logoSrc?: string;
  showNavigation?: boolean;
  showFooter?: boolean;
  caseStudyHref?: string;
  privacyHref?: string;
  contactHref?: string;
  auditHref?: string;
  submitEndpoint?: string;
  onSubmitPlan?: (request: SeoPlanRequest) => Promise<void>;
};

type IconName =
  | "briefcase"
  | "panels"
  | "arrow"
  | "check"
  | "search"
  | "document"
  | "people"
  | "shield"
  | "link"
  | "chart"
  | "pie"
  | "target"
  | "menu"
  | "close"
  | "chevron"
  | "layers";
function Icon({
  name,
  className = "",
}: {
  name: IconName;
  className?: string;
}) {
  const paths: Record<IconName, ReactNode> = {
  briefcase: (
    <>
      <rect x="3" y="7" width="18" height="14" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <path d="M3 12h18" />
      <path d="M10 11h4v3h-4z" />
    </>
  ),
  panels: (
    <>
      <rect x="4" y="3" width="7" height="18" rx="1.4" />
      <rect x="13" y="3" width="7" height="18" rx="1.4" />
      <path d="M7.5 7v3M16.5 7v3M7.5 14v3M16.5 14v3" />
    </>
  ),
    arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
    check: <path d="m5 12 4 4L19 6" />,
    search: (
      <>
        <circle cx="10.5" cy="10.5" r="6.5" />
        <path d="m16 16 4 4" />
      </>
    ),
    document: (
      <>
        <path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6M9 16h6" />
      </>
    ),
    people: (
      <>
        <circle cx="9" cy="8" r="3" />
        <path d="M3 21v-3a6 6 0 0 1 12 0v3M16 5a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 5v2" />
      </>
    ),
    shield: (
      <>
        <path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6z" />
        <path d="m8 12 3 3 5-6" />
      </>
    ),
    link: (
      <>
        <path d="m10 8 3-3a4 4 0 0 1 6 6l-3 3M14 16l-3 3a4 4 0 0 1-6-6l3-3M8 16l8-8" />
      </>
    ),
    chart: <path d="M4 3v18h17M8 17v-4M13 17V7M18 17v-7" />,

pie: (
  <>
    <path d="M12 3a9 9 0 1 0 9 9h-9z" />
    <path d="M14 3.3A9 9 0 0 1 20.7 10H14z" />
  </>
),
    target: (
      <>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1" />
      </>
    ),
    menu: <path d="M4 6h16M4 12h16M4 18h16" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    chevron: <path d="m6 9 6 6 6-6" />,
    layers: (
      <>
        <path d="m12 3 10 6-10 6L2 9zM2 13l10 6 10-6M2 17l10 6 10-6" />
      </>
    ),
  };
  return (
    <svg
      className={`sp-icon ${className}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}
function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="sp-eyebrow">{children}</p>;
}


const testimonials = [
  {
    quote:
      "Muiz delivered the best SEO report I’ve seen. It was thorough without being overwhelming, clear about what needed fixing, and gave us practical recommendations we could act on without another round of meetings.",
    name: "Savas Vedova",
    role: "Founder, Stormkit",
    image:
      "https://www.seo-growup.com/hs-fs/hubfs/savas.webp?width=92&height=92&name=savas.webp",
  },
  {
    quote:
      "I’ve been in growth roles for eight years, so I can usually spot a templated audit. This was different. GrowUp connected our organic performance, positioning and trial experience, then showed us exactly where we needed to improve.",
    name: "Allyson",
    role: "Founder, AI PM Platform",
    image: null,
  },
];


const faqs = [
  [
    "Are there any costs or commitments involved?",
    "No. GrowUp provides the research, recommendations and 90-day SEO plan at no cost. You can review the findings internally, use them to inform your existing strategy or discuss implementation with us. There’s no contract, minimum engagement or obligation to purchase additional services.",
  ],
  [
    "How does this differ from a full SEO audit?",
    "The free plan is an initial, opportunity-focused review, not a full diagnosis of your website. Our £1,500 SEO audit examines current performance, technical issues and existing search visibility in greater depth. If you need to understand why performance has stalled or validate a substantial investment, we recommend the audit.",
  ],
  [
    "How specific will the recommendations be to our business?",
    "We’ll assess your product, target customers, competitors and existing website content before developing the recommendations. That means identifying relevant search terms, specific pages worth creating or improving, and opportunities tied to your commercial goals rather than providing a generic keyword list or template.",
  ],
  [
    "What information will you need from our team?",
    "We’ll start with your company website, target market and primary growth objective. You won’t need to provide GA4, Search Console or CRM access for the initial plan. If additional context would materially improve the recommendations, we’ll explain what’s needed and why.",
  ],
  [
    "What is the expected delivery timeframe?",
    "We aim to deliver the completed plan within a week once we have the necessary information. This allows time to review your market, assess competing content and prioritise recommendations. We’ll confirm the expected delivery date when we acknowledge your request.",
  ],
  [
    "Will GrowUp walk us through the recommendations?",
    "Yes. We can arrange a walkthrough to explain the priorities, discuss the reasoning behind specific recommendations and answer questions from your marketing team. You’ll have an opportunity to clarify implementation requirements before deciding whether to handle execution internally or engage GrowUp.",
  ],
  [
    "What results should we expect within 90 days?",
    "The 90-day roadmap sets out recommended activities and measurement priorities, not guaranteed performance outcomes. Some improvements may generate early visibility or engagement signals, while qualified pipeline typically takes longer to assess. We’ll identify relevant metrics based on your buying process and sales cycle.",
  ],
];


function normaliseWebsite(input: string): string | null {
  try {
    const value = input.trim();
    const url = new URL(
      /^https?:\/\//i.test(value) ? value : `https://${value}`,
    );
    if (
      !/^https?:$/.test(url.protocol) ||
      !url.hostname.includes(".") ||
      url.username ||
      url.password ||
      /\s/.test(value)
    )
      return null;
    return url.href;
  } catch {
    return null;
  }
}


export default function FreeSeoPlan({
  heroImageSrc = "/images/freeseoplanimg.png",
  auditHref,
  caseStudyHref = "https://www.seo-growup.com/success-stories",
  privacyHref = "https://www.seo-growup.com/privacy-policy",
contactHref = "https://www.seo-growup.com/get-in-touch",
submitEndpoint = "https://api.hsforms.com/submissions/v3/integration/submit/146257714/70e7e803-78dc-4299-82b2-c2e52399e6be",
onSubmitPlan,

}: FreeSeoPlanProps) {
  const uid = useId().replace(/:/g, "");
  const contactRef = useRef<HTMLInputElement>(null);
  const websiteRef = useRef<HTMLInputElement>(null);
  const sendingRef = useRef(false);
  
const [activeTestimonial, setActiveTestimonial] = useState(0);

const changeTestimonial = (direction: number) => {
  setActiveTestimonial((current) =>
    (current + direction + testimonials.length) % testimonials.length
  );
};




  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [website, setWebsite] = useState("");
  const [heroError, setHeroError] = useState("");
  const [step, setStep] = useState<1 | 2>(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [goal, setGoal] = useState("More qualified demos");
  const [market, setMarket] = useState("");
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error" | "preview"
  >("idle");
  const [error, setError] = useState("");
  const [heroFailed, setHeroFailed] = useState(false);
  const configured = Boolean(onSubmitPlan || submitEndpoint);

  useEffect(() => {
    setHeroFailed(false);
  }, [heroImageSrc]);
  useEffect(() => {
    if (step === 2) contactRef.current?.focus({ preventScroll: true });
  }, [step]);

  function continueFromHero(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const valid = normaliseWebsite(website);
    if (status === "sending") return;
    if (status === "success") {
      document.getElementById("request-plan")?.scrollIntoView();
      return;
    }
    if (!valid) {
      setHeroError("Enter a valid company website, such as yourcompany.com.");
      return;
    }
    setHeroError("");
    setWebsite(valid);
    setStep(2);
    setStatus("idle");
    document
      .getElementById("request-plan")
      ?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
      });
    contactRef.current?.focus({ preventScroll: true });
  }
  async function submitRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sendingRef.current) return;
    const valid = normaliseWebsite(website);
    if (!valid) {
      setError("Enter a valid company website, such as yourcompany.com.");
      setStatus("error");
      setStep(1);
      websiteRef.current?.focus();
      return;
    }
    setWebsite(valid);
    setError("");
    if (step === 1) {
      setStep(2);
      setStatus("idle");
      return;
    }
    if (!name.trim()) {
      setError("Please enter your name.");
      setStatus("error");
      contactRef.current?.focus();
      return;
    }
    const request: SeoPlanRequest = {
      website: valid,
      name: name.trim(),
      email: email.trim(),
      goal,
      targetMarket: market.trim(),
      source: "free-seo-plan",
    };
    if (!configured) {
      setStatus("preview");
      return;
    }
    sendingRef.current = true;
    setStatus("sending");
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 20000);
    try {
      if (onSubmitPlan) await onSubmitPlan(request);
   
 
else {
  const hubspotPayload = {
    fields: [
      {
        objectTypeId: "0-1",
        name: "website",
        value: request.website,
      },
      {
        objectTypeId: "0-1",
        name: "firstname",
        value: request.name,
      },
      {
        objectTypeId: "0-1",
        name: "email",
        value: request.email,
      },
      {
        objectTypeId: "0-1",
        name: "main_growth_goal",
        value: request.goal,
      },
      {
        objectTypeId: "0-1",
        name: "message",
        value: request.targetMarket,
      },
    ],
    context: {
      pageUri: window.location.href,
      pageName: "GrowUp | Free B2B SaaS SEO Plan",
    },
  };

  const response = await fetch(submitEndpoint!, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(hubspotPayload),
    signal: controller.signal,
  });

  if (!response.ok) {
    throw new Error("HubSpot form submission failed");
  }
}



      // GA4 key event: fires only after a confirmed submission
      try {
        const gtag = (window as any).gtag;
        if (typeof gtag === "function") {
          gtag("event", "custom_seo_plan", {
            form_name: "free_seo_plan",
            growth_goal: request.goal,
            page_location: window.location.href,
          });
        }
      } catch {
        /* never let analytics break the form */
      }

      setStatus("success");
    } catch {
      setStatus("error");
      setError(
        "We couldn’t confirm your request. Please try again, or use the contact link below.",
      );
    } finally {
      window.clearTimeout(timer);
      sendingRef.current = false;
    }
  }

  return (
    <div className="sp-page">
      <style>{STYLES}</style>
      <a href="#seo-plan-content" className="sp-skip">Skip to content</a>
      <main id="seo-plan-content">
        <section className="sp-hero">
          <div className="sp-container sp-hero-grid">
            <div className="sp-hero-copy">
              <Eyebrow>Free B2B SaaS SEO plan</Eyebrow>
              <h1 className="sp-hero-title">
  <span className="sp-title-line">
    Know where to
  </span>

  <span className="sp-title-line sp-title-highlight">
    focus your SEO efforts

    <svg
      className="sp-title-curve"
      viewBox="0 0 600 24"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M8 17 Q300 1 592 18"
        stroke="#167273"
        strokeWidth="7"
        strokeLinecap="round"
      />
    </svg>
  </span>

  <span className="sp-title-line">
    over the next 90 days.
  </span>
</h1>
              <p className="sp-hero-description">A tailored mini SEO plan that shows what your buyers are searching for, what content to prioritise and how SEO could support pipeline growth.</p>
<form className="sp-hero-form" onSubmit={continueFromHero}>
                <label htmlFor={`${uid}-hero-website`}>
                  What’s your company’s website?
                </label>
                <div className="sp-hero-input-row">
                  <div className="sp-input-icon">
                    <Icon name="link" />
                    <input
                      id={`${uid}-hero-website`}
                      value={website}
                      onChange={(e) => {
                        setWebsite(e.target.value);
                        setHeroError("");
                      }}
                      placeholder="yourcompany.com"
                      autoComplete="url"
                      inputMode="url"
                      maxLength={2048}
                      required
                      aria-invalid={Boolean(heroError)}
                      aria-describedby={
                        heroError ? `${uid}-hero-error` : undefined
                      }
                    />
                  </div>
                  <button className="sp-button" type="submit" disabled={status === "sending" || status === "success"}>
                    Build my free SEO plan <Icon name="arrow" />
                  </button>
                </div>
                {heroError && (
                  <p
                    id={`${uid}-hero-error`}
                    className="sp-error sp-error-dark"
                    role="alert"
                  >
                    {heroError}
                  </p>
                )}
                <p className="sp-micro">
                  <a
                    href="https://customseoplan.seo-growup.com/samples/thanksben"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sp-sample-link"
                  >
                    View a sample plan <Icon name="arrow" />
                  </a>
                  <span className="sp-micro-note">Free. No contract or obligation.</span>
                </p>
              </form>
  
            </div>
            <div className="sp-hero-art">
              {!heroFailed ? (
                <img
                  src={heroImageSrc}
                  width="1600"
                  height="1600"
                  fetchPriority="high"
                  alt="Example SEO plan showing buying intent, recommended pages and measurement priorities."
                  onError={() => setHeroFailed(true)}
                />
              ) : (
                <div className="sp-hero-fallback">
                  <span className="sp-tag">Example plan</span>
                  <h2>Your next 90 days of SEO</h2>
                  {[
                    "Capture buying intent",
                    "Build the right pages",
                    "Measure qualified demand",
                  ].map((text, i) => (
                    <div key={text}>
                      <b>0{i + 1}</b>
                      <strong>{text}</strong>
                      <Icon name="document" />
                    </div>
                  ))}
                  <p>Prioritised around your product and buyers</p>
                </div>
              )}
            </div>
          </div>
        </section>{/* RESULTS */}
        <section
          id="results"
          className="sp-proof"
          aria-label="Client programme results"
        >
          <div className="sp-container">
            <div className="sp-proof-grid">
              <p>
                Results from GrowUp
                <br />
                client programmes
              </p>
              <div>
                <strong>$4.7M</strong>
                <span>Content-influenced pipeline</span>
              </div>
              <div>
                <strong>60+</strong>
                <span>Monthly inbound leads</span>
              </div>
              <div>
                <strong>−38%</strong>
                <span>Customer acquisition cost</span>
              </div>
              <a 
                className="sp-text-link" 
                href={caseStudyHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                See success stories <Icon name="arrow" />
              </a>
            </div>
   
          </div>
        </section>
        



<section id="whats-inside" className="sp-section sp-fit">
  <div className="sp-container">

    <header className="sp-fit-intro">
      <Eyebrow>Who the plan is for</Eyebrow>

      <h2>
   For B2B SaaS marketing teams that need clearer SEO 
        <br className="sp-fit-break" />
priorities before committing more time and budget.
      </h2>

    </header>

    <div className="sp-fit-cards">

      {[
        {
          icon: "briefcase" as const,
          category: "Quarterly planning",
          title:
            "You’re deciding where to allocate next quarter’s SEO budget.",
          description:
            "Get an initial view of the search opportunities worth exploring before committing resources to new content.",
          outcome: "Prioritising investment",
        },
        {
          icon: "people" as const,
          category: "Existing SEO programme",
          title:
            "You want a second opinion on your team’s SEO priorities.",
          description:
            "Identify opportunities your existing team or agency may not have considered, without disrupting your current strategy.",
          outcome: "Validating your direction",
        },
        {
          icon: "target" as const,
          category: "Early-stage growth",
          title:
            "You’re building your first SEO strategy.",
          description:
            "Identify relevant keywords and content opportunities around your product without having to develop an SEO strategy from scratch.",
          outcome: "Establishing initial SEO priorities",
        },
      ].map((item) => (
        <article
          className="sp-fit-card"
          key={item.category}
        >

          <div className="sp-fit-card-icon">
            <Icon name={item.icon} />
          </div>

          <span className="sp-fit-category">
            {item.category}
          </span>

          <h3>{item.title}</h3>

          <p className="sp-fit-description">
            {item.description}
          </p>

          <div className="sp-fit-card-footer">
            <span className="sp-fit-outcome-label">
              Particularly useful for
            </span>

            <div className="sp-fit-outcome">
              <Icon name="check" />
              <span>{item.outcome}</span>
            </div>
          </div>

        </article>
      ))}

    </div>

    <div className="sp-fit-sample">

      <div className="sp-fit-sample-icon">
        <Icon name="document" />
      </div>

      <div className="sp-fit-sample-copy">
        <strong>
          Want to assess the depth of the recommendations first?
        </strong>

        <p>
          Explore the sample plan before requesting your own.
        </p>
      </div>

      <a
        href="https://customseoplan.seo-growup.com/samples/thanksben"
        target="_blank"
        rel="noopener noreferrer"
        className="sp-fit-sample-link"
      >
        View a sample SEO plan
        <Icon name="arrow" />
      </a>

    </div>

  </div>
</section>


        <section id="sample-plan" className="sp-section sp-scope">
          <div className="sp-container sp-scope-grid">
            <div><Eyebrow>What to expect</Eyebrow><h2>Enough detail to inform your next SEO decisions.</h2></div>
            <div className="sp-scope-copy">
              <p>The free plan identifies relevant keywords, pages worth creating or improving, competitor opportunities and initial observations about your visibility in AI search.</p>
              <p>We bring these findings together into a proposed 90-day roadmap. More extensive research, technical investigation and performance analysis are reserved for our full SEO audit.</p>
              <a className="sp-text-link" href="https://customseoplan.seo-growup.com/samples/thanksben" target="_blank" rel="noopener noreferrer">Read a sample SEO plan <Icon name="arrow" /></a>
            </div>
          </div>
        </section>
        <section className="sp-section sp-testimonials" aria-label="Client feedback on GrowUp’s SEO work">
          <div className="sp-container">
            <Eyebrow>Client feedback on our SEO work</Eyebrow>
<div
  className="sp-testimonial-slider"
  aria-label="Client testimonials"
>
  <div className="sp-testimonial-card">
    <div
      key={activeTestimonial}
      className="sp-testimonial-content"
      aria-live="polite"
      aria-atomic="true"
    >
      <span
        className="sp-testimonial-quote-mark"
        aria-hidden="true"
      >
        “
      </span>

      <blockquote className="sp-testimonial-quote">
        {testimonials[activeTestimonial].quote}
      </blockquote>

      <div className="sp-testimonial-author">
        <div className="sp-testimonial-avatar">
          {testimonials[activeTestimonial].image ? (
            <img
              src={testimonials[activeTestimonial].image!}
              alt=""
              width="48"
              height="48"
            />
          ) : (
            <span aria-hidden="true">
              {testimonials[activeTestimonial].name
                .charAt(0)}
            </span>
          )}
        </div>

        <div className="sp-testimonial-author-info">
          <strong>
            {testimonials[activeTestimonial].name}
          </strong>
          <span>
            {testimonials[activeTestimonial].role}
          </span>
        </div>
      </div>
    </div>
  </div>

  <div
    className="sp-testimonial-navigation"
    aria-label="Testimonial controls"
  >
    <button
      type="button"
      className="sp-testimonial-arrow"
      onClick={() => changeTestimonial(-1)}
      aria-label="Previous testimonial"
    >
      <span aria-hidden="true">←</span>
    </button>

    <div className="sp-testimonial-dots">
      {testimonials.map((item, index) => (
        <button
          key={item.name}
          type="button"
          className={`sp-testimonial-dot ${
            activeTestimonial === index ? "active" : ""
          }`}
          onClick={() => setActiveTestimonial(index)}
          aria-label={`Show testimonial from ${item.name}`}
          aria-current={
            activeTestimonial === index ? "true" : undefined
          }
        />
      ))}
    </div>

    <button
      type="button"
      className="sp-testimonial-arrow"
      onClick={() => changeTestimonial(1)}
      aria-label="Next testimonial"
    >
      <span aria-hidden="true">→</span>
    </button>
  </div>
</div>

            
          </div>
        </section>



{/* =========================================
    FULL SEO AUDIT
========================================= */}

<section
  id="seo-audit"
  className="sp-section sp-audit-premium"
>
  <div className="sp-container">

    {/* Section introduction */}

    <header className="sp-audit-premium-intro">

      <Eyebrow>Beyond the free SEO plan</Eyebrow>

      <h2>
      Need a deeper understanding of how your SEO performance contributes to pipeline?</h2>

      <p>
Our full SEO audit goes further, examining your existing search performance, competitive position and website to establish what’s working, what’s underperforming and where changes could have the greatest commercial impact.
      </p>

    </header>


    <div className="sp-audit-premium-grid">

      {/* Audit pricing & scope */}

      <aside className="sp-audit-package">

        <span className="sp-audit-package-label">
          Comprehensive SEO audit
        </span>

        <div className="sp-audit-package-price">
          £1,500
        </div>

        <p className="sp-audit-package-term">
          One-off engagement
        </p>

        <div className="sp-audit-package-rule" />

        <span className="sp-audit-includes-label">
          What we investigate
        </span>

        <ul className="sp-audit-package-list">
          {[
           "Technical issues affecting crawling, indexing and search visibility.",
            "Commercial keywords your competitors rank for that you don’t.",
            "Content gaps across different stages of the buying journey.",
            "Opportunities to improve organic conversion and pipeline contribution.",
            "A prioritised action plan based on potential impact and implementation effort.",
          ].map((item) => (
            <li key={item}>
              <Icon name="check" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <a
          href="https://www.seo-growup.com/get-in-touch"
          className="sp-audit-package-button"
          target="_blank"
          rel="noopener noreferrer"
        >
    Discuss your SEO audit
<Icon name="arrow" />
</a>

<a
  href="https://drive.google.com/file/d/1PEyIYE5L28Sjzc8uaDJcejnB5olP8Rys/view"
  target="_blank"
  rel="noopener noreferrer"
  className="sp-audit-sample-link"
>
  View a sample audit
  <Icon name="arrow" />
</a>

      </aside>


      {/* Commercial scenarios */}

      <div className="sp-audit-scenarios">

        <span className="sp-audit-scenarios-label">
          When we’d recommend the audit
        </span>

        {[
          {
            icon: "chart" as const,
            title:
              "You need SEO to contribute more to your pipeline targets.",
            description:
              "We review your current organic leads, commercial keyword coverage and landing page performance to identify specific areas that could improve conversions.",
          },
          {
            icon: "search" as const,
            title:
              "Your organic traffic and leads have declined.",
            description:
              "We analyse historical search data, lost keyword rankings and declining pages to identify what changed and which issues need addressing first.",
          },
          {
            icon: "briefcase" as const,
            title:
              "You have a limited marketing budget and need to prioritise.",
            description:
              "We identify which technical fixes, content improvements and new pages warrant investment, based on your existing performance and available marketing resources.",
          },
        ].map((item) => (
          <article
            className="sp-audit-scenario"
            key={item.title}
          >

            <div className="sp-audit-scenario-icon">
              <Icon name={item.icon} />
            </div>

            <div className="sp-audit-scenario-copy">

              <h3>{item.title}</h3>

              <p>{item.description}</p>

            </div>

          </article>
        ))}

      </div>

    </div>


    {/* Reassurance & return to free plan */}

    <div className="sp-audit-premium-footer">

      <div className="sp-audit-footer-copy">

        <strong>
          Not ready for that level of investment?
        </strong>

        <p>
          Start with the free plan to explore your initial search opportunities before deciding whether a more comprehensive investigation is necessary.
        </p>

      </div>

      <a
        href="#request-plan"
        className="sp-audit-free-link"
      >
        Start with the free plan
        <Icon name="arrow" />
      </a>

    </div>

  </div>
</section>




{/* 10 — FAQ */}
<section
  id="faq"
  className="sp-section sp-faq-section"
  aria-labelledby={`${uid}-faq-heading`}
>
  <div className="sp-container sp-faq-layout">
    <header className="sp-faq-intro">
      <Eyebrow>Your questions, answered</Eyebrow>

      <h2 id={`${uid}-faq-heading`}>
        FAQs
      </h2>

      <p>
Exactly what we deliver, what we need from you, and the timeline for getting it done.
      </p>
    </header>

    <div className="sp-faqs">
      {faqs.map(([q, a], i) => (
        <div className="sp-faq" key={q}>
          <h3>
            <button
              type="button"
              id={`${uid}-question-${i}`}
              aria-expanded={openFaq === i}
              aria-controls={`${uid}-answer-${i}`}
              onClick={() => setOpenFaq(openFaq === i ? null : i)}
            >
              <span className="sp-faq-question-text">{q}</span>

              <span className="sp-faq-toggle" aria-hidden="true">
                <span />
                <span />
              </span>
            </button>
          </h3>

          <div
            id={`${uid}-answer-${i}`}
            role="region"
            aria-labelledby={`${uid}-question-${i}`}
            hidden={openFaq !== i}
          >
            <p>{a}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>
        
        <section id="request-plan" className="sp-section sp-dark sp-final">
          <div className="sp-container sp-final-grid">
           
           
           <div>
  <Eyebrow>Request your free plan</Eyebrow>
  <h2>Get a tailored SEO plan within a week.</h2>
  <p className="sp-lead">
    We’ll review your website, product and competitors, then put together a
    shortlist of recommended keywords, pages and priorities for the next 90
    days.
  </p>

</div>
            
            <div className="sp-request-card">
              {status === "success" ? (
                <div className="sp-success" role="status">
                  <span className="sp-icon-circle">
                    <Icon name="check" />
                  </span>
                  <h3>Your request is in.</h3>
                  <p>
                    Thanks, {name.trim()}. We’ve received your details for{" "}
                    {new URL(normaliseWebsite(website)!).hostname}.
                  </p>
                  <p>
                    GrowUp will follow up at <strong>{email}</strong> about your
                    SEO plan.
                  </p>
                  <a href={contactHref} className="sp-text-link">
                    Contact GrowUp <Icon name="arrow" />
                  </a>
                </div>
              ) : (
                <>
            <div className="sp-request-step-header">
  <div className="sp-request-step-label">
    <span className="sp-request-step-number" aria-hidden="true">
      {String(step).padStart(2, "0")}
    </span>

    <span className="sp-request-step-name">
      {step === 1 ? "Your company website" : "Your details & goals"}
    </span>
  </div>

  <div className="sp-request-step-status">
    <span>Step {step} of 2</span>

    <div className="sp-step-progress" aria-hidden="true">
      <span />
      <span className={step === 2 ? "sp-filled" : ""} />
    </div>
  </div>
</div>

<div className="sp-form-title">
  <h3>Build my free SEO plan</h3>
</div>
                  <form
                    onSubmit={submitRequest}
                    aria-label="Request your free SEO plan"
                  >
                    {step === 1 ? (
                      <>
                        <label htmlFor={`${uid}-website`}>
                          Company website
                        </label>
                        <input
                          ref={websiteRef}
                          id={`${uid}-website`}
                          value={website}
                          onChange={(e) => {
                            setWebsite(e.target.value);
                            setStatus("idle");
                          }}
                          placeholder="yourcompany.com"
                          required
                          autoComplete="url"
                          inputMode="url"
                          maxLength={2048}
                          aria-describedby={
                            status === "error" ? `${uid}-form-error` : undefined
                          }
                        />
                      </>
                    ) : (
                      <>
                        <div className="sp-website-summary">
                          <span>
                            <Icon name="link" />
                            {website}
                          </span>
                          <button
                            type="button"
                            disabled={status === "sending"}
                            onClick={() => {
                              setStep(1);
                              setStatus("idle");
                            }}
                          >
                            Edit
                          </button>
                        </div>
                        <label htmlFor={`${uid}-name`}>Your name</label>
                        <input
                          ref={contactRef}
                          id={`${uid}-name`}
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          required
                          autoComplete="name"
                          maxLength={120}
                          disabled={status === "sending"}
                        />
                        <label htmlFor={`${uid}-email`}>Work email</label>
                        <input
                          id={`${uid}-email`}
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@company.com"
                          required
                          autoComplete="email"
                          maxLength={254}
                          disabled={status === "sending"}
                        />
                        <label htmlFor={`${uid}-goal`}>Main growth goal</label>
                        <select
                          id={`${uid}-goal`}
                          value={goal}
                          onChange={(e) => setGoal(e.target.value)}
                          disabled={status === "sending"}
                        >
                          {[
                            "More qualified demos",
                            "More product trials",
                            "Reach new buyers or markets",
                            "Improve AI search visibility",
                            "Prioritise our next SEO investment",
                          ].map((option) => (
                            <option key={option}>{option}</option>
                          ))}
                        </select>
                      <label htmlFor={`${uid}-market`}>
  Additional context{" "}
</label>
                   
<textarea
  id={`${uid}-market`}
  value={market}
  onChange={(e) => setMarket(e.target.value)}
  placeholder="Anything specific you'd like us to consider in your SEO plan?"
  rows={4}
  maxLength={1000}
  disabled={status === "sending"}
  className="sp-context-textarea"
/>

                      </>
                    )}
                    {status === "error" && (
                      <p
                        className="sp-error"
                        id={`${uid}-form-error`}
                        role="alert"
                      >
                        {error} <a href={contactHref}>Contact GrowUp</a>
                      </p>
                    )}
                    {status === "preview" && (
                      <div className="sp-preview-message" role="status">
                        <b>Preview complete — nothing has been sent.</b>
                        <p>
                          This form is not connected yet. Use{" "}
                          <a href={contactHref}>Contact GrowUp</a> to make an
                          enquiry.
                        </p>
                      </div>
                    )}
                    <button
                      className="sp-button sp-submit"
                      type="submit"
                      disabled={status === "sending"}
                    >
                      {status === "sending"
                        ? "Sending your request…"
                        : step === 1
                          ? "Continue to my free plan"
                          : configured
                            ? "Build my free SEO plan"
                            : "Preview my request"}
                      {status !== "sending" && <Icon name="arrow" />}
                    </button>
                    {!configured && (
                      <p className="sp-preview-note">
                        Preview mode · Requests are not sent.
                      </p>
                    )}
                    <p className="sp-form-privacy">
                      We’ll use your details to respond to your request.{" "}
                      <a href={privacyHref}>Privacy policy</a>.
                    </p>
          
                  </form>
                </>
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap');
.sp-page{--sp-dark:#041a1c;--sp-accent:#167273;--sp-mint:#edf5f2;--sp-ink:#082c35;--sp-muted:#4c626a;--sp-line:#d4e4e0;--sp-soft:#d8efea;background:#fff;color:var(--sp-ink);font-family:Montserrat,Arial,sans-serif;font-size:15px;line-height:1.7;isolation:isolate}
.sp-page *{box-sizing:border-box}.sp-page :is(h1,h2,h3,p,blockquote){margin:0}.sp-page :is(button,input,select,textarea){font:inherit}.sp-page a{color:inherit;text-decoration:none}.sp-page button{cursor:pointer}.sp-page button:disabled{opacity:.6;cursor:not-allowed}.sp-page [hidden]{display:none!important}.sp-page :focus-visible{outline:3px solid #39aaa6;outline-offset:4px}.sp-page [id]{scroll-margin-top:100px}.sp-page svg{flex-shrink:0}.sp-container {
  width: min(1280px, calc(100% - 96px));
  margin-inline: auto;
}.sp-icon{width:20px;height:20px;display:inline-block;vertical-align:middle}.sp-page,
.sp-page :is(
  h1, h2, h3, h4, h5, h6,
  p, a, button, input, label,
  select, textarea, blockquote,
  strong, span
) {
  font-family: "Montserrat", -apple-system,
    BlinkMacSystemFont, "Segoe UI", sans-serif !important;
}

.sp-page h1 {
  font-size: clamp(36px, 3.2vw, 50px);
  font-weight: 800;
  letter-spacing: -0.045em;
  line-height: 1.16;
}

.sp-page .sp-hero h1.sp-hero-title {
  font-family: "Montserrat", sans-serif !important;
  font-size: clamp(36px, 3.2vw, 50px);
  font-weight: 800;
  letter-spacing: -0.045em;
  line-height: 1.16;
  color: #ffffff;
}

.sp-title-line {
  display: block;
}

.sp-title-highlight {
  position: relative;
  width: fit-content;
  margin-bottom: 10px;
}

.sp-title-curve {
  position: absolute;
  left: 0;
  bottom: -9px;
  width: 100%;
  height: 15px;
  pointer-events: none;
}

@media (max-width: 800px) {
  .sp-page .sp-hero h1.sp-hero-title {
    font-size: clamp(28px, 5.5vw, 42px);
    letter-spacing: -0.045em;
  }
}

@media (max-width: 480px) {
  .sp-page .sp-hero h1.sp-hero-title {
    font-size: clamp(25px, 7vw, 32px);
  }

  .sp-title-curve {
    height: 10px;
    bottom: -6px;
  }
}.sp-page h2{font-size:clamp(29px,3vw,44px);font-weight:800;letter-spacing:-.045em;line-height:1.18}.sp-page h3{font-size:19px;line-height:1.4;font-weight:700;letter-spacing:-.025em}.sp-eyebrow{font-size:11px!important;letter-spacing:.17em;text-transform:uppercase;font-weight:700;color:var(--sp-accent);margin-bottom:18px!important}.sp-lead{color:var(--sp-muted);margin-top:20px!important;max-width:700px}.sp-section{padding:82px 0}.sp-dark{background:var(--sp-dark);color:#fff}.sp-dark .sp-eyebrow,.sp-hero .sp-eyebrow{color:#86d4cd}.sp-dark .sp-lead{color:#c2dcda}.sp-button{display:inline-flex;align-items:center;justify-content:center;gap:12px;background:var(--sp-accent);color:white!important;border:1px solid var(--sp-accent);border-radius:5px;padding:14px 20px;min-height:52px;font-size:13px!important;font-weight:700!important;line-height:1.4;transition:background .18s ease}.sp-button:hover{background:#0b595b}.sp-text-link,.sp-sample-link{display:inline-flex;align-items:center;gap:9px;font-weight:700;font-size:13px;text-decoration:underline!important;text-underline-offset:4px}.sp-text-link{color:var(--sp-accent)!important}.sp-skip{position:absolute;left:16px;top:12px;transform:translateY(-200%);background:white;padding:10px;z-index:20}.sp-skip:focus{transform:none}
.sp-hero{background: #041a1c;color:#fff;padding:78px 0 86px;overflow:hidden}.sp-hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 40px;
  align-items: center;
}.sp-hero-description {
  font-size: 19px;
  font-weight: 400;
  line-height: 1.8;
  letter-spacing: -0.015em;
  color: #d3e5e2;
  margin-top: 30px !important;
  max-width: 510px;
}.sp-hero-form{margin-top:30px}.sp-hero-form label{display:block;font-size:13px;font-weight:700;margin-bottom:9px}.sp-hero-input-row{display:flex;gap:8px;align-items:stretch}.sp-input-icon{display:flex;align-items:center;gap:10px;background:#fff;color:var(--sp-accent);border:1px solid #d4e4e0;border-radius:5px;padding:0 14px;min-width:0;flex:1}.sp-input-icon input{width:100%;min-width:0;border:0;background:transparent;color:var(--sp-ink);height:52px;font-size:13px}.sp-input-icon input:focus{outline:none}.sp-input-icon:focus-within{outline:2px solid #86d4cd}.sp-micro{display:flex;gap:18px;flex-wrap:wrap;align-items:center;margin-top:14px!important;font-size:12px;color:#d3e5e2}.sp-micro-note{border-left:1px solid #548080;padding-left:18px}.sp-hero-art{min-width:0}.sp-hero-art img{display:block;width:100%;height:auto;object-fit:contain}.sp-hero-fallback{border:1px solid #376366;padding:32px;border-radius:10px;background:#0b383a}.sp-hero-fallback h2{font-size:25px;margin:18px 0}.sp-hero-fallback>div{display:flex;align-items:center;gap:12px;padding:12px 0;border-top:1px solid #376366}.sp-tag{font-size:11px;text-transform:uppercase;letter-spacing:.1em;color:#86d4cd}
.sp-proof{padding:31px 0;border-bottom:1px solid var(--sp-line)}.sp-proof-grid{display:grid;grid-template-columns:1.05fr 1fr 1fr 1fr .65fr;align-items:center;gap:20px}.sp-proof-grid>p{font-weight:700;line-height:1.4}.sp-proof-grid>div{border-left:1px solid var(--sp-line);padding-left:20px}.sp-proof-grid strong{display:block;color:var(--sp-accent);font-size:clamp(25px,3vw,39px);font-weight:800;line-height:1.15;letter-spacing:-.045em}.sp-proof-grid span{display:block;font-size:12px;line-height:1.5;margin-top:6px}
.sp-fit-list{margin-top:34px;border-top:1px solid var(--sp-line)}.sp-fit-row{display:grid;grid-template-columns:60px minmax(0,.9fr) minmax(0,1.35fr);gap:28px;padding:27px 0;border-bottom:1px solid var(--sp-line);align-items:start}.sp-index{font-size:18px;font-weight:800;color:var(--sp-accent);letter-spacing:-.025em}.sp-fit-row h3{border-left:1px solid var(--sp-line);padding-left:25px}.sp-fit-row p,.sp-audit-list p{color:var(--sp-muted)}.sp-scope{background:#041a1c;padding:52px 0}.sp-scope-grid{display:grid;grid-template-columns:1fr 1.5fr;gap:56px;align-items:center}.sp-scope-copy{border-left:1px solid #9bc5be;padding-left:40px}.sp-scope-copy p+p{margin-top:12px}.sp-scope-copy a{margin-top:18px}
.sp-page .sp-testimonials {
  padding: 120px 0;
  background: #ffffff;
}.sp-testimonial-slider{max-width:1100px}.sp-testimonial-content{position:relative;padding-left:64px}.sp-testimonial-quote-mark{position:absolute;left:0;top:-25px;font-size:108px;line-height:1;color:#8acac4;font-family:Georgia,serif}.sp-testimonial-quote{font-size:clamp(21px,2.6vw,34px);font-weight:700;line-height:1.38;letter-spacing:-.035em}.sp-testimonial-author{display:flex;align-items:center;gap:12px;margin-top:24px}.sp-testimonial-avatar{display:grid;place-items:center;width:48px;height:48px;border-radius:50%;overflow:hidden;background:var(--sp-mint);font-weight:700;color:var(--sp-accent)}.sp-testimonial-avatar img{width:100%;height:100%;object-fit:cover}.sp-testimonial-author-info{display:flex;flex-direction:column;font-size:13px}.sp-testimonial-author-info span{color:var(--sp-muted)}.sp-testimonial-navigation,.sp-testimonial-dots{display:flex;align-items:center;gap:10px}.sp-testimonial-navigation{margin-top:24px;padding-left:64px}.sp-testimonial-arrow{width:40px;height:40px;border-radius:50%;border:1px solid var(--sp-line);background:white;color:var(--sp-accent)}.sp-testimonial-arrow:hover{background:var(--sp-mint)}.sp-testimonial-dot{width:9px;height:9px;border:0;border-radius:50%;padding:0;background:#bed5d1}.sp-testimonial-dot.active{background:var(--sp-accent)}
.sp-audit{background:var(--sp-mint)}.sp-audit-grid{display:grid;grid-template-columns:1fr 1.1fr;gap:70px}.sp-audit-price{display:flex;align-items:baseline;gap:15px;margin:25px 0 14px}.sp-audit-price strong{font-size:40px;font-weight:800;color:var(--sp-accent);letter-spacing:-.05em}.sp-audit-price span{font-size:13px;font-weight:600}.sp-audit-list article{display:grid;grid-template-columns:42px 1fr;gap:15px;padding:22px 0;border-bottom:1px solid #cbded9}.sp-audit-list article:first-child{padding-top:0}.sp-audit-list p{margin-top:8px}
.sp-faq-layout{display:grid;grid-template-columns:.7fr 1.5fr;gap:60px}.sp-faq-intro>p:last-child{margin-top:16px;color:var(--sp-muted)}.sp-faq{border-bottom:1px solid var(--sp-line)}.sp-faq:first-child{border-top:1px solid var(--sp-line)}.sp-faq button{display:flex;align-items:center;justify-content:space-between;gap:20px;width:100%;text-align:left;background:none;border:0;padding:19px 0;color:var(--sp-ink);font-size:15px;font-weight:700}.sp-faq button[aria-expanded=true]{color:var(--sp-accent)}.sp-faq-toggle{position:relative;width:24px;height:24px;flex-shrink:0}.sp-faq-toggle span{position:absolute;top:11px;left:5px;width:14px;height:2px;background:var(--sp-accent)}.sp-faq-toggle span+span{transform:rotate(90deg)}.sp-faq button[aria-expanded=true] .sp-faq-toggle span+span{transform:none}.sp-faq [role=region] p{padding:0 30px 20px 0;color:var(--sp-muted);font-size:14px}
.sp-final-grid{display:grid;grid-template-columns:1fr 1fr;gap:70px;align-items:start}.sp-final-note{margin-top:24px!important;color:#9ec8c3;font-size:13px}.sp-request-card{padding:32px;background:#0b3537;border:1px solid #315758;border-radius:8px;min-width:0}.sp-request-step-header,.sp-request-step-label{display:flex;align-items:center;justify-content:space-between;gap:12px}.sp-request-step-number{font-size:28px;color:#8fd9cf;line-height:1}.sp-request-step-name,.sp-request-step-status{font-size:11px;color:#c2dcda}.sp-step-progress{display:flex;gap:4px;margin-top:5px}.sp-step-progress span{height:3px;width:24px;background:#456969}.sp-step-progress span:first-child,.sp-step-progress .sp-filled{background:#8fd9cf}.sp-form-title{margin:24px 0 18px}.sp-request-card form label{display:block;font-size:13px;font-weight:600;margin:14px 0 6px}.sp-request-card :is(input,select,textarea){width:100%;border:1px solid #557b7b;border-radius:4px;padding:12px;background:#082b2d;color:#fff;font-size:14px}.sp-request-card input::placeholder,.sp-request-card textarea::placeholder{color:#9cb8b6}.sp-request-card textarea{resize:vertical}.sp-submit{width:100%;margin-top:18px}.sp-form-privacy,.sp-preview-note{font-size:11px;color:#b5cecc;margin-top:12px!important}.sp-form-privacy a,.sp-error a,.sp-preview-message a{text-decoration:underline}.sp-website-summary{display:flex;justify-content:space-between;align-items:center;gap:10px;overflow-wrap:anywhere;font-size:13px}.sp-website-summary button{background:transparent;border:0;color:#8fd9cf;text-decoration:underline}.sp-error{color:#ffd0cb;font-size:12px;margin-top:10px!important}.sp-preview-message{padding:12px;border:1px solid #557b7b;margin-top:12px}.sp-success p{margin-top:12px}.sp-success .sp-text-link{color:#8fd9cf!important;margin-top:15px}.sp-icon-circle{display:inline-grid;place-items:center;width:44px;height:44px;background:#167273;border-radius:50%;margin-bottom:16px}
@media(max-width:1100px){.sp-hero-input-row{flex-wrap:wrap}.sp-hero-input-row .sp-button{flex:1 0 auto}.sp-proof-grid{gap:14px}.sp-proof-grid>div{padding-left:14px}.sp-audit-grid,.sp-final-grid{gap:40px}}
@media(max-width:800px){.sp-container{width:calc(100% - 40px)}.sp-section{padding:56px 0}.sp-hero{padding:52px 0}.sp-hero-grid,.sp-scope-grid,.sp-audit-grid,.sp-faq-layout,.sp-final-grid{grid-template-columns:1fr;gap:30px}.sp-hero-art{max-width:480px;margin-inline:auto}.sp-proof-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:18px 10px}.sp-proof-grid>p,.sp-proof-grid>a{grid-column:1/-1}.sp-proof-grid>div{padding-left:10px}.sp-proof-grid>div:nth-child(2){border:0;padding-left:0}.sp-proof-grid span{font-size:11px}.sp-fit-row{grid-template-columns:38px 1fr;gap:10px 14px;padding:20px 0}.sp-fit-row h3{padding-left:0;border:0}.sp-fit-row p{grid-column:2}.sp-scope-copy{border-left:0;padding-left:0}.sp-testimonial-content{padding-left:36px}.sp-testimonial-quote-mark{font-size:65px;top:-10px}.sp-testimonial-navigation{padding-left:36px}.sp-request-card{padding:24px}.sp-micro-note{border:0;padding-left:0}}
@media(max-width:480px){.sp-hero-input-row{flex-direction:column}.sp-hero-input-row .sp-button{width:100%}.sp-page h1{font-size:36px}.sp-page h2{font-size:29px}.sp-micro{gap:8px;flex-direction:column;align-items:flex-start}.sp-proof-grid strong{font-size:26px}.sp-request-step-header{align-items:flex-start}.sp-request-step-label{align-items:flex-start}.sp-request-step-name{max-width:100px}}
@media(prefers-reduced-motion:reduce){.sp-page *{transition:none!important;scroll-behavior:auto!important}}

/* =========================================
   WHO THE FREE SEO PLAN IS FOR
========================================= */

.sp-page .sp-fit {
  padding: 96px 0;
  background: #ffffff;
}

/* Section introduction */

.sp-fit-intro {
  max-width: 1200px;
  margin-bottom: 42px;
}

.sp-page .sp-fit-intro h2 {
  font-family: "Montserrat", sans-serif !important;
  font-size: clamp(28px, 3vw, 42px);
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.045em;
  color: #082c35;
}

.sp-page .sp-fit-intro > p:not(.sp-eyebrow) {
  width: 100%;
  max-width: none;
  margin-top: 16px;
  font-size: 15px;
  line-height: 1.8;
  font-weight: 400;
  color: #011522;
}


/* Three-column editorial layout */

.sp-fit-cards {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
  align-items: stretch;
}


/* Individual cards */

.sp-fit-card {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 30px 27px 26px;
  background: #f8fbfa;
  border: 1px solid #dce8e4;
  border-radius: 8px;

  transition:
    background 220ms ease,
    border-color 220ms ease,
    transform 220ms ease,
    box-shadow 220ms ease;
}

@media (hover: hover) {
  .sp-fit-card:hover {
    transform: translateY(-4px);
    background: #ffffff;
    border-color: #9fc8c1;
    box-shadow: 0 12px 32px rgba(5, 43, 45, 0.055);
  }
}


/* Card icons */

.sp-fit-card-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  margin-bottom: 28px;
  border: 1px solid #d3e8e2;
  border-radius: 9px;
  background: #e7f2ee;
  color: #167273;
}

.sp-fit-card-icon .sp-icon {
  width: 23px;
  height: 23px;
  stroke-width: 1.5;
}


/* Category */

.sp-fit-category {
  display: block;
  margin-bottom: 13px;
  font-size: 10px;
  font-weight: 700;
  line-height: 1.5;
  letter-spacing: 0.105em;
  text-transform: uppercase;
  color: #167273;
}


/* Card heading */

.sp-page .sp-fit-card h3 {
  font-family: "Montserrat", sans-serif !important;
  font-size: clamp(18px, 1.6vw, 22px);
  font-weight: 750;
  line-height: 1.4;
  letter-spacing: -0.035em;
  color: #082c35;
  margin: 0 0 17px;
}


/* Card description */

.sp-page .sp-fit-description {
  font-family: "Montserrat", sans-serif !important;
  font-size: 14px;
  font-weight: 400;
  line-height: 1.85;
  color: #011522;
  margin: 0 0 30px;
}


/* Commercial outcome */

.sp-fit-card-footer {
  width: 100%;
  margin-top: auto;
  padding-top: 20px;
  border-top: 1px solid #dce8e4;
}

.sp-fit-outcome-label {
  display: block;
  margin-bottom: 8px;
  color: #607674;
  font-size: 11px;
  font-weight: 500;
}

.sp-fit-outcome {
  display: flex;
  align-items: center;
  gap: 9px;
  color: #126667;
  font-size: 13px;
  font-weight: 700;
}

.sp-fit-outcome .sp-icon {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
}


/* Sample report strip */

.sp-fit-sample {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-top: 30px;
  padding: 23px 0;
  border-top: 1px solid #dce8e4;
  border-bottom: 1px solid #dce8e4;
}

.sp-fit-sample-icon {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 46px;
  height: 46px;
  flex-shrink: 0;
  border: 1px solid #d4e4e0;
  border-radius: 7px;
  color: #167273;
}

.sp-fit-sample-icon .sp-icon {
  width: 22px;
  height: 22px;
}

.sp-fit-sample-copy {
  flex: 1;
}

.sp-fit-sample-copy strong {
  display: block;
  font-size: 14px;
  font-weight: 700;
  line-height: 1.5;
  color: #082c35;
}

.sp-page .sp-fit-sample-copy p {
  margin-top: 5px;
  color: #4c626a;
  font-size: 12px;
  line-height: 1.7;
}

.sp-page .sp-fit-sample-link {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
  color: #167273;
  font-size: 13px;
  font-weight: 700;
  text-decoration: underline;
  text-underline-offset: 5px;
}

.sp-fit-sample-link .sp-icon {
  width: 19px;
  transition: transform 180ms ease;
}

.sp-fit-sample-link:hover .sp-icon {
  transform: translateX(4px);
}


/* =========================================
   RESPONSIVE
========================================= */

@media (max-width: 1000px) {

  .sp-fit-cards {
    gap: 14px;
  }

  .sp-fit-card {
    padding: 24px 21px;
  }

  .sp-page .sp-fit-card h3 {
    font-size: 19px;
  }

  .sp-fit-category {
    font-size: 9px;
  }

}


@media (max-width: 800px) {

  .sp-page .sp-fit {
    padding: 64px 0;
  }

  .sp-fit-intro {
    margin-bottom: 30px;
  }

  .sp-fit-break {
    display: none;
  }

  .sp-fit-cards {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .sp-fit-card {
    padding: 28px;
  }

  .sp-fit-card-icon {
    margin-bottom: 22px;
  }

  .sp-page .sp-fit-card h3 {
    font-size: 22px;
  }

  .sp-fit-category {
    font-size: 10px;
  }

  .sp-fit-sample {
    flex-wrap: wrap;
    gap: 16px;
  }

  .sp-fit-sample-copy {
    flex-basis: calc(100% - 62px);
  }

  .sp-page .sp-fit-sample-link {
    margin-left: 62px;
  }

}


@media (max-width: 480px) {

  .sp-page .sp-fit {
    padding: 48px 0;
  }

  .sp-fit-card {
    padding: 24px;
  }

  .sp-page .sp-fit-card h3 {
    font-size: 20px;
  }

  .sp-page .sp-fit-intro > p:not(.sp-eyebrow) {
    font-size: 14px;
  }

  .sp-fit-sample-icon {
    display: none;
  }

  .sp-fit-sample-copy {
    flex-basis: 100%;
  }

  .sp-page .sp-fit-sample-link {
    margin-left: 0;
  }

}


@media (prefers-reduced-motion: reduce) {

  .sp-fit-card,
  .sp-fit-sample-link .sp-icon {
    transition: none;
  }

  .sp-fit-card:hover {
    transform: none;
  }

}

/* =========================================
   WHAT TO EXPECT — DARK SECTION
========================================= */

.sp-page .sp-scope {
  background: #041a1c;
  color: #ffffff;
}

/* Main heading */

.sp-page .sp-scope h2 {
  color: #ffffff !important;
}

/* Eyebrow */

.sp-page .sp-scope .sp-eyebrow {
  color: #86d4cd !important;
}

/* Body copy */

.sp-page .sp-scope p:not(.sp-eyebrow) {
  color: #ffffff !important;
}

/* Vertical divider */

.sp-page .sp-scope-copy {
  border-color: rgba(255, 255, 255, 0.16);
}

/* Sample report link */

.sp-page .sp-scope a {
  color: #86d4cd !important;
  text-decoration-color: #86d4cd;
  text-underline-offset: 5px;
}

.sp-page .sp-scope a:hover {
  color: #ffffff !important;
  text-decoration-color: #ffffff;
}

.sp-page .sp-scope a .sp-icon {
  color: inherit;
}

@media (max-width: 800px) {
  .sp-page .sp-testimonials {
    padding: 80px 0;
  }
}

@media (max-width: 480px) {
  .sp-page .sp-testimonials {
    padding: 60px 0;
  }
}


/* =========================================
   PREMIUM FULL SEO AUDIT SECTION
========================================= */

.sp-page .sp-audit-premium {
  background: #041a1c;
  color: #ffffff;
  padding: 100px 0;
}


/* Section introduction */

.sp-audit-premium-intro {
  width: 100%;
  margin-bottom: 44px;
}

.sp-page .sp-audit-premium .sp-eyebrow {
  color: #86d4cd !important;
}

.sp-page .sp-audit-premium-intro h2 {
  max-width: none;
  font-family: "Montserrat", sans-serif !important;
  font-size: clamp(30px, 3.2vw, 44px);
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.045em;
  color: #ffffff !important;
}

.sp-page .sp-audit-premium-intro > p:not(.sp-eyebrow) {
  max-width: 940px;
  margin-top: 20px;
  font-size: 15px;
  font-weight: 400;
  line-height: 1.85;
  color: #ffffff;
}


/* Main two-column layout */

.sp-audit-premium-grid {
  display: grid;
  grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
  gap: 64px;
  align-items: start;
}


/* =========================================
   AUDIT PRICING PANEL
========================================= */

.sp-audit-package {
  padding: 34px;
  background: transparent;
  border: 1px solid rgba(134, 212, 205, 0.14);
  border-radius: 10px;
  box-shadow: none;
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
}

.sp-audit-package-label {
  display: block;
  color: #86d4cd;
  font-size: 10px;
  font-weight: 700;
  line-height: 1.6;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.sp-audit-package-price {
  margin-top: 14px;
  font-family: "Montserrat", sans-serif !important;
  font-size: clamp(44px, 4vw, 58px);
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.055em;
  color: #ffffff;
}

.sp-page .sp-audit-package-term {
  margin-top: 8px;
  font-size: 13px;
  line-height: 1.6;
  color: #b8d2d0;
}

.sp-audit-package-rule {
  height: 1px;
  width: 100%;
  background: rgba(255, 255, 255, 0.13);
  margin: 26px 0;
}

.sp-audit-includes-label {
  display: block;
  font-size: 13px;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 20px;
}


/* Audit deliverables */

.sp-audit-package-list {
  display: flex;
  flex-direction: column;
  gap: 17px;
  list-style: none;
  padding: 0;
  margin: 0;
}

.sp-audit-package-list li {
  display: flex;
  align-items: flex-start;
  gap: 11px;
  font-size: 13px;
  font-weight: 400;
  line-height: 1.6;
  color: #ffffff;
}

.sp-audit-package-list .sp-icon {
  width: 17px;
  height: 17px;
  flex-shrink: 0;
  margin-top: 2px;
  color: #86d4cd;
}


/* Audit CTA */

.sp-page .sp-audit-package-button {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
  width: 100%;
  margin-top: 32px;
  padding: 17px 19px;
  background: #167273;
  border: 1px solid #268587;
  border-radius: 5px;
  color: #ffffff !important;
  font-size: 13px;
  font-weight: 700;
  line-height: 1.5;
  text-decoration: none;
  transition:
    background 200ms ease,
    border-color 200ms ease;
}

.sp-audit-package-button .sp-icon {
  width: 19px;
  height: 19px;
  flex-shrink: 0;
  transition: transform 200ms ease;
}

.sp-page .sp-audit-package-button:hover {
  background: #1d8586;
  border-color: #389798;
}

.sp-audit-package-button:hover .sp-icon {
  transform: translateX(3px);
}


/* =========================================
   COMMERCIAL SCENARIOS
========================================= */

.sp-audit-scenarios {
  padding-top: 6px;
}

.sp-audit-scenarios-label {
  display: block;
  padding-bottom: 23px;
  color: #86d4cd;
  font-size: 10px;
  font-weight: 700;
  line-height: 1.6;
  text-transform: uppercase;
  letter-spacing: 0.12em;
}

.sp-audit-scenario {
  display: grid;
  grid-template-columns: 46px minmax(0, 1fr);
  gap: 20px;
  padding: 28px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.14);
}

.sp-audit-scenario:first-of-type {
  padding-top: 4px;
}

.sp-audit-scenario:last-of-type {
  border-bottom: none;
  padding-bottom: 0;
}


/* Scenario icons */

.sp-audit-scenario-icon {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 46px;
  height: 46px;
  border: 1px solid rgba(134, 212, 205, 0.2);
  border-radius: 7px;
  background: rgba(134, 212, 205, 0.07);
  color: #86d4cd;
}

.sp-audit-scenario-icon .sp-icon {
  width: 23px;
  height: 23px;
  stroke-width: 1.5;
}


/* Scenario typography */

.sp-page .sp-audit-scenario-copy h3 {
  margin: 0 0 12px;
  font-family: "Montserrat", sans-serif !important;
  font-size: 20px;
  font-weight: 700;
  line-height: 1.45;
  letter-spacing: -0.025em;
  color: #ffffff !important;
}

.sp-page .sp-audit-scenario-copy p {
  margin: 0;
  color: #ffffff;
  font-size: 14px;
  font-weight: 400;
  line-height: 1.85;
}


/* =========================================
   RETURN TO THE FREE PLAN
========================================= */

.sp-audit-premium-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 40px;
  margin-top: 48px;
  padding-top: 30px;
  border-top: 1px solid rgba(255, 255, 255, 0.14);
}

.sp-audit-footer-copy {
  flex: 1;
  max-width: 770px;
}

.sp-audit-footer-copy strong {
  display: block;
  margin-bottom: 8px;
  font-size: 15px;
  font-weight: 700;
  color: #ffffff;
}

.sp-page .sp-audit-footer-copy p {
  font-size: 13px;
  line-height: 1.8;
  color: #d3e5e2;
}

.sp-page .sp-audit-free-link {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
  color: #86d4cd !important;
  font-size: 13px;
  font-weight: 700;
  text-decoration: underline;
  text-underline-offset: 5px;
  transition: color 200ms ease;
}

.sp-audit-free-link .sp-icon {
  width: 18px;
  height: 18px;
}

.sp-page .sp-audit-free-link:hover {
  color: #ffffff !important;
}

.sp-page .sp-audit-premium a:focus-visible {
  outline: 2px solid #86d4cd;
  outline-offset: 5px;
}


/* =========================================
   RESPONSIVE
========================================= */

@media (max-width: 1100px) {

  .sp-audit-premium-grid {
    gap: 36px;
  }

  .sp-audit-package {
    padding: 28px;
  }

  .sp-page .sp-audit-scenario-copy h3 {
    font-size: 18px;
  }

}


@media (max-width: 800px) {

  .sp-page .sp-audit-premium {
    padding: 72px 0;
  }

  .sp-audit-premium-intro {
    margin-bottom: 32px;
  }

  .sp-audit-premium-grid {
    grid-template-columns: 1fr;
    gap: 36px;
  }

  .sp-audit-scenarios {
    grid-row: 1;
  }

  .sp-audit-package {
    grid-row: 2;
    padding: 30px;
  }

  .sp-audit-premium-footer {
    flex-direction: column;
    align-items: flex-start;
    gap: 20px;
    margin-top: 36px;
  }

}


@media (max-width: 480px) {

  .sp-page .sp-audit-premium {
    padding: 56px 0;
  }

  .sp-audit-package {
    padding: 24px;
  }

  .sp-audit-scenario {
    grid-template-columns: 38px minmax(0, 1fr);
    gap: 14px;
    padding: 24px 0;
  }

  .sp-audit-scenario-icon {
    width: 38px;
    height: 38px;
  }

  .sp-audit-scenario-icon .sp-icon {
    width: 19px;
    height: 19px;
  }

  .sp-page .sp-audit-scenario-copy h3 {
    font-size: 17px;
  }

  .sp-page .sp-audit-scenario-copy p {
    font-size: 13px;
  }

}


@media (prefers-reduced-motion: reduce) {

  .sp-audit-package-button,
  .sp-audit-package-button .sp-icon,
  .sp-audit-free-link {
    transition: none;
  }

}

/* =========================================
   PREMIUM FAQ SECTION
========================================= */

.sp-page .sp-faq-section {
  padding: 110px 0;
  background: #ffffff;
}


/* Two-column layout */

.sp-page .sp-faq-layout {
  display: grid;
  grid-template-columns: minmax(0, 0.75fr) minmax(0, 1.6fr);
  gap: 64px;
  align-items: start;
}


/* FAQ eyebrow */

.sp-page .sp-faq-intro .sp-eyebrow {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: #167273;
  margin-bottom: 20px;
}


/* Main FAQ heading */

.sp-page .sp-faq-intro h2 {
  font-family: "Montserrat", sans-serif !important;
  font-size: clamp(42px, 4vw, 56px);
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.05em;
  color: #082c35;
}


/* Introduction description */

.sp-page .sp-faq-intro > p:not(.sp-eyebrow) {
  font-size: 16px;
  font-weight: 400;
  line-height: 1.85;
  color: #011522;
  margin-top: 20px;
  max-width: none;
}


/* Accordion rows */

.sp-page .sp-faq {
  border-bottom: 1px solid #dce5e3;
}

.sp-page .sp-faq:first-child {
  border-top: 1px solid #dce5e3;
}

.sp-page .sp-faq h3 {
  margin: 0;
}


/* Question typography */

.sp-page .sp-faq h3 button {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  width: 100%;
  padding: 25px 0;

  font-family: "Montserrat", sans-serif !important;
  font-size: 17px;
  font-weight: 700;
  line-height: 1.6;
  letter-spacing: -0.025em;
  text-align: left;
  color: #011522;

  background: transparent;
  border: none;
  cursor: pointer;
}

.sp-page .sp-faq h3 button[aria-expanded="true"] {
  color: #167273;
}

.sp-page .sp-faq h3 button:hover {
  color: #167273;
}


/* FAQ answer typography */

.sp-page .sp-faq p {
  font-family: "Montserrat", sans-serif !important;
  font-size: 15px;
  font-weight: 400;
  line-height: 1.9;
  letter-spacing: -0.005em;
  color: #011522;
  margin: 0;
}

.sp-page .sp-faq [role="region"] {
  padding: 0 28px 26px 0;
}


/* Plus and minus controls */

.sp-page .sp-faq-toggle {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  flex-shrink: 0;
  border-radius: 50%;
  background: #eaf4f1;
  color: #167273;
}

.sp-page .sp-faq-toggle span {
  position: absolute;
  width: 13px;
  height: 2px;
  background: currentColor;
  border-radius: 2px;
}

.sp-page .sp-faq-toggle span:nth-child(2) {
  transform: rotate(90deg);
}

.sp-page .sp-faq button[aria-expanded="true"]
.sp-faq-toggle span:nth-child(2) {
  transform: rotate(0deg);
}


/* Keyboard accessibility */

.sp-page .sp-faq button:focus-visible {
  outline: 2px solid #167273;
  outline-offset: 4px;
}


/* =========================================
   RESPONSIVE
========================================= */

@media (max-width: 1000px) {

  .sp-page .sp-faq-layout {
    gap: 40px;
  }

}

@media (max-width: 800px) {

  .sp-page .sp-faq-section {
    padding: 80px 0;
  }

  .sp-page .sp-faq-layout {
    grid-template-columns: 1fr;
    gap: 36px;
  }

  .sp-page .sp-faq-intro h2 {
    font-size: 42px;
  }

  .sp-page .sp-faq h3 button {
    font-size: 16px;
    padding: 23px 0;
  }

}

@media (max-width: 480px) {

  .sp-page .sp-faq-section {
    padding: 60px 0;
  }

  .sp-page .sp-faq-intro h2 {
    font-size: 36px;
  }

  .sp-page .sp-faq h3 button {
    font-size: 15px;
    padding: 20px 0;
  }

  .sp-page .sp-faq p {
    font-size: 14px;
    line-height: 1.85;
  }

}

/* =========================================
   CONSISTENT DARK BRAND BACKGROUNDS
========================================= */

.sp-page {
  --sp-dark: #041a1c;
}

.sp-page .sp-hero,
.sp-page .sp-dark,
.sp-page .sp-scope,
.sp-page .sp-audit-premium,
.sp-page .sp-final {
  background: #041a1c !important;
  color: #ffffff;
}

@media (max-width: 1100px) {
  .sp-page .sp-container {
    width: calc(100% - 64px);
  }
}

@media (max-width: 799px) {
  .sp-page .sp-container {
    width: calc(100% - 40px);
  }
}

.sp-page .sp-request-card {
  background: transparent !important;
  border: 1px solid rgba(134, 212, 205, 0.14) !important;
  border-radius: 10px !important;
  box-shadow: none !important;
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
}


.sp-page .sp-request-card input,
.sp-page .sp-request-card select,
.sp-page .sp-request-card textarea {
  background: transparent !important;
  border: 1px solid rgba(134, 212, 205, 0.16) !important;
  color: #ffffff !important;
  box-shadow: none !important;
}

.sp-page .sp-request-card input::placeholder,
.sp-page .sp-request-card textarea::placeholder {
  color: rgba(255, 255, 255, 0.48) !important;
}

.sp-page .sp-request-card label,
.sp-page .sp-request-card h3,
.sp-page .sp-request-card strong,
.sp-page .sp-request-card span,
.sp-page .sp-request-card p {
  color: #ffffff;
}
  
.sp-page .sp-audit-package-price {
  letter-spacing: -0.06em;
}

.sp-page .sp-audit-package-label,
.sp-page .sp-audit-includes-label {
  color: #86d4cd;
}

.sp-page .sp-audit-package-list li {
  color: rgba(255,255,255,0.9);
}

.sp-page .sp-audit-package-button {
  background: #167273;
  border: 1px solid rgba(134, 212, 205, 0.16);
}

.sp-page .sp-audit-package-button:hover {
  background: #167273;
}

.sp-page .sp-final {
  position: relative;
  padding-bottom: 88px;
}

.sp-page .sp-final::after {
  content: "";
  position: absolute;
  left: 50%;
  bottom: 0;
  transform: translateX(-50%);
  width: min(1280px, calc(100% - 96px));
  height: 1px;
  background: rgba(134, 212, 205, 0.14);
}

@media (max-width: 1100px) {
  .sp-page .sp-final::after {
    width: calc(100% - 64px);
  }
}

@media (max-width: 799px) {
  .sp-page .sp-final::after {
    width: calc(100% - 40px);
  }
}

.sp-page .sp-audit-package,
.sp-page .sp-request-card {
  position: relative;
}

.sp-page .sp-audit-package::before,
.sp-page .sp-request-card::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  border: 1px solid rgba(255,255,255,0.02);
}

/* AUDIT SAMPLE LINK */

.sp-page .sp-audit-sample-link {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  width: fit-content;
  margin: 20px auto 0;
  padding: 4px 0;

  background: transparent;
  font-family: "Montserrat", sans-serif;
  font-size: 13px;
  font-weight: 600;
  line-height: 1.5;
  color: #86d4cd !important;

  text-decoration: underline;
  text-underline-offset: 5px;
  text-decoration-thickness: 1px;
  transition: color 200ms ease;
}

.sp-audit-sample-link .sp-icon {
  width: 16px;
  height: 16px;
  transition: transform 200ms ease;
}

.sp-page .sp-audit-sample-link:hover {
  color: #ffffff !important;
}

.sp-audit-sample-link:hover .sp-icon {
  transform: translateX(4px);
}

@media (prefers-reduced-motion: reduce) {
  .sp-audit-sample-link,
  .sp-audit-sample-link .sp-icon {
    transition: none;
  }
}
`;

