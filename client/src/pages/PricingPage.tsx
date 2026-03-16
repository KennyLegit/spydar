import { useState } from "react";

type PlanFeature = { text: string; available: boolean };

type Plan = {
  id: string;
  name: string;
  monthlyPrice: number;
  yearlyMonthly: number;
  yearlyTotal: number;
  credits: string;
  featured?: boolean;
  buttonVariant: "ghost" | "accent" | "dark";
  buttonText: string;
  features: PlanFeature[];
};

const plans: Plan[] = [
  {
    id: "free",
    name: "FREE",
    monthlyPrice: 0,
    yearlyMonthly: 0,
    yearlyTotal: 0,
    credits: "100 credits/month",
    buttonVariant: "ghost",
    buttonText: "Current",
    features: [
      { text: "All scrapers (5 results per query)", available: true },
      { text: "CSV & JSON export (10 results max)", available: true },
      { text: "Bulk upload (10 rows max)", available: true },
      { text: "7-day history", available: true },
      { text: "No email validation", available: false },
      { text: "No scheduled scrapes", available: false },
    ],
  },
  {
    id: "starter",
    name: "STARTER",
    monthlyPrice: 9,
    yearlyMonthly: 7,
    yearlyTotal: 79,
    credits: "2,000 credits/month",
    buttonVariant: "ghost",
    buttonText: "Upgrade →",
    features: [
      { text: "50 results per query", available: true },
      { text: "CSV & JSON export (up to 2,000 rows)", available: true },
      { text: "Bulk CSV upload (up to 500 rows)", available: true },
      { text: "30-day history", available: true },
      { text: "300 email validations/month", available: true },
      { text: "No scheduled scrapes", available: false },
    ],
  },
  {
    id: "growth",
    name: "GROWTH",
    monthlyPrice: 29,
    yearlyMonthly: 23,
    yearlyTotal: 278,
    credits: "8,000 credits/month",
    featured: true,
    buttonVariant: "accent",
    buttonText: "Current Plan ✓",
    features: [
      { text: "200 results per query", available: true },
      { text: "Bulk CSV upload", available: true },
      { text: "Scheduled scrapes", available: true },
      { text: "Hashtag scraping", available: true },
      { text: "1,500 email validations/mo", available: true },
    ],
  },
  {
    id: "pro",
    name: "PRO",
    monthlyPrice: 59,
    yearlyMonthly: 47,
    yearlyTotal: 566,
    credits: "20,000 credits · 3 seats",
    buttonVariant: "dark",
    buttonText: "Upgrade →",
    features: [
      { text: "500 results per query", available: true },
      { text: "3 team seats", available: true },
      { text: "API access + webhooks", available: true },
      { text: "White-label exports", available: true },
      { text: "Dedicated Slack support", available: true },
    ],
  },
];

