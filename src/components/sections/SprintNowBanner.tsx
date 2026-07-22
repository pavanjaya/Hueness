import Link from "next/link";

export default function SprintNowBanner() {
  return (
    <div className="px-8 md:px-14 xl:px-20 py-6 md:py-8">
    <Link
      href="/sprint-now"
      className="group block w-full"
      style={{ background: "#3E3F83" }}
    >
      <div className="px-8 md:px-14 xl:px-20 py-14 md:py-16 flex items-center justify-between gap-10">

        {/* Left — content */}
        <div>
          <p
            className="font-semibold uppercase mb-3"
            style={{ fontSize: "clamp(11px, 0.9vw, 13px)", letterSpacing: "0.2em", color: "rgba(255,239,214,0.5)", fontFamily: "var(--font-geist-sans)" }}
          >
            End-to-End Product Sprint
          </p>
          <h2
            className="font-black uppercase text-[#ffefd6] tracking-tight leading-[0.9] mb-4"
            style={{ fontSize: "clamp(40px, 6vw, 88px)", fontFamily: "var(--font-display), 'Barlow Condensed', Arial, sans-serif" }}
          >
            Sprint<span style={{ color: "#fa9173" }}>Now.</span>
          </h2>
          <p
            style={{ fontSize: "clamp(14px, 1.1vw, 17px)", color: "rgba(255,239,214,0.55)", fontFamily: "var(--font-serif), 'IBM Plex Serif', Georgia, serif", fontStyle: "italic", maxWidth: "520px", lineHeight: 1.6 }}
          >
            Whether you're launching something new or rebuilding what exists — we run the entire product process as a parallel sprint, from strategy and design to a fully coded product, in 8–12 weeks without disrupting your ongoing work.
          </p>
        </div>

        {/* Right — CTA */}
        <div className="shrink-0 flex items-center gap-4">
          <span
            className="inline-flex items-center gap-2 font-semibold text-[#fffef9] group-hover:gap-4 transition-all"
            style={{ fontSize: "clamp(13px, 1vw, 15px)", fontFamily: "var(--font-geist-sans)" }}
          >
            Explore SprintNow
            <span
              style={{
                width: 44,
                height: 44,
                borderRadius: "50%",
                border: "1px solid rgba(255,239,214,0.25)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#ffefd6",
                fontSize: 18,
                transition: "background 250ms, border-color 250ms",
              }}
              className="group-hover:bg-[#fa9173] group-hover:border-[#fa9173]"
            >
              →
            </span>
          </span>
        </div>

      </div>
    </Link>
    </div>
  );
}
