import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected case studies across Design, Tech, Marketing, and In-House Products.",
};

const projects = [
  { title: "Elevating India's Smart Essentials Brand", client: "Rishaba Industries", vertical: "Design", industry: "Manufacturing", location: "Chennai", color: "#f0ddc7" },
  { title: "Gamified Learning for Next-Gen Coders", client: "CodeFobe", vertical: "Tech", industry: "EdTech", location: "New Delhi", color: "#9ee2d2" },
  { title: "Brand Upheaval for Global FinTech", client: "Megasoft", vertical: "Design", industry: "FinTech", location: "Pune", color: "#ffefd6" },
  { title: "Professional Network Redesign", client: "Konnectoid", vertical: "Tech", industry: "Real Estate Tech", location: "USA", color: "#e4caca" },
  { title: "Brand Design for Curiosity-Led Preschool", client: "Kinderlogica", vertical: "Design", industry: "Education", location: "Hyderabad", color: "#f0ddc7" },
  { title: "Crafting the Brand for Grand Master of Interiors", client: "GM Design", vertical: "Design", industry: "Design + Build", location: "Mumbai", color: "#9ee2d2" },
  { title: "Eco-Conscious Waste Management Brand", client: "Techeco", vertical: "Design", industry: "Waste Management", location: "Nashik", color: "#ffefd6" },
  { title: "Healthcare Speciality Brand", client: "Jointcare / Visco Basic", vertical: "Design", industry: "Healthcare", location: "Spain", color: "#e4caca" },
  { title: "Employee Joining Experience Packaging", client: "ResQ / Reliance", vertical: "Marketing", industry: "Information Technology", location: "Mumbai", color: "#f0ddc7" },
  { title: "Social Review Platform UX", client: "LaunchX Labs", vertical: "Tech", industry: "Information & Internet", location: "Bengaluru", color: "#9ee2d2" },
  { title: "Job Seeker Platform UX Strategy", client: "CTGT / MyStory", vertical: "Tech", industry: "HRTech", location: "Pune", color: "#ffefd6" },
  { title: "AI-Powered Facial Hair Styler", client: "Groomré", vertical: "Products", industry: "Lifestyle", location: "In-House", color: "#323462", dark: true },
  { title: "Brand Identity for a Folk-Inspired Lifestyle Brand", client: "Folklorez", vertical: "Design", industry: "Lifestyle & Culture", location: "India", color: "#3d4a3a", dark: true, image: "/projects/folklorez.png" },
  { title: "Brand Identity for a Premium Lifestyle & Dining Brand", client: "Bon Vivant", vertical: "Design", industry: "Lifestyle & Dining", location: "India", color: "#2d2e38", dark: true, image: "/projects/bon-vivant.png" },
];

type Project = { title: string; client: string; vertical: string; industry: string; location: string; color: string; dark?: boolean; image?: string };

const verticalFilters = ["All", "Design", "Tech", "Marketing", "Products"];

export default function WorkPage() {
  return (
    <div style={{ paddingTop: "88px" }}>
      <div className="px-8 md:px-14 xl:px-20 py-20">
        <div className="mb-16">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#fa9173] mb-4" style={{ fontFamily: "var(--font-geist-sans)" }}>Work</p>
          <h1
            className="font-black uppercase text-[#2d2e38] tracking-tight leading-[0.88] mb-6"
            style={{ fontSize: "clamp(40px, 5.5vw, 88px)", fontFamily: "var(--font-geist-sans)" }}
          >
            Brands built.<br />Products shipped.<br />Growth driven.
          </h1>
          <p className="text-[rgba(45,46,56,0.55)] max-w-xl leading-relaxed" style={{ fontSize: "clamp(15px,1.2vw,18px)", fontFamily: "var(--font-serif),'IBM Plex Serif',Georgia,serif", fontStyle: "italic" }}>
            8 years of work across branding, digital experience, technology, products and marketing — for ambitious businesses that chose not to settle.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2 mb-12">
          {verticalFilters.map((f) => (
            <button
              key={f}
              className={`text-sm font-medium px-5 py-2 transition-colors ${
                f === "All"
                  ? "bg-[#2d2e38] text-[#fffef9]"
                  : "text-[rgba(45,46,56,0.55)] hover:text-[#2d2e38]"
              }`}
              style={{
                borderRadius: "50px",
                border: f === "All" ? "1px solid #2d2e38" : "1px solid rgba(45,46,56,0.2)",
              }}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-7 gap-y-12">
          {(projects as Project[]).map((p, i) => (
            <div key={i} className="group cursor-pointer flex flex-col">
              <div className="relative w-full overflow-hidden" style={{ height: 300, background: p.color }}>
                {p.image && (
                  <Image src={p.image} alt={p.client} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="33vw" />
                )}
              </div>
              <div className="pt-4">
                <p className="font-normal text-[#2d2e38] leading-snug" style={{ fontSize: "clamp(16px, 1.4vw, 20px)", fontFamily: "var(--font-geist-sans)" }}>
                  {p.client}
                </p>
                <p className="text-[rgba(45,46,56,0.5)] mt-1" style={{ fontSize: "clamp(11px, 0.9vw, 13px)", fontFamily: "var(--font-geist-sans)" }}>
                  {p.title}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
