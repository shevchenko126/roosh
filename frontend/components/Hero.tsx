"use client";

export default function Hero() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center text-white overflow-hidden" id="hero">
      {/* Background */}
      <div className="absolute inset-0 bg-black" style={{ background: "url(/roosh_bg.jpg) center/cover no-repeat" }} >
        {/* <video
          className="w-full h-full object-cover opacity-40"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src="/hero.mp4" type="video/mp4" />
        </video> */}
        
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/55 to-black/85" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 pt-20">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-accent mb-5">
          VIP-трансфер нового рівня
        </p>
        <h1 className="text-[clamp(3rem,8vw,7rem)] font-black leading-[0.95] tracking-tight mb-6">
          Подорожуйте<br />у своєму<br />
          <span className="text-accent">ритмі</span>
        </h1>
        <p className="text-white/60 text-base tracking-widest mb-10">
          Преміальні автомобілі · Професійні водії · 24/7
        </p>
        <div className="flex gap-4 flex-wrap">
          <button
            onClick={() => scrollTo("#booking")}
            className="px-9 py-4 bg-accent text-black text-[13px] font-bold uppercase tracking-widest rounded hover:bg-accent-dim transition-colors"
          >
            Замовити трансфер
          </button>
          <button
            onClick={() => scrollTo("#fleet")}
            className="px-9 py-4 border border-white/35 text-white text-[13px] font-bold uppercase tracking-widest rounded hover:border-white hover:bg-white/5 transition-colors"
          >
            Наш автопарк
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <div
          className="scroll-line w-px h-16"
          style={{ background: "linear-gradient(to bottom, transparent, #f0dd61)" }}
        />
      </div>
    </section>
  );
}
