import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  MapPin, Phone, Download, CheckCircle2, Building2, Trees, Dumbbell,
  Waves, Film, Briefcase, Plane, Train, GraduationCap, Hospital,
  ShoppingBag, Sparkles, TrendingUp, Award, Clock, Home,
} from "lucide-react";
const heroImg = { url: "/assets/hero.jpg" };
const img1 = { url: "/assets/image-1.jpg" };
const img2 = { url: "/assets/image-2.jpg" };
const img3 = { url: "/assets/image-3.jpg" };
const img4 = { url: "/assets/image-4.jpg" };
const img5 = { url: "/assets/image-5.jpg" };
const img6 = { url: "/assets/image-6.jpg" };
const img7 = { url: "/assets/image-7.jpg" };
const vid1 = { url: "/assets/video-1.mp4" };
const vid2 = { url: "/assets/video-2.mp4" };
const vid3 = { url: "/assets/video-3.mp4" };
const vid4 = { url: "/assets/video-4.mp4" };
// NOTE: brochure.pdf (TVS Emerald Sathanur) is 16.5 MB — too large for the Vercel/Git repo.
// Place the file at /public/assets/brochure.pdf before deploying, OR replace the URL below
// with an external link (Google Drive / Dropbox / S3 public URL).
const brochureSathanur = { url: "/assets/brochure.pdf" };
const brochureAltura = { url: "/assets/brochure-2.pdf" };

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "TVS Emerald Altura — Luxury 2 & 3 BHK at Sathanur, North Bengaluru | ₹1.36 Cr Onwards" },
      { name: "description", content: "Pre-launch window OPEN. Luxury 2 & 3 BHK gated community on 10.06 acres. 30+ amenities, 2 clubhouses, near KIA Airport. Block your unit with EOI today." },
      { property: "og:title", content: "TVS Emerald Altura — Pre-Launch in North Bengaluru" },
      { property: "og:description", content: "₹1.36 Cr onwards. 975 units, 12 towers, 29,000+ sq ft clubhouse. EOI benefits up to ₹40L." },
      { property: "og:image", content: heroImg.url },
      { name: "twitter:image", content: heroImg.url },
    ],
  }),
  component: Landing,
});

const PHONE = "+918123979211";
const WHATSAPP_NUMBER = "918123979211";
const WHATSAPP = `https://wa.me/${WHATSAPP_NUMBER}?text=Hi%2C%20I'm%20interested%20in%20TVS%20Emerald%20Altura%20—%20please%20share%20details.`;
const CALL = `tel:${PHONE}`;


function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <TopBar />
      <Hero />
      <TrustStrip />
      <Overview />
      <Videos />
      <Configurations />
      <Amenities />
      <WhyNorthBengaluru />
      <Connectivity />
      <PriceComparison />
      <Financing />
      <Brochures />
      <LocationMap />
      <EOISection />
      <Footer />
      <StickyCTA />
    </div>
  );
}


