import React, { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  AtSign,
  BadgeCheck,
  Building2,
  Check,
  CheckCircle2,
  CircleHelp,
  Clock3,
  Fingerprint,
  Linkedin,
  LoaderCircle,
  Mail,
  MoveUpRight,
  Phone,
  Search,
  ShieldCheck,
  Sparkles,
  UserRound,
  X,
} from "lucide-react";

const WEBHOOK_URL = import.meta.env.VITE_N8N_ENRICH_WEBHOOK_URL?.trim();

function Logo() {
  return (
    <a className="brand" href="#" aria-label="OpenReach home">
      <span className="brand-mark" aria-hidden="true">
        <span />
        <span />
        <span />
      </span>
      <span className="brand-name">openreach</span>
    </a>
  );
}

function Header() {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <Logo />
        <nav className="main-nav" aria-label="Main navigation">
          <a className="nav-link" href="#features">
            Platform
          </a>
          <a className="nav-link" href="#results">
            Preview
          </a>
        </nav>
        <div className="nav-actions">
          <a
            className="nav-cta nav-tracker"
            href="https://docs.google.com/spreadsheets/d/1jeXsd7U4dFpG1-hAhHVHiU2m-NjQXJC7UVoAW1ZX1uU/edit?gid=349773583#gid=349773583"
            target="_blank"
            rel="noopener noreferrer"
          >
            View Tracker
          </a>
          <a className="nav-cta" href="#enrich">
            Get started <MoveUpRight size={14} />
          </a>
        </div>
        <a className="help-link" href="mailto:hello@openreach.app" aria-label="Contact OpenReach">
          <CircleHelp size={16} strokeWidth={1.8} />
        </a>
      </div>
    </header>
  );
}

function Field({ id, label, icon: Icon, placeholder, type = "text", hint }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className="input-wrap">
        {Icon && <Icon className="field-icon" size={17} strokeWidth={1.8} />}
        <input id={id} name={id} type={type} placeholder={placeholder} />
      </div>
      {hint && <span className="field-hint">{hint}</span>}
    </div>
  );
}

function ProspectForm({ onSubmit, isLoading, progress, progressState }) {
  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    onSubmit({
      linkedinUrl: formData.get("linkedinUrl").trim(),
      fullName: formData.get("fullName").trim(),
      company: formData.get("company").trim(),
      companyDomain: formData.get("companyDomain").trim(),
    });
  }

  return (
    <form className="prospect-form" id="enrich" onSubmit={handleSubmit}>
      <div className="form-heading">
        <div>
          <span className="eyebrow">START WITH A PROFILE</span>
          <h2>Who do you want to reach?</h2>
        </div>
        <span className="required-note">
          <span className="required-star">*</span> Required
        </span>
      </div>

      <div className="field linkedin-field">
        <label htmlFor="linkedinUrl">
          LinkedIn profile URL <span className="required-star">*</span>
        </label>
        <div className="input-wrap">
          <Linkedin className="field-icon linkedin-icon" size={17} />
          <input
            id="linkedinUrl"
            name="linkedinUrl"
            type="url"
            placeholder="Paste a LinkedIn profile URL"
            autoComplete="url"
            required
            pattern="https?://(www\.)?linkedin\.com/.*"
            title="Enter a valid LinkedIn profile URL"
          />
        </div>
      </div>

      <div className="optional-heading">
        <span>Refine your search</span>
        <span className="optional-label">OPTIONAL</span>
      </div>
      <div className="optional-fields">
        <Field
          id="fullName"
          label="Full name"
          icon={UserRound}
          placeholder="Jane Doe"
        />
        <Field
          id="company"
          label="Company"
          icon={Building2}
          placeholder="Acme Inc."
        />
        <Field
          id="companyDomain"
          label="Company domain"
          icon={AtSign}
          placeholder="acme.com"
        />
      </div>

      <button className="primary-button" type="submit" disabled={isLoading}>
        {isLoading ? (
          <>
            <LoaderCircle className="spin" size={17} />
            Enriching prospect…
          </>
        ) : (
          <>
            <Sparkles size={17} />
            Enrich prospect
            <ArrowUpRight className="button-arrow" size={16} />
          </>
        )}
      </button>
      <EnrichmentProgress progress={progress} state={progressState} />
      <p className="privacy-note">
        <ShieldCheck size={14} />
        <span>Your prospect data is handled securely</span>
      </p>
    </form>
  );
}

