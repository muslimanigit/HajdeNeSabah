import { Users } from "lucide-react";
import Reveal from "./Reveal";
import communityImage from "@/assets/community-prayer-1200.jpg";

export default function Brotherhood() {
  return (
    <section className="relative overflow-hidden bg-deep px-6 py-20 sm:px-10 sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <img
            src={communityImage}
            alt="Besimtarë në namaz brenda xhamisë"
            loading="lazy"
            className="aspect-[4/3] w-full rounded-3xl object-cover shadow-2xl shadow-black/30"
          />
        </Reveal>

        <Reveal delay={120}>
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/15 text-gold">
            <Users className="h-6 w-6" strokeWidth={1.5} />
          </div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-gold/80 sm:text-sm">
            Nuk po shkon vetëm
          </p>
          <h2 className="font-display text-3xl leading-snug text-white sm:text-4xl">
            Safi ka vend edhe për ty.
          </h2>
          <div className="mt-5 space-y-4 leading-relaxed text-cream/85">
            <p>
              Xhamia nuk është vend vetëm për ata që i njohin të gjithë, që
              vijnë çdo ditë apo që nuk kanë asnjë vështirësi.
            </p>
            <p>
              Është vendi ku vijmë për ta adhuruar Allahun. Aty qëndrojmë krah
              për krah, pa pasur rëndësi puna, pasuria apo pozita jonë.
            </p>
            <p>
              Ndoshta sot ti ke nevojë për një vëlla që të të zgjojë. Nesër mund
              të jesh ti ai që e zgjon dikë tjetër.
            </p>
            <p>
              Mos prit që dikush të të ftojë. Dhe nëse ke mundësi, mos e lër një
              vëlla të vijë vetëm.
            </p>
          </div>
          <p className="mt-8 font-display text-lg italic leading-relaxed text-gold sm:text-xl">
            Nesër dua të jem aty. Dhe nuk dua të shkoj vetëm.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
