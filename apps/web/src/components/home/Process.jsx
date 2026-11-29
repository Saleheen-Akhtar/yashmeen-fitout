import { resolveMediaUrl, mediaFallback } from "../../lib/media";
import useWebsiteContent from "../../hooks/useWebsiteContent";

export default function Process() {
  const { content } = useWebsiteContent();
  const steps = content?.processSteps || [];

  const openEnquiry = () => {
    window.dispatchEvent(new CustomEvent("open-questionnaire"));
  };

  return (
    <section className="process-editorial-section wrap" id="process" aria-label="Our Delivery Process">
      {/* Symmetrical Top Intro Row */}
      <div className="process-intro-row">
        <div className="process-intro-copy">
          <span className="eyebrow">{content.process.eyebrow}</span>
          <h2 className="process-display-statement">
            {content.process.headline}
          </h2>

          <div className="process-narrative-copy">
            <p style={{ marginBottom: "1.25rem" }}>
              {content.process.paragraph1}
            </p>
            <p>
              {content.process.paragraph2}
            </p>
          </div>

          <div style={{ marginTop: "2rem" }}>
            <button
              type="button"
              onClick={openEnquiry}
              className="btn-pill btn-pill-dark"
            >
              <span>{content.process.ctaText}</span>
              <span className="g-circle" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="process-intro-photo">
          <div className="process-photo-wrap">
            <img
              src={resolveMediaUrl(content.process.image)}
              onError={mediaFallback}
              alt={content.process.imageAlt}
              loading="lazy"
            />
          </div>
        </div>
      </div>

      {/* 6-Stage Process Ledger Grid */}
      <div className="process-steps-grid">
        {steps.map((step, i) => (
          <div key={step.num || i} className="process-step-card process-accordion-item">
            <span className="process-step-num">{step.num || `(${String(i + 1).padStart(2, "0")})`}</span>
            <h3 className="process-step-title">{step.title}</h3>
            <p className="process-step-desc">{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