function EnrichmentProgress({ progress, state }) {
  if (state === "idle") return null;

  let message = "Initializing enrichment...";
  if (state === "success") {
    message = "Webhook response received.";
  } else if (progress >= 95) {
    message = "Taking a little longer than expected...";
  } else if (progress >= 90) {
    message = "Finalizing enrichment results...";
  } else if (progress >= 75) {
    message = "Scoring and analyzing results...";
  } else if (progress >= 55) {
    message = "Verifying email candidates...";
  } else if (progress >= 35) {
    message = "Extracting profile information...";
  } else if (progress >= 15) {
    message = "Fetching LinkedIn profile...";
  }

  const displayedProgress = state === "success" ? 100 : Math.floor(progress);

  return (
    <div
      className={`enrichment-progress${state === "success" ? " progress-complete" : ""}`}
      role="status"
      aria-live="polite"
    >
      <div className="progress-heading">
        <span>{state === "success" ? "Response received" : "Enriching prospect..."}</span>
        <span>{displayedProgress}%</span>
      </div>
      <div
        className="enrichment-progress-track"
        role="progressbar"
        aria-label="Estimated enrichment progress"
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow={displayedProgress}
      >
        <span style={{ width: `${displayedProgress}%` }} />
      </div>
      <div className="progress-message">
        {state === "running" && <LoaderCircle className="spin" size={13} />}
        {state === "success" && <Check size={13} />}
        <span>{message}</span>
      </div>
    </div>
  );
}

const FEATURES = [
  {
    number: "01",
    icon: Mail,
    title: "Email discovery",
    description:
      "Find professional contact details associated with the person you want to reach.",
    accent: "feature-blue",
  },
  {
    number: "02",
    icon: Building2,
    title: "Company intelligence",
    description:
      "Build context around a prospect’s role, organization, and professional footprint.",
    accent: "feature-violet",
  },
  {
    number: "03",
    icon: Fingerprint,
    title: "Contact verification",
    description:
      "See source and verification details alongside every result, not hidden away.",
    accent: "feature-mint",
  },
];

function FeatureSection() {
  return (
    <section className="feature-section" id="features">
      <div className="section-heading">
        <div>
          <span className="eyebrow">A BETTER WAY TO REACH OUT</span>
          <h2>Know more before<br />you make the introduction.</h2>
        </div>
        <p>
          Less time searching. More confidence in every conversation. Everything you need to make
          your next move is in one place.
        </p>
      </div>
      <div className="feature-grid">
        {FEATURES.map(({ number, icon: Icon, title, description, accent }) => (
          <article className={`feature-card ${accent}`} key={title}>
            <div className="feature-topline">
              <span className="feature-icon"><Icon size={19} strokeWidth={1.7} /></span>
              <span className="feature-number">{number}</span>
            </div>
            <h3>{title}</h3>
            <p>{description}</p>
            <span className="feature-rule" />
          </article>
        ))}
      </div>
    </section>
  );
}

function StatusMessage({ status, onDismiss }) {
  if (!status) return null;

  const isSuccess = status.type === "success";
  return (
    <div className={`status-message status-${status.type}`} role="status">
      {isSuccess ? <Check size={17} /> : <X size={17} />}
      <span>{status.message}</span>
      <button
        className="dismiss-button"
        type="button"
        aria-label="Dismiss message"
        onClick={onDismiss}
      >
        <X size={16} />
      </button>
    </div>
  );
}

const RESULT_FIELDS = [
  { key: "name", label: "Full name", icon: UserRound },
  { key: "designation", label: "Designation", icon: BadgeCheck },
  { key: "company", label: "Company", icon: Building2 },
  { key: "professionalEmail", label: "Professional email", icon: Mail },
  { key: "phone", label: "Phone", icon: Phone },
  { key: "source", label: "Source", icon: Search },
];

function formatValue(value) {
  return value == null || value === "" ? "Not provided" : String(value);
}

function formatBoolean(value) {
  return typeof value === "boolean" ? (value ? "Yes" : "No") : "Not provided";
}

function CandidateDetail({ label, value }) {
  return (
    <div className="candidate-detail">
      <span>{label}</span>
      <strong className={value === "Not provided" ? "candidate-missing" : ""}>
        {value}
      </strong>
    </div>
  );
}

function UseEmailButton({ email }) {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  async function copyEmail() {
    setCopyError(false);
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopyError(true);
    }
  }

  return (
    <div className="use-email-wrap">
      <button
        className="use-email-button"
        type="button"
        onClick={copyEmail}
        disabled={copied}
      >
        <Check size={13} aria-hidden="true" />
        {copied ? "Email copied" : "Use this email"}
      </button>
      {copyError && (
        <span className="copy-email-error" role="alert">
          Could not access the clipboard. Copy the address manually.
        </span>
      )}
    </div>
  );
}

