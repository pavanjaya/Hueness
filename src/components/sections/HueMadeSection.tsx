import Link from "next/link";

const products = [
  { name: "Justlog", status: "Live" },
  { name: "Paintora", status: "Beta" },
  { name: "Howztrip", status: "Coming Soon" },
];

export default function HueMadeSection() {
  return (
    <div className="px-8 md:px-14 xl:px-20 py-10" style={{ borderTop: "1px solid rgba(45,46,56,0.08)" }}>
      <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-16">

        {/* Left — label + line */}
        <div className="shrink-0">
          <span
            className="font-black uppercase text-[#2d2e38]"
            style={{ fontSize: "clamp(13px, 1.2vw, 15.6px)", letterSpacing: "0.2em", fontFamily: "var(--font-geist-sans)" }}
          >
            HueMade
          </span>
          <p
            className="mt-1"
            style={{ fontSize: "12px", color: "rgba(45,46,56,0.4)", fontFamily: "var(--font-geist-sans)" }}
          >
            Products we build for the world
          </p>
        </div>

        {/* Products — inline */}
        <div className="flex items-center gap-6 flex-wrap">
          {products.map((p) => (
            <Link
              key={p.name}
              href="/products"
              className="group flex items-center gap-2"
            >
              <span
                className="font-semibold text-[#2d2e38] group-hover:text-[#fa9173] transition-colors"
                style={{ fontSize: "14px", fontFamily: "var(--font-geist-sans)" }}
              >
                {p.name}
              </span>
              <span
                style={{ fontSize: "10px", color: "rgba(45,46,56,0.35)", fontFamily: "var(--font-geist-sans)", letterSpacing: "0.08em" }}
              >
                {p.status}
              </span>
            </Link>
          ))}
        </div>

        {/* Right — link */}
        <div className="md:ml-auto shrink-0">
          <Link
            href="/products"
            className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2d2e38] hover:text-[#fa9173] transition-colors"
            style={{ fontFamily: "var(--font-geist-sans)" }}
          >
            Explore HueMade →
          </Link>
        </div>

      </div>
    </div>
  );
}
