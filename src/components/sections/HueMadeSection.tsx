import Link from "next/link";

const products = [
  {
    name: "Justlog",
    tagline: "AI-powered money tracker. Smart finance for modern life.",
    status: "Live",
    accent: "#7c3aed",
    href: "/products",
  },
  {
    name: "Paintora",
    tagline: "An AI creative canvas that turns imagination into art.",
    status: "Beta",
    accent: "#fa9173",
    href: "/products",
  },
  {
    name: "Howztrip",
    tagline: "Smart travel planning, beautifully designed for explorers.",
    status: "Coming Soon",
    accent: "#4db8ff",
    href: "/products",
  },
];

export default function HueMadeSection() {
  return (
    <section className="px-8 md:px-14 xl:px-20 py-20 md:py-28">

      {/* Header */}
      <div className="flex items-end justify-between mb-12">
        <div>
          <h2
            className="font-black uppercase text-[#2d2e38]"
            style={{ fontSize: "clamp(13px, 1.2vw, 15.6px)", letterSpacing: "0.2em", fontFamily: "var(--font-geist-sans)" }}
          >
            HueMade
          </h2>
          <p
            className="mt-2"
            style={{ fontSize: "clamp(13px, 1vw, 15px)", color: "rgba(45,46,56,0.4)", fontFamily: "var(--font-geist-sans)" }}
          >
            Products built in-house by Hueness
          </p>
        </div>
        <Link
          href="/products"
          className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2d2e38] px-5 py-2.5 hover:bg-[rgba(45,46,56,0.08)] transition-colors hidden md:inline-flex"
          style={{ borderRadius: "50px", border: "1px solid rgba(45,46,56,0.18)" }}
        >
          View all →
        </Link>
      </div>

      {/* Products — horizontal list */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-px" style={{ background: "rgba(45,46,56,0.08)" }}>
        {products.map((p) => (
          <Link
            key={p.name}
            href={p.href}
            className="group flex flex-col justify-between p-8 md:p-10 hover:bg-[rgba(45,46,56,0.025)] transition-colors"
            style={{ background: "#fffef9" }}
          >
            <div>
              {/* Status */}
              <span
                className="inline-block text-[10px] font-semibold uppercase tracking-[0.12em] px-2.5 py-1 mb-6"
                style={{
                  background: `${p.accent}18`,
                  color: p.accent,
                  borderRadius: 99,
                  fontFamily: "var(--font-geist-sans)",
                }}
              >
                {p.status}
              </span>

              {/* Name */}
              <p
                className="font-black text-[#2d2e38] mb-3"
                style={{ fontSize: "clamp(24px, 2.2vw, 36px)", fontFamily: "var(--font-geist-sans)", letterSpacing: "-0.02em", lineHeight: 1 }}
              >
                {p.name}
              </p>

              {/* Tagline */}
              <p
                style={{ fontSize: "clamp(13px, 1vw, 15px)", color: "rgba(45,46,56,0.45)", fontFamily: "var(--font-geist-sans)", lineHeight: 1.6 }}
              >
                {p.tagline}
              </p>
            </div>

            {/* Arrow */}
            <span
              className="mt-8 text-[rgba(45,46,56,0.2)] group-hover:text-[#2d2e38] transition-colors"
              style={{ fontSize: 20 }}
            >
              →
            </span>
          </Link>
        ))}
      </div>

    </section>
  );
}
