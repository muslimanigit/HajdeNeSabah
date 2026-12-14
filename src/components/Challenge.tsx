import { useEffect, useState } from "react";
import { Check, Flame, MessageCircle, RotateCcw } from "lucide-react";
import Reveal from "./Reveal";
import { openWhatsAppInvite } from "@/lib/whatsapp";

const SONTE_STORAGE_KEY = "burrat-e-sabahut-sonte";
const STORAGE_KEY = "burrat-e-sabahut-sfida";

const tonightSteps = [
  "Rrobat dhe gjërat për xhami janë gati.",
  "Alarmi është vendosur dhe telefoni është larg shtratit.",
  "I kam shkruar një vëllai: ‘A po vijmë bashkë?’",
];

const days = [
  {
    title: "Bëje hapin e parë.",
    detail: "Sonte përgatiti rrobat dhe vendose alarmin.",
  },
  {
    title: "Përsërite vendimin.",
    detail: "Mos prit motivim të ri; mbështetu te vendimi që more.",
  },
  {
    title: "Fto një vëlla.",
    detail: "Bëjeni më të lehtë për njëri-tjetrin.",
  },
  {
    title: "Përgatitu më herët.",
    detail: "Largoje telefonin dhe fli me kohë.",
  },
  {
    title: "Vazhdo me përulësi.",
    detail: "Falënderoje Allahun për mundësinë.",
  },
  {
    title: "Mos u ndal.",
    detail: "Edhe kur është e vështirë, bëje përpjekjen tënde.",
  },
  {
    title: "Shiko sa larg ke ardhur.",
    detail: "Mos e mbyll këtu; vazhdo hap pas hapi.",
  },
];

function loadChecks(storageKey: string, count: number): boolean[] {
  try {
    const raw = localStorage.getItem(storageKey);
    if (raw) {
      const parsed: unknown = JSON.parse(raw);
      if (
        Array.isArray(parsed) &&
        parsed.length === count &&
        parsed.every((v) => typeof v === "boolean")
      ) {
        return parsed;
      }
    }
  } catch {
    // corrupted data falls through to a fresh start
  }
  return Array.from({ length: count }, () => false);
}

