import { Send } from "lucide-react";
import Reveal from "./Reveal";
import { openWhatsAppInvite } from "@/lib/whatsapp";

export default function Invite() {
  return (
    <section id="fto" className="bg-night px-4 py-20 sm:px-10 sm:py-28">
      <Reveal>
        <div className="mx-auto w-full max-w-3xl rounded-3xl border border-gold/25 bg-gradient-to-b from-deep/60 to-night p-6 text-center sm:p-12">
          <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gold/15 text-gold">
            <Send className="h-6 w-6" strokeWidth={1.5} />
          </div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-gold/80 sm:text-sm">
            Mos e lër të vijë vetëm
          </p>
          <h2 className="font-display text-3xl leading-snug text-white sm:text-4xl">
            Ndoshta dikujt i duhet vetëm ftesa jote.
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-relaxed text-cream/85">
            Mund të kesh një shok që dëshiron të fillojë, një vëlla që është
            larguar nga xhamia, ose dikë që e ka të vështirë të zgjohet vetëm.
            Mos i dërgo vetëm një link. Shkruaji: “A po vijmë bashkë?”
            Nganjëherë një ftesë e sinqertë është fillimi i një zakoni të mirë.
          </p>
          <button
            onClick={openWhatsAppInvite}
            className="mt-8 inline-flex min-h-12 items-center gap-2.5 rounded-full bg-[#25D366] px-8 py-4 text-sm font-semibold text-night shadow-lg shadow-[#25D366]/20 transition hover:brightness-110"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5 fill-current"
              aria-hidden="true"
            >
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.22-8.23 8.22m4.52-6.16c-.25-.13-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.13-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.24-.01-.38.11-.5.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.24-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.6.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.29" />
            </svg>
            Ftoje një vëlla në WhatsApp
          </button>
          <p className="mt-5 text-sm text-cream/75">
            Hapet WhatsApp me një mesazh të gatshëm, bashkë me lidhjen e faqes.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
