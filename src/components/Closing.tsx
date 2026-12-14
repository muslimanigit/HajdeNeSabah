import { ArrowUpRight, Send } from "lucide-react";
import Reveal from "./Reveal";
import { openWhatsAppInvite } from "@/lib/whatsapp";
import closingImage from "@/assets/closing-mosque-1600.jpg";

export default function Closing() {
  return (
    <footer className="relative overflow-hidden">
      <img
        src={closingImage}
        alt="Xhami në agim me një udhëtar"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-night via-night/75 to-night/90" />

      <div className="relative z-10 mx-auto flex min-h-[80vh] max-w-4xl flex-col items-center justify-center px-6 pb-[calc(7rem+env(safe-area-inset-bottom))] pt-24 text-center sm:px-10 sm:py-24">
        <Reveal>
          <h2 className="font-display text-3xl leading-snug text-white sm:text-5xl">
            Nesër në mëngjes, mos e pyet veten a ke motivim. Kujtoje vendimin që
            e more sonte.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl leading-relaxed text-cream/90 sm:text-lg">
            Përgatiti rrobat. Vendose alarmin. Lëre telefonin anash. Nëse
            mundesh, caktohu me një vëlla.
          </p>
          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-cream/85">
            Kur të vijë koha, çohu, merr abdes dhe nisu. Ndoshta nuk do të jetë
            e lehtë, por nuk ke pse ta bësh vetëm dhe nuk ke pse të jesh i
            përsosur për të filluar.
          </p>
          <p className="mt-5 font-display text-xl text-gold sm:text-2xl">
            Vëlla, një vend në saf është edhe për ty.
          </p>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-cream/75 sm:text-base">
            Allahu na e bëftë të dashur namazin, na ndihmoftë ta ruajmë atë dhe
            na bashkoftë në adhurimin ndaj Tij.
          </p>
          <p className="mt-6 font-display text-xl text-gold sm:text-2xl">
            Shihemi në saf.
          </p>
          <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href="#sonte"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gold px-7 py-3 text-sm font-semibold text-night transition hover:bg-gold-deep"
            >
              Përgatitu sonte
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={openWhatsAppInvite}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-cream/40 px-7 py-3 text-sm font-semibold text-cream transition hover:border-gold hover:text-gold"
            >
              Fto një vëlla
              <Send className="h-4 w-4" />
            </button>
          </div>
        </Reveal>

        <div className="mt-16 flex flex-col items-center gap-2 border-t border-cream/15 pt-8 text-sm text-cream/75">
          <span className="font-display text-sm text-cream/85">
            Burrat e Sabahut
          </span>
          <span>Një mëngjes, një vendim, një hap më afër Allahut.</span>
        </div>
      </div>
    </footer>
  );
}