function VerificationBadge({ status }) {
  const value = typeof status === "string" && status.trim() ? status : "Not provided";
  const normalized = value.toLowerCase();
  const statusClass =
    normalized === "safe" || normalized === "invalid" || normalized === "unknown"
      ? `verification-${normalized}`
      : "verification-neutral";

  return <span className={`verification-status ${statusClass}`}>{value}</span>;
}

function ProviderResultsCard({ title, provider, kind }) {
  const candidates =
    provider && typeof provider === "object" && Array.isArray(provider.results)
      ? provider.results
      : [];

  return (
    <article className="provider-card">
      <div className="provider-card-header">
        <span className="eyebrow">PROVIDER</span>
        <h3>{title}</h3>
      </div>
      {candidates.length > 0 ? (
        <div className="candidate-list">
          {candidates.map((candidate, index) => {
            const item =
              candidate && typeof candidate === "object" ? candidate : {};
            const email = formatValue(item.email);
            const score =
              item.confidence_score == null
                ? "Not provided"
                : `${String(item.confidence_score)}/100`;
            const canUseEmail =
              kind === "apify" &&
              item.verification_status === "safe" &&
              item.is_safe_to_send === true &&
              item.is_deliverable === true &&
              typeof item.email === "string" &&
              item.email.trim() !== "";

            return (
              <div
                className="candidate"
                key={`${item.rank ?? "candidate"}-${item.email ?? ""}-${index}`}
              >
                <div className="candidate-heading">
                  <span className="candidate-rank">Rank {formatValue(item.rank)}</span>
                  <strong className={email === "Not provided" ? "candidate-missing" : ""}>
                    {email}
                  </strong>
                </div>
                <CandidateDetail label="Confidence" value={score} />
                <div className="candidate-detail">
                  <span>Verification</span>
                  <VerificationBadge status={item.verification_status} />
                </div>
                {kind === "reacher" ? (
                  <>
                    <CandidateDetail
                      label="Syntax valid"
                      value={formatBoolean(item.syntax_valid)}
                    />
                    <CandidateDetail
                      label="MX accepts mail"
                      value={formatBoolean(item.mx_accepts_mail)}
                    />
                    {item.smtp_error != null && item.smtp_error !== "" && (
                      <p className="smtp-limitation">
                        SMTP verification limitation: {String(item.smtp_error)} This does not
                        mean the address is invalid.
                      </p>
                    )}
                  </>
                ) : (
                  <>
                    <CandidateDetail
                      label="Safe to send"
                      value={formatBoolean(item.is_safe_to_send)}
                    />
                    <CandidateDetail
                      label="Deliverable"
                      value={formatBoolean(item.is_deliverable)}
                    />
                    <CandidateDetail
                      label="SMTP connection"
                      value={
                        typeof item.can_connect_smtp === "boolean"
                          ? item.can_connect_smtp
                            ? "Connected"
                            : "Not connected"
                          : "Not provided"
                      }
                    />
                    <CandidateDetail
                      label="Catch-all"
                      value={formatBoolean(item.is_catch_all)}
                    />
                    <CandidateDetail
                      label="Spamtrap"
                      value={formatBoolean(item.is_spamtrap)}
                    />
                    {canUseEmail && <UseEmailButton email={item.email} />}
                  </>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <p className="provider-empty">No results were returned by {title}.</p>
      )}
    </article>
  );
}

function ProviderResults({ result, sectionRef }) {
  const payload = result?.payload;

  return (
    <section
      className="provider-results"
      aria-labelledby="provider-results-title"
      ref={sectionRef}
    >
      <div className="provider-results-heading">
        <span className="eyebrow">ENRICHMENT RESULTS</span>
        <h2 id="provider-results-title">Enrichment results</h2>
      </div>
      <div className="provider-grid" aria-live="polite">
        <ProviderResultsCard
          title="Reacher"
          provider={payload?.reacher}
          kind="reacher"
        />
        <ProviderResultsCard
          title="Apify"
          provider={payload?.apify}
          kind="apify"
        />
      </div>
    </section>
  );
}

function parseWebhookPayload(responseText) {
  if (!responseText.trim()) {
    throw new Error("The enrichment service returned an empty response.");
  }

  let payload;
  try {
    payload = JSON.parse(responseText);
  } catch {
    throw new Error("The enrichment service returned a response that was not valid JSON.");
  }

  if (typeof payload === "string") {
    try {
      payload = JSON.parse(payload);
    } catch {
      throw new Error("The enrichment service returned text instead of a JSON object.");
    }
  }

  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    throw new Error("The enrichment service response must be a JSON object.");
  }

  return payload;
}

function ResultsPanel({ result, isLoading, hasSearched }) {
  const details = result ? normalizeResult(result.payload) : null;

  return (
    <section className="results-card" aria-labelledby="results-title">
      <div className="results-header">
        <div>
          <span className="eyebrow">ENRICHMENT PREVIEW</span>
          <h2 id="results-title">A clearer picture, at a glance.</h2>
        </div>
        {result && (
          <span className="verified-badge">
            <BadgeCheck size={14} />
            {details?.verificationStatus || "Response received"}
          </span>
        )}
      </div>
      <div className="results-content" aria-live="polite">
        {isLoading ? (
          <div className="empty-state">
            <span className="state-icon loading-icon">
              <LoaderCircle className="spin" size={23} />
            </span>
            <h3>Finding your prospect</h3>
            <p>We’re searching for the details you need. This usually takes a moment.</p>
            <div className="loading-track">
              <span />
            </div>
          </div>
        ) : result ? (
          <div className="result-list">
            {details && (
              <>
                {RESULT_FIELDS.map(({ key, label, icon: Icon }) => (
                  <div className="result-row" key={key}>
                    <span className="result-label">
                      <Icon size={16} strokeWidth={1.8} />
                      {label}
                    </span>
                    <span className={`result-value ${details[key] ? "" : "result-missing"}`}>
                      {details[key] || "Not provided"}
                    </span>
                  </div>
                ))}
                <div className="verification-row">
                  <span className="verification-icon">
                    <ShieldCheck size={17} />
                  </span>
                  <span>
                    <strong>Verification status</strong>
                    <small>
                      {details.verificationStatus || "Not provided by the enrichment service"}
                    </small>
                  </span>
                </div>
              </>
            )}
            <div className="response-payload">
              <span className="response-label">WEBHOOK RESPONSE</span>
              <pre>{result.text || "(empty response body)"}</pre>
            </div>
          </div>
        ) : (
          <div className="empty-state">
            <span className="state-icon">
              {hasSearched ? <Search size={22} /> : <UserRound size={22} />}
            </span>
            <h3>{hasSearched ? "No profile to show" : "Your next connection starts here"}</h3>
            <p>
              {hasSearched
                ? "Submit a LinkedIn profile to try again."
                : "Add a LinkedIn profile to reveal verified contact details and professional context."}
            </p>
            <div className="empty-state-foot">
              <Clock3 size={14} />
              <span>Results appear here</span>
            </div>
          </div>
        )}
      </div>
      <div className="results-footer">
        <ShieldCheck size={15} />
        <span>Transparent sourcing. Verified where available.</span>
      </div>
    </section>
  );
}

function normalizeResult(payload) {
  const item = Array.isArray(payload)
    ? payload[0]
    : payload?.data && typeof payload.data === "object"
      ? payload.data
      : payload;

  if (!item || typeof item !== "object" || Array.isArray(item)) return null;

  const normalized = {
    name: item.name ?? item.fullName ?? item.full_name,
    designation: item.designation ?? item.title ?? item.jobTitle ?? item.job_title,
    company: item.company ?? item.companyName ?? item.company_name,
    professionalEmail:
      item.professionalEmail ?? item.professional_email ?? item.email,
    phone: item.phone ?? item.phoneNumber ?? item.phone_number,
    source: item.source,
    verificationStatus:
      item.verificationStatus ?? item.verification_status ?? item.status,
  };

  return Object.values(normalized).some(
    (value) => value != null && String(value).trim(),
  )
    ? normalized
    : null;
}

function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [progressState, setProgressState] = useState("idle");
  const [result, setResult] = useState(null);
  const [status, setStatus] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);
  const providerResultsRef = useRef(null);

  useEffect(() => {
    if (progressState !== "running") return undefined;

    const startedAt = performance.now();
    const intervalId = window.setInterval(() => {
      const elapsed = performance.now() - startedAt;
      setProgress(Math.min(95, (elapsed / 60000) * 95));
    }, 100);

    return () => window.clearInterval(intervalId);
  }, [progressState]);

  async function enrichProspect(prospect) {
    setProgress(0);
    setProgressState("idle");
    setResult(null);
    setStatus(null);
    setHasSearched(true);

    if (!WEBHOOK_URL) {
      setStatus({
        type: "error",
        message:
          "Enrichment is not connected yet. Add VITE_N8N_ENRICH_WEBHOOK_URL to your environment.",
      });
      return;
    }

    let webhookUrl;
    try {
      webhookUrl = new URL(WEBHOOK_URL);
    } catch {
      setStatus({
        type: "error",
        message: "The configured enrichment webhook URL is invalid.",
      });
      return;
    }

    if (webhookUrl.protocol !== "https:" && webhookUrl.protocol !== "http:") {
      setStatus({
        type: "error",
        message: "The configured enrichment webhook URL must use HTTP or HTTPS.",
      });
      return;
    }

    setProgressState("running");
    setIsLoading(true);
    try {
      const response = await fetch(webhookUrl.href, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          linkedin_url: prospect.linkedinUrl,
          full_name: prospect.fullName,
          company: prospect.company,
          company_domain: prospect.companyDomain,
        }),
      });

      const responseText = await response.text();
      if (!response.ok) {
        const detail = responseText.trim().replace(/\s+/g, " ");
        const responseDetail = detail
          ? ` Response: ${detail.slice(0, 240)}${detail.length > 240 ? "…" : ""}`
          : "";
        const statusText = response.statusText ? ` ${response.statusText}` : "";
        throw new Error(
          `The enrichment service returned an error (${response.status}${statusText}).${responseDetail}`,
        );
      }

      const payload = parseWebhookPayload(responseText);
      setProgress(100);
      setProgressState("success");
      setResult({
        payload,
        text: JSON.stringify(payload, null, 2),
      });
      setStatus({
        type: "success",
        message: "Enrichment workflow triggered successfully. Processing may still be in progress.",
      });
      window.requestAnimationFrame(() => {
        providerResultsRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      });
    } catch (error) {
      setProgressState("idle");
      setStatus({
        type: "error",
        message:
          error instanceof TypeError
            ? "Could not reach the enrichment service. Check the webhook URL and try again."
            : error.message,
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="app-shell">
      <Header />
      <main>
        <section className="hero">
          <div className="hero-heading">
            <span className="hero-kicker">
              <span className="kicker-dot" />
              THE HUMAN SIDE OF PROSPECTING
            </span>
            <h1>
              Find people.
              <br />
              <span>Discover connections.</span>
            </h1>
            <div className="hero-bottom">
              <p>
                The context behind every great conversation. Find the right person, understand
                their world, and reach out with confidence.
              </p>
              <span className="hero-index">01 <span>/</span> 03</span>
            </div>
          </div>
          <div className="hero-form-wrap">
            <div className="hero-form-caption">
              <span className="caption-dot" />
              A little context goes a long way
            </div>
            <ProspectForm
              onSubmit={enrichProspect}
              isLoading={isLoading}
              progress={progress}
              progressState={progressState}
            />
            {result && (
              <ProviderResults result={result} sectionRef={providerResultsRef} />
            )}
          </div>
        </section>

        <StatusMessage status={status} onDismiss={() => setStatus(null)} />
        <FeatureSection />
        <section className="preview-section" id="results">
          <div className="preview-copy">
            <span className="eyebrow">MADE FOR MOMENTUM</span>
            <h2>Research less.<br /><span>Connect better.</span></h2>
            <p>
              Useful details, thoughtfully organized. Your results appear with source and
              verification context—so you can focus on the conversation.
            </p>
            <a className="text-link" href="#enrich">
              Enrich a prospect <MoveUpRight size={15} />
            </a>
            <div className="preview-stamp">
              <span><CheckCircle2 size={16} /></span>
              Built around real data, never guesswork
            </div>
          </div>
          <ResultsPanel result={result} isLoading={isLoading} hasSearched={hasSearched} />
        </section>
      </main>
      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-brand">
            <Logo />
            <p>Find the right people.<br />Make the right connections.</p>
          </div>
          <div className="footer-nav">
            <a href="#enrich">Enrichment</a>
            <a href="#features">Platform</a>
            <a href="mailto:hello@openreach.app">Contact</a>
          </div>
          <div className="footer-note">
            <span className="footer-status"><span /> Ready when you are</span>
            <span>© 2025 OpenReach</span>
          </div>
        </div>
        <div className="footer-bottom">
          <span>Prospecting, with a more human touch.</span>
          <span>Made for meaningful connections.</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
