import Link from "next/link";
import Image from "next/image";

const products = [
  {
    name: "Justlog",
    tagline: "AI money tracker app — smart finance for modern life",
    status: "Live",
    image: "/projects/justlog.png",
    bg: "#0f0f0f",
    href: "/products",
  },
  {
    name: "Paintora",
    tagline: "AI-powered creative canvas for everyone",
    status: "Beta",
    image: null,
    bg: "#2a1f3d",
    href: "/products",
  },
  {
    name: "Howztrip",
    tagline: "Smart travel planning, beautifully designed",
    status: "Coming Soon",
    image: null,
    bg: "#0f2318",
    href: "/products",
  },
];

export default function HueMadeSection() {
  return (
    <section className="px-8 md:px-14 xl:px-20 py-20 md:py-28">

      {/* Header */}
      <div className="flex items-end justify-between mb-10">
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

      {/* 3 product cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {products.map((p) => (
          <Link
            key={p.name}
            href={p.href}
            className="group flex flex-col"
            style={{ textDecoration: "none" }}
          >
            {/* Image box */}
            <div
              className="relative overflow-hidden w-full mb-4"
              style={{ aspectRatio: "4/3", background: p.bg }}
            >
              {p.image && (
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="30vw"
                />
              )}
              {/* Status badge */}
              <span
                className="absolute top-4 left-4 text-[10px] font-semibold uppercase tracking-[0.12em] px-3 py-1"
                style={{
                  background: "rgba(255,254,249,0.12)",
                  color: "rgba(255,254,249,0.7)",
                  border: "1px solid rgba(255,254,249,0.18)",
                  borderRadius: 99,
                  fontFamily: "var(--font-geist-sans)",
                }}
              >
                {p.status}
              </span>
            </div>

            {/* Text */}
            <p
              className="font-semibold text-[#2d2e38] group-hover:text-[#fa9173] transition-colors duration-200"
              style={{ fontSize: "clamp(16px, 1.3vw, 20px)", fontFamily: "var(--font-geist-sans)" }}
            >
              {p.name}
            </p>
            <p
              className="mt-1"
              style={{ fontSize: "clamp(12px, 0.9vw, 13px)", color: "rgba(45,46,56,0.45)", fontFamily: "var(--font-geist-sans)" }}
            >
              {p.tagline}
            </p>
          </Link>
        ))}
      </div>

    </section>
  );
}