function TopBar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/40 bg-primary/95 backdrop-blur">
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3 sm:flex sm:justify-between">
        <div className="min-w-0">
          <p className="truncate text-xs font-semibold uppercase tracking-[0.2em] text-gold">TVS Emerald</p>
          <p className="truncate font-display text-lg font-bold text-primary-foreground sm:text-xl">ALTURA · North Bengaluru</p>
        </div>
        <a href={CALL} className="shrink-0 inline-flex items-center gap-2 rounded-full bg-gold px-4 py-2 text-sm font-semibold text-gold-foreground shadow-gold transition hover:opacity-90">
          <Phone className="h-4 w-4" /> <span className="hidden sm:inline">Call Now</span><span className="sm:hidden">Call</span>
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroImg.url} alt="TVS Emerald Altura luxury apartments at Sathanur, North Bengaluru" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/60 to-primary/95" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:py-24 lg:py-32">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            <Sparkles className="h-3 w-3" /> Pre-Launch Window Open
          </span>
          <h1 className="mt-5 font-display text-4xl font-bold leading-tight text-primary-foreground sm:text-5xl lg:text-6xl">
            Luxury 2 & 3 BHK Living at <span className="text-gold">Sathanur, North Bengaluru</span>
          </h1>
          <p className="mt-5 text-base text-primary-foreground/85 sm:text-lg">
            10.06 acres · 12 towers · 975 homes · 29,000+ sq ft clubhouse. Bang on highway, surrounded by tech parks — and the only project here with Vastu compliance & zero common walls.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#eoi" className="inline-flex items-center justify-center rounded-full bg-gold px-6 py-3 text-sm font-bold text-gold-foreground shadow-gold transition hover:opacity-90 sm:text-base">
              Block Unit · Pay ₹5L EOI
            </a>
            <a href={brochureAltura.url} download="TVS-Emerald-Altura-Digital.pdf" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/30 bg-primary-foreground/10 px-6 py-3 text-sm font-semibold text-primary-foreground backdrop-blur transition hover:bg-primary-foreground/20 sm:text-base">
              <Download className="h-4 w-4" /> Brochure
            </a>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-3 sm:max-w-lg sm:gap-6">
            <Stat label="Starting" value="₹1.36 Cr*" />
            <Stat label="EOI Benefit" value="Up to ₹40L" />
            <Stat label="Bookings" value="350+" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-gold/30 bg-primary-foreground/5 p-3 backdrop-blur sm:p-4">
      <p className="text-[10px] font-semibold uppercase tracking-widest text-gold sm:text-xs">{label}</p>
      <p className="mt-1 font-display text-lg font-bold text-primary-foreground sm:text-2xl">{value}</p>
    </div>
  );
}

