import { MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { openWhatsAppInvite } from "@/lib/whatsapp";

export default function StickyActionBar() {
  const [shouldShow, setShouldShow] = useState(false);

  useEffect(() => {
    const hero = document.querySelector("header");
    const tonight = document.getElementById("sonte");
    const invite = document.getElementById("fto");
    if (!hero || !tonight || !invite) return;

    let heroVisible = true;
    let obstructedSectionVisible = false;

    const updateVisibility = () => {
      setShouldShow(!heroVisible && !obstructedSectionVisible);
    };

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === hero) heroVisible = entry.isIntersecting;
        if (entry.target === tonight || entry.target === invite) {
          if (entry.isIntersecting) {
            obstructedSectionVisible = true;
          } else {
            obstructedSectionVisible = [
              ...document.querySelectorAll("#sonte, #fto"),
            ].some((section) => {
              const bounds = section.getBoundingClientRect();
              return bounds.top < window.innerHeight && bounds.bottom > 0;
            });
          }
        }
      }
      updateVisibility();
    });

    observer.observe(hero);
    observer.observe(tonight);
    observer.observe(invite);
    return () => observer.disconnect();
  }, []);

  if (!shouldShow) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 bg-night/95 shadow-lg backdrop-blur sm:hidden">
      <div className="flex h-16 items-center gap-2 border-t border-cream/15 px-3">
        <a
          href="#sonte"
          className="inline-flex min-h-11 flex-1 items-center justify-center rounded-full bg-gold px-4 text-sm font-semibold text-night"
        >
          Po vij në sabah
        </a>
        <button
          type="button"
          onClick={openWhatsAppInvite}
          aria-label="Ftoje një vëlla"
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-cream/30 text-cream"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
      <div className="h-[env(safe-area-inset-bottom)]" aria-hidden="true" />
    </div>
  );
}