function PlanButton({
  variant,
  text,
  disabled,
}: {
  variant: "ghost" | "accent" | "dark";
  text: string;
  disabled?: boolean;
}) {
  const [hovered, setHovered] = useState(false);

  const base: React.CSSProperties = {
    width: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "7px 0",
    borderRadius: 6,
    fontSize: 11.5,
    fontWeight: 700,
    fontFamily: '"Cabinet Grotesk", sans-serif',
    cursor: disabled ? "default" : "pointer",
    transition: "all 0.12s",
    border: "none",
    marginBottom: 14,
  };

  if (variant === "ghost") {
    return (
      <button
        style={{
          ...base,
          background: hovered ? "#F4F3EF" : "transparent",
          border: "1px solid #E8E8E4",
          color: "#6B6870",
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {text}
      </button>
    );
  }
  if (variant === "accent") {
    return (
      <button
        disabled={disabled}
        style={{
          ...base,
          background: "#1A56DB",
          color: "#FFFFFF",
          cursor: "default",
        }}
      >
        {text}
      </button>
    );
  }
  return (
    <button
      style={{
        ...base,
        background: hovered ? "#1A56DB" : "#0F172A",
        color: "#FFFFFF",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {text}
    </button>
  );
}

function PricingCard({ plan, isYearly }: { plan: Plan; isYearly: boolean }) {
  const [hovered, setHovered] = useState(false);
  const displayPrice = isYearly ? plan.yearlyMonthly : plan.monthlyPrice;

  return (
    <div
      data-testid={`plan-card-${plan.id}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: plan.featured ? "#EEF3FF" : "#FFFFFF",
        border: `1px solid ${plan.featured ? "#1A56DB" : "#E8E8E4"}`,
        borderRadius: 10,
        padding: 18,
        position: "relative",
        transition: "all 0.15s",
        boxShadow: hovered ? "0 4px 20px rgba(0,0,0,0.07)" : "none",
        transform: hovered ? "translateY(-2px)" : "translateY(0)",
        fontFamily: '"Cabinet Grotesk", sans-serif',
      }}
    >
      {plan.featured && (
        <div
          data-testid="badge-popular"
          style={{
            position: "absolute",
            top: -9,
            left: "50%",
            transform: "translateX(-50%)",
            fontSize: 9,
            fontWeight: 800,
            background: "#1A56DB",
            color: "#FFFFFF",
            padding: "3px 10px",
            borderRadius: 8,
            whiteSpace: "nowrap",
            fontFamily: '"Cabinet Grotesk", sans-serif',
          }}
        >
          Most Popular
        </div>
      )}

      {/* Plan name */}
      <div
        style={{
          fontSize: 10,
          fontWeight: 800,
          textTransform: "uppercase",
          letterSpacing: "0.8px",
          color: "#A8A6AE",
          marginBottom: 7,
        }}
      >
        {plan.name}
      </div>

      {/* Price */}
      <div style={{ marginBottom: 2 }}>
        <span
          style={{
            fontFamily: '"DM Mono", monospace',
            fontSize: 26,
            fontWeight: 500,
            color: "#18171A",
            letterSpacing: "-1px",
          }}
        >
          ${displayPrice}
        </span>
        <span
          style={{
            fontFamily: '"Cabinet Grotesk", sans-serif',
            fontSize: 13,
            color: "#A8A6AE",
            fontWeight: 400,
          }}
        >
          /mo
        </span>
      </div>

      {/* Yearly note */}
      {isYearly && plan.yearlyTotal > 0 && (
        <div
          style={{
            fontSize: 10,
            color: "#6B6870",
            marginBottom: 2,
            fontFamily: '"DM Mono", monospace',
          }}
        >
          billed ${plan.yearlyTotal}/year
        </div>
      )}

      {/* Credits */}
      <div style={{ fontSize: 11, color: "#A8A6AE", marginBottom: 14 }}>
        {plan.credits}
      </div>

      {/* CTA button */}
      <PlanButton
        variant={plan.buttonVariant}
        text={plan.buttonText}
        disabled={plan.featured}
      />

      {/* Divider */}
      <div style={{ height: 1, background: "#E8E8E4", margin: "12px 0" }} />

      {/* Features */}
      <div>
        {plan.features.map((f, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              gap: 5,
              fontSize: 11.5,
              color: f.available ? "#6B6870" : "#A8A6AE",
              marginBottom: 6,
              lineHeight: 1.4,
            }}
          >
            <span
              style={{
                color: f.available ? "#1A56DB" : "#A8A6AE",
                fontWeight: 800,
                fontSize: 11,
                flexShrink: 0,
                marginTop: 1,
              }}
            >
              {f.available ? "✓" : "–"}
            </span>
            {f.text}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function PricingPage() {
  const [isYearly, setIsYearly] = useState(false);
  const [invoiceHovered, setInvoiceHovered] = useState(false);
  const [cancelHovered, setCancelHovered] = useState(false);

  return (
    <div
      data-testid="page-pricing"
      style={{
        flex: 1,
        overflowY: "auto",
        padding: "28px 36px",
        background: "#FAFAF8",
        fontFamily: '"Cabinet Grotesk", sans-serif',
      }}
    >
      {/* PAGE HEADER */}
      <div style={{ marginBottom: 22 }}>
        <h2
          style={{
            fontFamily: '"Cabinet Grotesk", sans-serif',
            fontSize: 19,
            fontWeight: 800,
            letterSpacing: "-0.3px",
            color: "#18171A",
            marginBottom: 4,
          }}
        >
          Plans & Billing
        </h2>
        <p style={{ fontSize: 12.5, color: "#6B6870", margin: 0 }}>
          You're on Growth. Upgrade anytime, cancel anytime, no questions asked.
        </p>
      </div>

      {/* BILLING TOGGLE */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 9,
          marginBottom: 24,
        }}
      >
        <span
          onClick={() => setIsYearly(false)}
          style={{
            fontSize: 12.5,
            fontWeight: isYearly ? 500 : 700,
            color: isYearly ? "#6B6870" : "#18171A",
            transition: "all 0.15s",
            cursor: "pointer",
          }}
        >
          Monthly
        </span>

        {/* Toggle switch */}
        <div
          data-testid="toggle-billing"
          onClick={() => setIsYearly((v) => !v)}
          style={{
            width: 36,
            height: 20,
            background: isYearly ? "#1A56DB" : "#D4D3CE",
            borderRadius: 10,
            position: "relative",
            cursor: "pointer",
            transition: "background 0.2s",
          }}
        >
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: "50%",
              background: "#FFFFFF",
              position: "absolute",
              top: 3,
              left: 3,
              transform: isYearly ? "translateX(16px)" : "translateX(0)",
              transition: "transform 0.2s",
              boxShadow: "0 1px 3px rgba(0,0,0,0.15)",
            }}
          />
        </div>

        <span
          onClick={() => setIsYearly(true)}
          style={{
            fontSize: 12.5,
            fontWeight: isYearly ? 700 : 500,
            color: isYearly ? "#18171A" : "#6B6870",
            transition: "all 0.15s",
            cursor: "pointer",
          }}
        >
          Yearly
        </span>

        {/* Save 20% chip */}
        <span
          style={{
            fontSize: 10,
            fontWeight: 700,
            background: "#ECFDF5",
            color: "#059669",
            padding: "2px 8px",
            borderRadius: 8,
          }}
        >
          Save 20%
        </span>
      </div>

      {/* PRICING CARDS GRID */}
      <div
        data-testid="pricing-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 10,
          marginBottom: 24,
        }}
      >
        {plans.map((plan) => (
          <PricingCard key={plan.id} plan={plan} isYearly={isYearly} />
        ))}
      </div>

      {/* YOUR SUBSCRIPTION SECTION */}
      <div style={{ maxWidth: 440 }}>
        <div
          style={{
            fontSize: 13,
            fontWeight: 800,
            color: "#18171A",
            marginBottom: 11,
          }}
        >
          Your Subscription
        </div>

        {/* Subscription card */}
        <div
          data-testid="subscription-card"
          style={{
            background: "#FFFFFF",
            border: "1px solid #E8E8E4",
            borderRadius: 10,
            padding: "14px 18px",
            display: "flex",
            alignItems: "center",
            gap: 14,
            marginBottom: 10,
          }}
        >
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 800, color: "#18171A", marginBottom: 2 }}>
              Growth Plan
            </div>
            <div
              style={{
                fontFamily: '"DM Mono", monospace',
                fontSize: 11,
                color: "#A8A6AE",
              }}
            >
              $29/month · renews Apr 10, 2026
            </div>
          </div>
          <span
            data-testid="badge-active"
            style={{
              fontSize: 10,
              fontWeight: 700,
              background: "#ECFDF5",
              color: "#059669",
              padding: "3px 9px",
              borderRadius: 8,
              flexShrink: 0,
            }}
          >
            Active
          </span>
        </div>

        {/* Subscription action buttons */}
        <div style={{ display: "flex", gap: 7 }}>
          <button
            data-testid="btn-view-invoices"
            onMouseEnter={() => setInvoiceHovered(true)}
            onMouseLeave={() => setInvoiceHovered(false)}
            style={{
              background: invoiceHovered ? "#F4F3EF" : "transparent",
              border: "1px solid #E8E8E4",
              color: "#6B6870",
              fontSize: 11,
              fontWeight: 600,
              padding: "5px 11px",
              borderRadius: 5,
              cursor: "pointer",
              fontFamily: '"Cabinet Grotesk", sans-serif',
              transition: "background 0.12s",
            }}
          >
            View invoices
          </button>
          <button
            data-testid="btn-cancel-plan"
            onMouseEnter={() => setCancelHovered(true)}
            onMouseLeave={() => setCancelHovered(false)}
            style={{
              background: cancelHovered ? "#FEE2E2" : "#FEF2F2",
              border: "1px solid #FECACA",
              color: "#DC2626",
              fontSize: 11,
              fontWeight: 600,
              padding: "5px 11px",
              borderRadius: 5,
              cursor: "pointer",
              fontFamily: '"Cabinet Grotesk", sans-serif',
              transition: "background 0.12s",
            }}
          >
            Cancel plan
          </button>
        </div>
      </div>
    </div>
  );
}
