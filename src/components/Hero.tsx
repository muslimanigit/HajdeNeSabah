import { ChevronDown, MoonStar } from "lucide-react";
import { openWhatsAppInvite } from "@/lib/whatsapp";
import heroImage from "@/assets/hero-mosque-1600.jpg";
import heroImageMobile from "@/assets/hero-mosque-800.jpg";

export default function Hero() {
  return (
    <header className="relative flex min-h-screen supports-[height:100svh]:min-h-[100svh] flex-col overflow-hidden">
      <img
        src={heroImage}
        srcSet={`${heroImageMobile} 800w, ${heroImage} 1600w`}
        sizes="100vw"
        alt="Xhami në agim"
        className="absolute inset-0 h-full w-full object-cover"
        loading="eager"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-night/85 via-night/70 to-night" />
      <div className="absolute inset-0 bg-gradient-to-r from-night/70 via-transparent to-night/50" />

      <nav className="relative z-10 flex items-center justify-between px-6 py-3 sm:px-10 sm:py-5">
        <div className="flex items-center gap-2.5 text-gold">
          <MoonStar className="h-6 w-6" strokeWidth={1.5} />
          <span className="font-display text-lg tracking-wide">
            Burrat e Sabahut
          </span>
        </div>
      </nav>

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pb-10 pt-3 text-center sm:px-10 sm:pb-16">
        <h1 className="max-w-5xl font-display text-4xl leading-[1.08] text-white sm:text-6xl lg:text-7xl">
          <span className="block">Vëlla, Allahu të thërret.</span>
          <span className="mt-1 block text-gold italic sm:mt-2">
            Ngrihu e përgjigju.
          </span>
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-cream/90">
          Ezani i sabahut është thirrje për ta adhuruar Atë. Nuk po të kërkojmë
          të jesh i përsosur. Po të ftojmë të bësh hapin e radhës.
        </p>
        <div className="mt-6 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row">
          <a
            href="#sonte"
            className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-gold px-8 py-3 text-sm font-semibold text-night shadow-lg shadow-gold/20 transition hover:bg-gold-deep sm:w-auto"
          >
            Po vij në sabah
          </a>
          <a
            href="#pse"
            className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-cream/30 px-8 py-3 text-sm font-medium text-cream transition hover:border-gold hover:text-gold sm:w-auto"
          >
            Pse ia vlen?
          </a>
        </div>
        <button
          type="button"
          onClick={openWhatsAppInvite}
          className="mt-3 inline-flex min-h-11 items-center justify-center text-sm text-cream/85 underline decoration-cream/40 underline-offset-4 transition hover:text-gold"
        >
          Ftoje një vëlla dhe ejani bashkë.
        </button>
        <p className="mt-2 text-sm leading-relaxed text-cream/85 sm:text-base">
          <span lang="ar" dir="rtl" className="font-arabic text-lg text-gold">
            الصَّلَاةُ خَيْرٌ مِنَ النَّوْمِ
          </span>
          <span className="mx-2 text-gold/60">·</span>
          Namazi është më i mirë se gjumi.
        </p>
        <p className="mt-1 text-sm text-cream/75">
          Fjalë të ezanit të sabahut, jo citim kuranor.
        </p>
      </div>

      <a
        href="#pse"
        aria-label="Zbrit poshtë"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-gold/70 transition hover:text-gold"
      >
        <ChevronDown
          className="h-7 w-7 animate-bounce motion-reduce:animate-none"
          strokeWidth={1.5}
        />
      </a>
    </header>
  );
}