function TrustStrip() {
  const items = [
    { icon: Award, text: "RERA Approved" },
    { icon: TrendingUp, text: "200+ EOI Walk-ins" },
    { icon: CheckCircle2, text: "Vastu Compliant" },
    { icon: Home, text: "Zero Common Walls" },
  ];
  return (
    <div className="border-b border-border bg-secondary">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-4 sm:grid-cols-4">
        {items.map((it) => (
          <div key={it.text} className="flex items-center gap-2 text-sm font-medium text-foreground">
            <it.icon className="h-5 w-5 shrink-0 text-gold" />
            <span className="truncate">{it.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SectionTitle({ kicker, title, sub }: { kicker: string; title: string; sub?: string }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">{kicker}</p>
      <h2 className="mt-3 font-display text-3xl font-bold text-foreground sm:text-4xl">{title}</h2>
      {sub && <p className="mt-3 text-base text-muted-foreground">{sub}</p>}
    </div>
  );
}

function Overview() {
  const items = [
    { k: "Land Area", v: "10.06 Acres" },
    { k: "Towers", v: "12" },
    { k: "Units", v: "975" },
    { k: "Structure", v: "2B + G + 12" },
    { k: "Clubhouse", v: "29,000+ sq ft" },
    { k: "Greenery", v: "~2 Acres + 350 Trees" },
  ];
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:py-20">
      <SectionTitle kicker="The Project" title="A Landmark on 10.06 Acres" sub="Thoughtfully designed for families who want space, calm and connectivity — all in one address." />
      <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
        {items.map((i) => (
          <div key={i.k} className="rounded-2xl border border-border bg-card p-4 text-center shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{i.k}</p>
            <p className="mt-2 font-display text-lg font-bold text-primary sm:text-xl">{i.v}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Videos() {
  const videos = [vid1, vid2, vid3, vid4];
  return (
    <section className="bg-primary py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">Walkthrough</p>
          <h2 className="mt-3 font-display text-3xl font-bold text-primary-foreground sm:text-4xl">Experience Altura</h2>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {videos.map((v, idx) => (
            <video key={idx} src={v.url} controls playsInline preload="metadata" className="aspect-video w-full rounded-2xl bg-black shadow-gold" />
          ))}
        </div>
      </div>
    </section>
  );
}

function Configurations() {
  const cfg = [
    { type: "2 BHK", size: "1100 – 1200 sq ft" },
    { type: "3 BHK (2T)", size: "1510 – 1588 sq ft" },
    { type: "3 BHK (3T)", size: "1898 sq ft" },
    { type: "3 BHK + SQ", size: "2123 sq ft" },
  ];
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:py-20">
      <SectionTitle kicker="Home Options" title="Spacious 2 & 3 BHK Residences" />
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cfg.map((c) => (
          <div key={c.type} className="group rounded-2xl border border-border bg-card p-6 transition hover:border-gold hover:shadow-gold">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold/15 text-gold">
              <Building2 className="h-6 w-6" />
            </div>
            <h3 className="mt-4 font-display text-2xl font-bold text-primary">{c.type}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{c.size}</p>
            <a href="#eoi" className="mt-4 inline-flex text-sm font-semibold text-gold hover:underline">View pricing →</a>
          </div>
        ))}
      </div>
    </section>
  );
}

function Amenities() {
  const groups = [
    {
      title: "Clubhouses",
      icon: Sparkles,
      items: ["2 Japandi-inspired clubhouses", "29,000+ sq ft of indoor luxury", "Spa & salon space", "Co-working lounge"],
    },
    {
      title: "Fitness & Sports",
      icon: Dumbbell,
      items: ["2 Swimming Pools", "2 Gymnasiums", "Double-Height Badminton Court", "Pilates Studio", "Pickleball Court", "Golf Simulator"],
    },
    {
      title: "Entertainment",
      icon: Film,
      items: ["Exclusive Sky Cinema", "Mini-Theatre", "Kids play zones", "Multi-purpose hall"],
    },
    {
      title: "Green Living",
      icon: Trees,
      items: ["350+ trees retained & transplanted", "~2 acres of greenery", "In-campus temple", "Tranquil man-made water body"],
    },
  ];
  return (
    <section className="bg-secondary py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4">
        <SectionTitle kicker="30+ Lifestyle Features" title="World-Class Amenities" />
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {groups.map((g) => (
            <div key={g.title} className="rounded-2xl border border-border bg-card p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-gold">
                  <g.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-xl font-bold text-primary">{g.title}</h3>
              </div>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {g.items.map((it) => (
                  <li key={it} className="flex items-start gap-2 text-sm text-foreground">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyNorthBengaluru() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:py-20">
      <SectionTitle kicker="The Opportunity" title="Why North Bengaluru is Exploding" sub="Q1 2026: North Bengaluru drove 38% of all new residential launches in the city. Prices up 7% YoY. Occupancy over 70%." />
      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        <img src={img4.url} alt="North Bengaluru today — like Whitefield 8 years ago" className="w-full rounded-2xl object-cover shadow-lg" />
        <img src={img5.url} alt="NRI buyer profile in North Bengaluru" className="w-full rounded-2xl object-cover shadow-lg" />
      </div>
      <div className="mt-5 grid gap-5 sm:grid-cols-3">
        <img src={img1.url} alt="TVS Emerald Altura" className="aspect-square w-full rounded-2xl object-cover shadow-lg" />
        <img src={img2.url} alt="TVS Emerald Altura amenities" className="aspect-square w-full rounded-2xl object-cover shadow-lg" />
        <img src={img3.url} alt="TVS Emerald Altura clubhouse" className="aspect-square w-full rounded-2xl object-cover shadow-lg" />
      </div>
    </section>
  );
}

function Financing() {
  return (
    <section className="bg-secondary py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4">
        <SectionTitle kicker="EMI Options" title="Three Powerful Financing Schemes" sub="Flexible EMI holidays and fixed EMI plans to make home ownership easier." />
        <div className="mt-10 overflow-hidden rounded-2xl border border-border bg-card shadow-lg">
          <img src={img7.url} alt="Three powerful financing schemes available" className="w-full" />
        </div>
      </div>
    </section>
  );
}

function Brochures() {
  const items = [
    { title: "TVS Emerald Sathanur", desc: "Master project brochure — overview, masterplan, specifications.", file: brochureSathanur, filename: "TVS-Emerald-Sathanur-Brochure.pdf" },
    { title: "TVS Emerald Altura — Digital", desc: "Detailed digital brochure with floor plans, amenities & pricing.", file: brochureAltura, filename: "TVS-Emerald-Altura-Digital.pdf" },
  ];
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:py-20">
      <SectionTitle kicker="Downloads" title="Get the Official Brochures" sub="Tap to download the latest brochures — share with family before booking." />
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {items.map((b) => (
          <a key={b.title} href={b.file.url} download={b.filename} target="_blank" rel="noreferrer" className="group flex items-start gap-4 rounded-2xl border border-border bg-card p-6 shadow-sm transition hover:border-gold hover:shadow-gold">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gold/15 text-gold">
              <Download className="h-6 w-6" />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="font-display text-xl font-bold text-primary">{b.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{b.desc}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-gold group-hover:underline">Download PDF →</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}


function Connectivity() {
  const tech = [
    { icon: Briefcase, name: "Amazon Office", time: "5 min" },
    { icon: Briefcase, name: "Bhartiya City IT Park", time: "8 min" },
    { icon: Briefcase, name: "L&T Tech Park", time: "16 min" },
    { icon: Briefcase, name: "Manyata Tech Park", time: "20 min" },
  ];
  const civic = [
    { icon: GraduationCap, name: "Reva University", time: "2 min" },
    { icon: GraduationCap, name: "Delhi Public School", time: "5 min" },
    { icon: Train, name: "Bagalur Metro Station", time: "7 min" },
    { icon: Train, name: "Yelahanka Railway Station", time: "12 min" },
    { icon: Plane, name: "Kempegowda Airport", time: "20 min" },
    { icon: ShoppingBag, name: "Phoenix Mall", time: "20 min" },
    { icon: Hospital, name: "Hospitals", time: "10 min" },
    { icon: MapPin, name: "NH-44", time: "10 min" },
  ];
  return (
    <section className="bg-primary py-16 text-primary-foreground sm:py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">Location Advantage</p>
          <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">Bang on the Highway. Surrounded by Tech.</h2>
        </div>
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <div>
            <h3 className="font-display text-xl font-bold text-gold">Tech Parks Nearby</h3>
            <ul className="mt-4 divide-y divide-primary-foreground/10 rounded-2xl border border-primary-foreground/10 bg-primary-foreground/5">
              {tech.map((t) => (
                <li key={t.name} className="flex items-center justify-between gap-3 p-4">
                  <span className="flex min-w-0 items-center gap-3"><t.icon className="h-5 w-5 shrink-0 text-gold" /><span className="truncate">{t.name}</span></span>
                  <span className="shrink-0 text-sm font-bold text-gold">{t.time}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-display text-xl font-bold text-gold">Everything You Need</h3>
            <ul className="mt-4 grid divide-y divide-primary-foreground/10 rounded-2xl border border-primary-foreground/10 bg-primary-foreground/5">
              {civic.map((t) => (
                <li key={t.name} className="flex items-center justify-between gap-3 p-4">
                  <span className="flex min-w-0 items-center gap-3"><t.icon className="h-5 w-5 shrink-0 text-gold" /><span className="truncate">{t.name}</span></span>
                  <span className="shrink-0 text-sm font-bold text-gold">{t.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function PriceComparison() {
  const rows = [
    { name: "Assetz (opp. TVS)", price: "₹16,000/sq ft" },
    { name: "Godrej Thanisandra", price: "₹15,000/sq ft" },
    { name: "Godrej NH-44", price: "₹18,000/sq ft" },
    { name: "TVS Thanisandra", price: "₹16,000/sq ft" },
    { name: "Purva KIADB", price: "₹14,000/sq ft" },
  ];
  return (
    <section className="mx-auto max-w-5xl px-4 py-16 sm:py-20">
      <SectionTitle kicker="Pricing Edge" title="Exclusive Pre-Launch Pricing" sub="EOI benefits up to ₹34.97 Lakhs. Lock today's price before public launch." />
      <div className="mt-10 overflow-hidden rounded-2xl border border-border bg-card shadow-lg">
        <img src={img6.url} alt="Exclusive pre-launch pricing — 2 & 3 BHK options" className="w-full" />
      </div>
      <h3 className="mt-12 text-center font-display text-2xl font-bold text-primary sm:text-3xl">Compare with the Neighbourhood</h3>

      <div className="mt-10 overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] border-b border-border bg-secondary px-5 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground sm:flex sm:justify-between">
          <span>Project</span><span>Price</span>
        </div>
        {rows.map((r) => (
          <div key={r.name} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-border px-5 py-4 last:border-0 sm:flex sm:justify-between">
            <span className="truncate text-sm font-medium text-foreground sm:text-base">{r.name}</span>
            <span className="shrink-0 text-sm font-bold text-foreground sm:text-base">{r.price}</span>
          </div>
        ))}
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 bg-gold/15 px-5 py-5 sm:flex sm:justify-between">
          <span className="font-display text-lg font-bold text-primary">TVS Emerald Altura</span>
          <span className="shrink-0 font-display text-xl font-bold text-primary">Starting ₹1.36 Cr*</span>
        </div>
      </div>
      <p className="mt-4 text-center text-xs text-muted-foreground">*Indicative pre-launch pricing — subject to revision. Vastu compliant with zero common walls.</p>
    </section>
  );
}

function LocationMap() {
  return (
    <section className="bg-secondary py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4">
        <SectionTitle kicker="On the Map" title="Sathanur, North Bengaluru" />
        <div className="mt-10 overflow-hidden rounded-2xl border border-border shadow-lg">
          <iframe
            title="TVS Emerald Altura location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3885.6298618189644!2d77.63086321142355!3d13.12261888715342!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae190016156e09%3A0x38e0e720a4b57096!2sTVS%20Emerald%20Altura!5e0!3m2!1sen!2sin!4v1782730940584!5m2!1sen!2sin"
            className="aspect-[16/10] w-full sm:aspect-[16/8]"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}

function EOISection() {
  const [form, setForm] = useState({ name: "", phone: "", config: "3 BHK (2T)" });
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = encodeURIComponent(
      `Hi, I'd like to book an EOI for TVS Emerald Altura.\n\nName: ${form.name}\nPhone: ${form.phone}\nConfiguration: ${form.config}`
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
    setSent(true);
  };

  return (
    <section id="eoi" className="relative overflow-hidden bg-primary py-16 text-primary-foreground sm:py-24">
      <div className="absolute inset-0 opacity-20">
        <img src={heroImg.url} alt="" className="h-full w-full object-cover" />
      </div>
      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 lg:grid-cols-2 lg:items-center">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/15 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-gold">
            <Clock className="h-3 w-3" /> Mega Launch · Limited Inventory
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-5xl">
            Block Your Unit Before <span className="text-gold">Price Revision</span>
          </h2>
          <p className="mt-4 text-primary-foreground/85">
            350+ bookings done. Pay just ₹5L EOI and lock today's pre-launch price. Lucky-draw winners drive home a luxury car at the mega event.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-gold/30 bg-primary-foreground/5 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-gold">Standard EOI</p>
              <p className="mt-1 font-display text-2xl font-bold">₹1 Lakh</p>
              <p className="text-xs text-primary-foreground/70">Refundable</p>
            </div>
            <div className="rounded-xl border border-gold/60 bg-gold/20 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-gold">Elite EOI</p>
              <p className="mt-1 font-display text-2xl font-bold">₹5 Lakh</p>
              <p className="text-xs text-primary-foreground/70">Non-refundable · Priority allocation</p>
            </div>
          </div>
        </div>

        <form onSubmit={submit} className="rounded-3xl border border-gold/30 bg-card p-6 text-card-foreground shadow-2xl sm:p-8">
          <h3 className="font-display text-2xl font-bold text-primary">Get Instant Price & Floor Plans</h3>
          <p className="mt-1 text-sm text-muted-foreground">Our team will reach out within 10 minutes.</p>

          <div className="mt-5 space-y-4">
            <Field label="Full Name">
              <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm outline-none focus:border-gold focus:ring-2 focus:ring-gold/30" placeholder="Your name" />
            </Field>
            <Field label="Phone (WhatsApp)">
              <input required type="tel" pattern="[0-9+\s-]{7,}" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm outline-none focus:border-gold focus:ring-2 focus:ring-gold/30" placeholder="+91 ..." />
            </Field>
            <Field label="Configuration">
              <select value={form.config} onChange={(e) => setForm({ ...form, config: e.target.value })} className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm outline-none focus:border-gold focus:ring-2 focus:ring-gold/30">
                <option>2 BHK</option>
                <option>3 BHK (2T)</option>
                <option>3 BHK (3T)</option>
                <option>3 BHK + SQ</option>
              </select>
            </Field>
          </div>

          <button type="submit" className="mt-6 w-full rounded-full bg-gold py-4 text-base font-bold text-gold-foreground shadow-gold transition hover:opacity-90">
            Reserve My Unit →
          </button>
          {sent && <p className="mt-3 text-center text-sm font-medium text-primary">Opening WhatsApp… we'll be in touch shortly.</p>}

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3 text-xs text-muted-foreground">
            <a href={brochureSathanur.url} download="TVS-Emerald-Sathanur-Brochure.pdf" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-primary"><Download className="h-3 w-3" /> Sathanur Brochure</a>
            <span>·</span>
            <a href={brochureAltura.url} download="TVS-Emerald-Altura-Digital.pdf" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-primary"><Download className="h-3 w-3" /> Altura Digital</a>

          </div>
        </form>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</span>
      {children}
    </label>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-background py-10">
      <div className="mx-auto max-w-7xl px-4 text-center">
        <p className="font-display text-xl font-bold text-primary">TVS Emerald Altura</p>
        <p className="mt-1 text-sm text-muted-foreground">Sathanur, North Bengaluru</p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-sm font-semibold">
          <a href={`tel:${PHONE}`} className="inline-flex items-center gap-1 text-primary hover:text-gold"><Phone className="h-4 w-4" /> {PHONE}</a>
          <span className="text-muted-foreground">·</span>
          <a href={WHATSAPP} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-primary hover:text-gold">WhatsApp</a>
        </div>
        <p className="mt-4 text-xs text-muted-foreground">RERA No.: PRM/KA/RERA/1251/309/PR/040426/008572</p>
        <p className="mt-2 text-xs text-muted-foreground">*All prices are indicative and subject to revision. Images are artist impressions. T&amp;C apply.</p>
      </div>
    </footer>
  );
}


function StickyCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 px-3 py-2 shadow-2xl backdrop-blur sm:hidden">
      <div className="grid grid-cols-2 gap-2">
        <a href={`tel:${PHONE}`} className="inline-flex items-center justify-center gap-1 rounded-full bg-primary py-3 text-sm font-bold text-primary-foreground">
          <Phone className="h-4 w-4" /> Call
        </a>
        <a href={WHATSAPP} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-1 rounded-full bg-gold py-3 text-sm font-bold text-gold-foreground">
          WhatsApp
        </a>
      </div>
    </div>
  );
}

