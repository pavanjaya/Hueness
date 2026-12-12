import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Playissm — Brand Identity | Hueness",
  description:
    "How Hueness built Playissm's brand from strategy to guidelines in seven weeks.",
};

/* Text section: left label + right content */
const Row = ({
  label,
  children,
  border = true,
}: {
  label: string;
  children: React.ReactNode;
  border?: boolean;
}) => (
  <div
    className="grid grid-cols-1 md:grid-cols-[200px_1fr] lg:grid-cols-[260px_1fr] gap-8 md:gap-16 py-16 md:py-20"
    style={border ? { borderTop: "1px solid var(--border)" } : {}}
  >
    <div className="md:pt-1">
      <span
        className="text-[11px] font-semibold uppercase tracking-[0.18em]"
        style={{ color: "var(--muted)", fontFamily: "var(--font-geist-sans)" }}
      >
        {label}
      </span>
    </div>
    <div>{children}</div>
  </div>
);

/* Image section: full content width within page padding */
const ImageRow = ({
  children,
  pt = true,
}: {
  children: React.ReactNode;
  pt?: boolean;
}) => (
  <div className={pt ? "pb-16 md:pb-20" : "pb-16 md:pb-20"}>
    {children}
  </div>
);

export default function PlayissmCaseStudy() {
  return (
    <div style={{ paddingTop: "88px" }}>

      {/* ── HERO IMAGE — truly full bleed ────────────────────────── */}
      <div
        className="w-full"
        style={{ aspectRatio: "16/9", background: "#f0ddc7", overflow: "hidden" }}
      >
        <div
          className="w-full h-full flex items-center justify-center text-[13px]"
          style={{ color: "rgba(45,46,56,0.3)", fontFamily: "var(--font-geist-sans)" }}
        >
          Hero — Playissm billboard
        </div>
      </div>

      {/* ── all padded content ───────────────────────────────────── */}
      <div className="px-8 md:px-[10%] xl:px-[16%]">

        {/* Title block */}
        <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] lg:grid-cols-[260px_1fr] gap-8 md:gap-16 pt-10 pb-0">
          <div className="flex flex-col gap-1 md:pt-2">
            {["Strategy", "Visual identity", "Brand guidelines", "Product UI direction"].map((d) => (
              <span
                key={d}
                className="text-[11px] font-semibold uppercase tracking-[0.18em]"
                style={{ color: "var(--muted)", fontFamily: "var(--font-geist-sans)" }}
              >
                {d}
              </span>
            ))}
          </div>
          <div>
            <h1
              className="font-semibold tracking-tight text-[var(--foreground)]"
              style={{ fontFamily: "var(--font-geist-sans)", fontSize: "clamp(32px, 3.5vw, 52px)", lineHeight: 1.08 }}
            >
              Playissm
            </h1>
            <p
              className="mt-2"
              style={{ fontFamily: "'IBM Plex Serif', Georgia, serif", fontStyle: "italic", fontSize: "clamp(17px, 1.4vw, 20px)", color: "var(--muted)" }}
            >
              A brand where play leads
            </p>
          </div>
        </div>

        {/* Facts bar */}
        <div
          className="grid grid-cols-2 md:grid-cols-5 gap-6 mt-10 pt-8"
          style={{ borderTop: "1px solid var(--border)" }}
        >
          {[
            { label: "Client", value: "Playissm" },
            { label: "Industry", value: "Ed-tech, ages 3–7" },
            { label: "Location", value: "Paris, France" },
            { label: "Timeline", value: "7 weeks, 2024–25" },
            { label: "Deliverables", value: "Identity + guidelines" },
          ].map((f) => (
            <div key={f.label}>
              <span className="block text-[11px] uppercase tracking-[0.14em]" style={{ color: "var(--muted)", fontFamily: "var(--font-geist-sans)" }}>{f.label}</span>
              <b className="block mt-1 text-[14px] font-semibold" style={{ fontFamily: "var(--font-geist-sans)" }}>{f.value}</b>
            </div>
          ))}
        </div>

        {/* The brief — text */}
        <Row label="The brief">
          <p className="leading-relaxed mb-5" style={{ fontSize: "clamp(17px, 1.3vw, 20px)", color: "var(--foreground)", fontFamily: "var(--font-geist-sans)", maxWidth: "60ch" }}>
            Playissm blends play-based teaching with adaptive technology for children aged 3–7, neurotypical and neurodivergent alike.
          </p>
          <p className="leading-relaxed" style={{ fontSize: "clamp(17px, 1.3vw, 20px)", color: "var(--foreground)", fontFamily: "var(--font-geist-sans)", maxWidth: "60ch" }}>
            They needed one brand that works for four very different audiences — in a category where every competitor looks the same: rainbows, mascots and loud technology.
          </p>
        </Row>

      </div>

      {/* Audience cards — full content width within padding */}
      <div className="px-8 md:px-[10%] xl:px-[16%] pb-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px" style={{ background: "var(--border)" }}>
          {[
            { tag: "Delight", title: "Children", desc: "Respond to joy, colour and simple shapes." },
            { tag: "Trust", title: "Parents", desc: "Some are wary of AI for young children." },
            { tag: "Simplicity", title: "Educators", desc: "Use the brand daily, usually without a designer." },
            { tag: "Calm", title: "Neurodivergent children", desc: "Can be overwhelmed by visual noise." },
          ].map((a) => (
            <div key={a.title} className="p-7 md:p-8" style={{ background: "#f6f1e8" }}>
              <span className="block text-[11px] font-semibold uppercase tracking-widest mb-3" style={{ color: "var(--accent)", fontFamily: "var(--font-geist-sans)" }}>{a.tag}</span>
              <p className="font-semibold text-[16px] text-[var(--foreground)] mb-1" style={{ fontFamily: "var(--font-geist-sans)" }}>{a.title}</p>
              <p className="text-[14px] leading-relaxed" style={{ color: "var(--muted)", fontFamily: "var(--font-geist-sans)" }}>{a.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="px-8 md:px-[10%] xl:px-[16%]">

        {/* From the founder — text */}
        <Row label="From the founder">
          <div className="p-8 md:p-10" style={{ background: "#f6f1e8" }}>
            <blockquote
              style={{ fontFamily: "'IBM Plex Serif', Georgia, serif", fontStyle: "italic", fontSize: "clamp(19px, 1.6vw, 26px)", lineHeight: 1.5, color: "var(--foreground)", maxWidth: "48ch" }}
            >
              "We didn't want to look like every other ed-tech company. Hueness understood that immediately — they gave us a brand our children recognise and our school partners can actually use."
            </blockquote>
            <cite className="block mt-6 not-italic text-[13px]" style={{ color: "var(--muted)", fontFamily: "var(--font-geist-sans)" }}>
              <b style={{ color: "var(--foreground)" }}>Founder, Playissm</b> · Paris
            </cite>
          </div>
        </Row>

        {/* Approach — text */}
        <Row label="Our approach">
          <p className="leading-relaxed mb-10" style={{ fontSize: "clamp(17px, 1.3vw, 20px)", color: "var(--foreground)", fontFamily: "var(--font-geist-sans)", maxWidth: "60ch" }}>
            Play first. Technology in the background. We turned the brand's five values into simple pass-or-fail tests, so every design review had a clear answer.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-px" style={{ background: "var(--border)" }}>
            {[
              { num: "01", title: "Align", desc: "Research and positioning. Five values turned into pass-or-fail tests." },
              { num: "02", title: "Explore", desc: "Three distinct creative routes, each judged against the tests rather than taste." },
              { num: "03", title: "Refine", desc: "We pushed past the first finished answer. When it failed two tests, we redrew the mark." },
              { num: "04", title: "Systemise", desc: "Guidelines written for non-designers, so the client's own team can run the brand." },
            ].map((s) => (
              <div key={s.num} className="p-7" style={{ background: "var(--background)" }}>
                <span className="block text-[12px] font-semibold mb-4" style={{ color: "var(--accent)", fontFamily: "var(--font-geist-sans)" }}>{s.num}</span>
                <h3 className="font-semibold mb-2 text-[16px]" style={{ fontFamily: "var(--font-geist-sans)" }}>{s.title}</h3>
                <p className="text-[14px] leading-relaxed" style={{ color: "var(--muted)", fontFamily: "var(--font-geist-sans)" }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </Row>

        {/* Problem statement — text */}
        <Row label="Problem statement">
          <p className="leading-relaxed" style={{ fontSize: "clamp(17px, 1.3vw, 20px)", color: "var(--foreground)", fontFamily: "var(--font-geist-sans)", maxWidth: "60ch" }}>
            In a category of rainbows and mascots, every competitor looked the same. Playissm needed to stand apart — calm enough for neurodivergent children, trusted by parents wary of AI, and simple enough for teachers to use daily.
          </p>
        </Row>

      </div>

      {/* Old logo imagery — full width within padding */}
      <div className="px-8 md:px-[10%] xl:px-[16%] pb-4">
        <div
          className="w-full flex items-center justify-center"
          style={{ aspectRatio: "16/7", background: "#f6f1e8" }}
        >
          <span className="text-[13px]" style={{ color: "rgba(45,46,56,0.3)", fontFamily: "var(--font-geist-sans)" }}>Old packaging — reference imagery</span>
        </div>
      </div>

      <div className="px-8 md:px-[10%] xl:px-[16%]">

        {/* The solve — text */}
        <Row label="The solve">
          <p className="leading-relaxed mb-10" style={{ fontSize: "clamp(17px, 1.3vw, 20px)", color: "var(--foreground)", fontFamily: "var(--font-geist-sans)", maxWidth: "60ch" }}>
            One owned pink. Two rounded strokes. A mark that holds — not points, not celebrates, not shouts. A symbol a child can draw, a parent can trust, a school can stamp.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "No arrows", desc: "Inside an app, an arrow reads as a button. The final mark is two rounded strokes holding on: a child and a guide." },
              { title: "One colour", desc: "A mark that changes colour is harder for a young child to recognise. One owned pink does the work." },
              { title: "No caption needed", desc: "A logo that needs explaining won't hold up on a T-shirt or a billboard. This one stands alone." },
            ].map((w) => (
              <div key={w.title}>
                <h3 className="font-semibold mb-2 text-[15px]" style={{ fontFamily: "var(--font-geist-sans)" }}>{w.title}</h3>
                <p className="text-[14px] leading-relaxed" style={{ color: "var(--muted)", fontFamily: "var(--font-geist-sans)" }}>{w.desc}</p>
              </div>
            ))}
          </div>
        </Row>

      </div>

      {/* Before / after logos — full width within padding */}
      <div className="px-8 md:px-[10%] xl:px-[16%] pb-16">
        <div className="grid grid-cols-2 gap-4">
          <figure>
            <div className="flex items-center justify-center bg-white" style={{ aspectRatio: "4/3", border: "1px solid var(--border)" }}>
              <span className="text-[12px]" style={{ color: "rgba(45,46,56,0.25)", fontFamily: "var(--font-geist-sans)" }}>First direction</span>
            </div>
            <figcaption className="mt-2 text-[11px] uppercase tracking-widest" style={{ color: "var(--muted)", fontFamily: "var(--font-geist-sans)" }}>Old direction</figcaption>
          </figure>
          <figure>
            <div className="flex items-center justify-center bg-white" style={{ aspectRatio: "4/3", border: "1px solid var(--border)" }}>
              <span className="text-[12px]" style={{ color: "rgba(45,46,56,0.25)", fontFamily: "var(--font-geist-sans)" }}>Final symbol</span>
            </div>
            <figcaption className="mt-2 text-[11px] uppercase tracking-widest" style={{ color: "var(--muted)", fontFamily: "var(--font-geist-sans)" }}>Final mark</figcaption>
          </figure>
        </div>
      </div>

      <div className="px-8 md:px-[10%] xl:px-[16%]">

        {/* Identity — text */}
        <Row label="The identity">
          <p className="leading-relaxed" style={{ fontSize: "clamp(17px, 1.3vw, 20px)", color: "var(--foreground)", fontFamily: "var(--font-geist-sans)", maxWidth: "60ch" }}>
            Built on circles, drawn to hold. One stroke width, one corner radius, and a clear-space rule anyone can apply.
          </p>
        </Row>

      </div>

      {/* Logo — full width within padding */}
      <div className="px-8 md:px-[10%] xl:px-[16%] pb-4">
        <div className="flex items-center justify-center" style={{ aspectRatio: "16/6", background: "#fff", border: "1px solid var(--border)" }}>
          <span className="text-[13px]" style={{ color: "rgba(45,46,56,0.25)", fontFamily: "var(--font-geist-sans)" }}>Playissm logo</span>
        </div>
      </div>
      <div className="px-8 md:px-[10%] xl:px-[16%] pb-16">
        <div className="grid grid-cols-2 gap-4">
          {["Symbol construction", "Clear-space rules"].map((alt) => (
            <div key={alt} className="flex items-center justify-center" style={{ aspectRatio: "16/9", background: "#fff", border: "1px solid var(--border)" }}>
              <span className="text-[12px]" style={{ color: "rgba(45,46,56,0.25)", fontFamily: "var(--font-geist-sans)" }}>{alt}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="px-8 md:px-[10%] xl:px-[16%]">

        {/* Colour — text */}
        <Row label="Colour">
          <p className="leading-relaxed mb-8" style={{ fontSize: "clamp(16px, 1.2vw, 18px)", color: "var(--foreground)", fontFamily: "var(--font-geist-sans)", maxWidth: "52ch" }}>
            In a category of rainbows, one owned colour stands out. Easier for a child to recognise, cheaper for schools to print. Navy adds the trust parents look for.
          </p>
        </Row>

      </div>

      {/* Colour swatches — full width within padding */}
      <div className="px-8 md:px-[10%] xl:px-[16%] pb-16">
        <div className="grid gap-2" style={{ gridTemplateColumns: "2fr 2fr 2fr 1fr 1fr 1fr 1fr" }}>
          {[
            { name: "Play Pink", hex: "#E80E4A", dark: false },
            { name: "Berry", hex: "#93093D", dark: false },
            { name: "Night Navy", hex: "#180B41", dark: false },
            { name: "", hex: "#FF6798", dark: false },
            { name: "", hex: "#FD8183", dark: false },
            { name: "", hex: "#4E3D9C", dark: false },
            { name: "", hex: "#D8D9FD", dark: true },
          ].map((s, i) => (
            <div key={i} className="flex flex-col justify-end px-3 py-3 text-[12px] font-semibold" style={{ height: 160, background: s.hex, color: s.dark ? "#180B41" : "#fff", minWidth: 0 }}>
              {s.name && <b className="block text-[13px]">{s.name}</b>}
              <span>{s.hex}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="px-8 md:px-[10%] xl:px-[16%]">

        {/* Typography — text */}
        <Row label="Typography">
          <p className="leading-relaxed mb-8" style={{ fontSize: "clamp(16px, 1.2vw, 18px)", color: "var(--foreground)", fontFamily: "var(--font-geist-sans)", maxWidth: "52ch" }}>
            Plus Jakarta Sans — geometric, easy for early readers, handles French accents, and free for schools to use.
          </p>
        </Row>

      </div>

      {/* Type specimen — full width within padding */}
      <div className="px-8 md:px-[10%] xl:px-[16%] pb-16">
        <div className="flex justify-between items-end flex-wrap gap-8 p-10 md:p-14" style={{ background: "#f6f1e8", fontFamily: "'Plus Jakarta Sans', sans-serif", color: "#180B41" }}>
          <div>
            <div className="font-extrabold leading-none" style={{ fontSize: "clamp(80px, 10vw, 140px)", color: "#E80E4A", letterSpacing: "-0.04em" }}>Aa</div>
            <div className="font-extrabold mt-5" style={{ fontSize: "clamp(18px, 2vw, 28px)", letterSpacing: "-0.02em" }}>Where play sparks possibility</div>
            <div className="mt-1 text-[15px]" style={{ color: "#5d5878" }}>Chaque enfant apprend à sa façon.</div>
          </div>
          <div className="text-right text-[18px] leading-relaxed">
            {["Regular", "Medium", "Semibold", "Bold", "Extrabold"].map((w, i) => (
              <div key={w} style={{ fontWeight: [400, 500, 600, 700, 800][i] }}>{w}</div>
            ))}
          </div>
        </div>
      </div>

      <div className="px-8 md:px-[10%] xl:px-[16%]">

        {/* Product — text */}
        <Row label="In the product">
          <p className="leading-relaxed" style={{ fontSize: "clamp(17px, 1.3vw, 20px)", color: "var(--foreground)", fontFamily: "var(--font-geist-sans)", maxWidth: "60ch" }}>
            Two modes, one rule: in learning mode, pink only appears as a reward. Parents need trust. A child mid-task needs calm.
          </p>
        </Row>

      </div>

      {/* Phone mockups — full width within padding */}
      <div className="px-8 md:px-[10%] xl:px-[16%] pb-16">
        <div className="grid grid-cols-3 gap-6">
          {[
            { title: "Parent mode", bg: "#14102a", note: "Navy builds trust; pink marks progress." },
            { title: "Learning mode", bg: "#F1F1FE", note: "Lavender + white. No pink." },
            { title: "Reward moment", bg: "#E80E4A", note: "Pink saved for celebration." },
          ].map((m) => (
            <div key={m.title}>
              <div className="flex items-center justify-center mx-auto" style={{ width: "100%", aspectRatio: "9/16", maxWidth: 240, background: m.bg, borderRadius: 24 }} />
              <p className="mt-3 text-[13px]" style={{ color: "var(--muted)", fontFamily: "var(--font-geist-sans)" }}>
                <b style={{ color: "var(--foreground)" }}>{m.title}.</b> {m.note}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="px-8 md:px-[10%] xl:px-[16%]">

        {/* In the world — text */}
        <Row label="In the world">
          <p className="leading-relaxed" style={{ fontSize: "clamp(17px, 1.3vw, 20px)", color: "var(--foreground)", fontFamily: "var(--font-geist-sans)", maxWidth: "60ch" }}>
            From a home screen to a billboard — one mark, one colour, every surface.
          </p>
        </Row>

      </div>

      {/* World imagery — full width within padding */}
      <div className="px-8 md:px-[10%] xl:px-[16%] pb-4">
        <div className="grid grid-cols-2 gap-4 mb-4">
          {["App icon — the smallest test", "Merchandise with the supergraphic"].map((alt) => (
            <div key={alt} className="flex items-center justify-center" style={{ aspectRatio: "16/9", background: "var(--almond)" }}>
              <span className="text-[12px] text-center px-4" style={{ color: "rgba(45,46,56,0.3)", fontFamily: "var(--font-geist-sans)" }}>{alt}</span>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: "Classroom sign", bg: "#E9E8F2" },
            { label: "Parent welcome card", bg: "#D8D9FD" },
            { label: "Reward stickers", bg: "#F1F1F6" },
          ].map((t) => (
            <div key={t.label} className="relative flex items-end p-4" style={{ aspectRatio: "1", background: t.bg }}>
              <span className="text-[11px]" style={{ color: "var(--muted)", fontFamily: "var(--font-geist-sans)" }}>{t.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Credits */}
      <div className="px-8 md:px-[10%] xl:px-[16%]">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-14" style={{ borderTop: "1px solid var(--border)" }}>
          {[
            { label: "Client", value: "Playissm, Paris" },
            { label: "Studio", value: "Hueness Design, Bengaluru" },
            { label: "Design lead", value: "Pavan Jangid" },
            { label: "Year", value: "2024–25" },
          ].map((c) => (
            <div key={c.label}>
              <span className="block text-[11px] uppercase tracking-[0.14em] mb-1" style={{ color: "var(--muted)", fontFamily: "var(--font-geist-sans)" }}>{c.label}</span>
              <b className="text-[14px] font-semibold" style={{ fontFamily: "var(--font-geist-sans)" }}>{c.value}</b>
            </div>
          ))}
        </div>
      </div>

      {/* ── CTA ──────────────────────────────────────────────────── */}
      <section className="px-8 md:px-[10%] xl:px-[16%] py-24 md:py-32" style={{ background: "var(--purple)" }}>
        <p className="text-xs font-semibold uppercase tracking-widest mb-6" style={{ color: "rgba(255,239,214,0.5)", fontFamily: "var(--font-geist-sans)" }}>
          Let&apos;s create something
        </p>
        <h2
          className="font-black uppercase tracking-tight leading-[0.9] mb-12"
          style={{ fontFamily: "var(--font-display), 'Barlow Condensed', Arial, sans-serif", fontSize: "clamp(56px, 9vw, 132px)", color: "var(--cream)", maxWidth: "12ch" }}
        >
          Got a brand to build?
        </h2>
        <div className="flex flex-wrap gap-4">
          <Link href="/contact" className="inline-flex items-center font-semibold px-8 py-4" style={{ background: "var(--accent)", color: "#fffef9", borderRadius: "50px", fontSize: 15, fontFamily: "var(--font-geist-sans)" }}>
            Start a project →
          </Link>
          <Link href="/work" className="inline-flex items-center font-semibold px-8 py-4" style={{ border: "1px solid rgba(255,239,214,0.25)", color: "rgba(255,239,214,0.7)", borderRadius: "50px", fontSize: 15, fontFamily: "var(--font-geist-sans)" }}>
            See more work
          </Link>
        </div>
        <div className="flex justify-between flex-wrap gap-4 mt-20 pt-8 text-[13px]" style={{ borderTop: "1px solid rgba(255,239,214,0.15)", color: "rgba(255,239,214,0.4)", fontFamily: "var(--font-geist-sans)" }}>
          <span>No commitment. Just a conversation.</span>
          <a href="mailto:business@hueness.com" className="hover:opacity-75 transition-opacity">business@hueness.com</a>
        </div>
      </section>

    </div>
  );
}