export default function Challenge() {
  const [tonightDone, setTonightDone] = useState<boolean[]>(() =>
    loadChecks(SONTE_STORAGE_KEY, tonightSteps.length),
  );
  const [done, setDone] = useState<boolean[]>(() =>
    loadChecks(STORAGE_KEY, days.length),
  );

  useEffect(() => {
    try {
      localStorage.setItem(SONTE_STORAGE_KEY, JSON.stringify(tonightDone));
    } catch {
      // Storage may be unavailable in private browsing or restricted contexts.
    }
  }, [tonightDone]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(done));
    } catch {
      // Storage may be unavailable in private browsing or restricted contexts.
    }
  }, [done]);

  const count = done.filter(Boolean).length;
  const complete = count === days.length;
  const tonightComplete = tonightDone.every(Boolean);

  const toggle = (i: number) =>
    setDone((prev) => prev.map((v, idx) => (idx === i ? !v : v)));

  const reset = () => setDone(days.map(() => false));
  const toggleTonight = (i: number) =>
    setTonightDone((prev) => prev.map((v, idx) => (idx === i ? !v : v)));
  const resetTonight = () => setTonightDone(tonightSteps.map(() => false));

  return (
    <section
      id="sonte"
      className="bg-cream px-4 py-16 text-night sm:px-10 sm:py-24"
    >
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-deep sm:text-sm">
            Sonte
          </p>
          <h2 className="font-display text-3xl leading-snug sm:text-5xl">
            Vendimi yt fillon sonte.
          </h2>
          <p className="mt-4 max-w-xl leading-relaxed text-deep">
            Mos prit motivimin e mëngjesit. Bëji tri gjëra të vogla para gjumit,
            që nesër të jetë më e lehtë të ngrihesh.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-8 rounded-3xl border border-deep/10 bg-white p-5 shadow-sm sm:p-8">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-semibold text-night/80">
                Përgatitu për nesër
              </p>
              {tonightDone.some(Boolean) && (
                <button
                  type="button"
                  onClick={resetTonight}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-night/75 transition hover:bg-night/5 hover:text-night"
                >
                  <RotateCcw className="h-4 w-4" />
                  Rifillo
                </button>
              )}
            </div>
            <ul className="mt-4 space-y-3">
              {tonightSteps.map((step, index) => (
                <li key={step}>
                  <button
                    type="button"
                    onClick={() => toggleTonight(index)}
                    aria-pressed={tonightDone[index]}
                    className={`flex min-h-16 w-full items-center gap-4 rounded-2xl border p-4 text-left transition ${
                      tonightDone[index]
                        ? "border-deep/25 bg-deep/5"
                        : "border-night/10 bg-white hover:border-deep/30 hover:bg-cream/60"
                    }`}
                  >
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border ${
                        tonightDone[index]
                          ? "border-deep bg-deep text-gold"
                          : "border-night/25 text-night/75"
                      }`}
                    >
                      {tonightDone[index] ? (
                        <Check className="h-4 w-4" />
                      ) : (
                        index + 1
                      )}
                    </span>
                    <span className="text-[15px] leading-relaxed">{step}</span>
                  </button>
                  {index === 2 && (
                    <button
                      type="button"
                      onClick={openWhatsAppInvite}
                      className="ml-12 mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-deep underline decoration-deep/30 underline-offset-4 hover:text-night"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Shkruaji një vëllai në WhatsApp
                    </button>
                  )}
                </li>
              ))}
            </ul>
            {tonightComplete && (
              <p className="mt-5 rounded-2xl bg-deep/10 p-4 text-[15px] font-medium leading-relaxed text-night">
                Je gati. Nesër, kur ta dëgjosh ezanin, ngrihu. Shihemi në saf.
              </p>
            )}
            <p className="mt-4 text-sm leading-relaxed text-night/75">
              Kjo është një listë personale, jo obligim fetar dhe nuk matet.
              Ruhet vetëm në pajisjen tënde.
            </p>
          </div>
        </Reveal>

        <div id="sfida" className="scroll-mt-6 pt-14">
          <Reveal>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-deep sm:text-sm">
              Sfidë personale
            </p>
            <h3 className="font-display text-2xl leading-snug sm:text-4xl">
              Pastaj, shtatë mëngjese.
            </h3>
            <p className="mt-3 max-w-xl leading-relaxed text-deep">
              Mos mendo për gjithë jetën. Fillo me shtatë ditë. Përpiqu ta
              falësh sabahun në xhami me xhemat, sipas mundësisë dhe rrethanave
              të tua.
            </p>
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-7 w-full rounded-3xl border border-deep/10 bg-white p-5 shadow-sm sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <Flame
                    className={`h-5 w-5 ${count > 0 ? "text-gold-deep" : "text-deep/80"}`}
                  />
                  <span className="text-sm font-semibold">
                    {count}/{days.length} ditë
                  </span>
                </div>
                {count > 0 && (
                  <button
                    type="button"
                    onClick={reset}
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium text-night/75 transition hover:bg-night/5 hover:text-night"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Rifillo
                  </button>
                )}
              </div>

              <div
                role="progressbar"
                aria-valuenow={count}
                aria-valuemin={0}
                aria-valuemax={days.length}
                className="mt-4 h-2.5 overflow-hidden rounded-full bg-night/10"
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-deep to-gold-deep transition-all duration-500"
                  style={{ width: `${(count / days.length) * 100}%` }}
                />
              </div>

              <p className="mt-6 text-[15px] text-night/75">
                Çdo hap ka rëndësi. Shënoji mëngjeset kur ia dole.
              </p>

              <ul id="challenge-days" className="mt-4 space-y-3">
                {days.map((day, i) => (
                  <li key={day.title}>
                    <button
                      type="button"
                      onClick={() => toggle(i)}
                      aria-pressed={done[i]}
                      className={`flex min-h-16 w-full items-center gap-4 rounded-2xl border p-4 text-left transition ${
                        done[i]
                          ? "border-deep/20 bg-deep/5"
                          : "border-night/10 bg-white hover:border-deep/30 hover:bg-cream/60"
                      }`}
                    >
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border ${
                          done[i]
                            ? "border-deep bg-deep text-gold"
                            : "border-night/25 text-night/75"
                        }`}
                      >
                        {done[i] ? (
                          <Check className="h-4 w-4" strokeWidth={2.5} />
                        ) : (
                          i + 1
                        )}
                      </span>
                      <span>
                        <span className="block text-sm font-semibold uppercase tracking-wider text-night/75">
                          Dita {i + 1}
                        </span>
                        <span
                          className={`block text-[15px] font-medium ${done[i] ? "text-night/75 line-through" : "text-night"}`}
                        >
                          {day.title}
                        </span>
                        <span className="mt-1 block text-[15px] leading-relaxed text-night/80">
                          {day.detail}
                        </span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>

              {complete && (
                <div className="mt-6 rounded-2xl bg-night p-5 text-center">
                  <p className="font-display text-lg text-gold">
                    E përfundove këtë sfidë. Vazhdo hap pas hapi, sipas
                    mundësisë.
                  </p>
                </div>
              )}
            </div>
          </Reveal>
          <p className="mt-4 text-sm leading-relaxed text-night/75">
            Kjo sfidë është mjet motivues, jo obligim fetar, garanci shpërblimi
            apo matje e devotshmërisë. Progresi ruhet lokalisht vetëm në
            pajisjen tënde.
          </p>
        </div>
      </div>
    </section>
  );
}
