import { useState } from "react";
import {
  BadgeCheck,
  ChevronDown,
  ExternalLink,
  Footprints,
  Gem,
  MoonStar,
  Shield,
  Sun,
  Users,
  type LucideIcon,
} from "lucide-react";
import Reveal from "./Reveal";

type Proof = {
  icon: LucideIcon;
  title: string;
  text: string;
  arabic?: string;
  quotation?: string;
  companion?: string;
  closing?: string;
  note?: string;
  sources: { label: string; link: string }[];
};

const proofs: Proof[] = [
  {
    icon: MoonStar,
    title: "Sikur të ishe falur tërë natën.",
    text: "Pejgamberi ﷺ ka thënë:",
    quotation:
      "“Kush e fal namazin e jacisë me xhemat, është sikur të jetë falur gjysmën e natës. Ndërsa kush e fal namazin e sabahut me xhemat, është sikur të jetë falur tërë natën.”",
    companion:
      "Një namaz që zgjat vetëm disa minuta mund të jetë shkak për një shpërblim madhështor. Ne shpesh e shohim zgjimin e hershëm si sakrificë, por harrojmë se çfarë shpërblimi mund të jetë duke na pritur. Mos e nënvlerëso asnjë sabah. Mos e nënvlerëso asnjë hap drejt xhamisë.",
    sources: [
      { label: "Sahih Muslim, 656a", link: "https://sunnah.com/muslim:656" },
    ],
  },
  {
    icon: BadgeCheck,
    title: "Një namaz i dëshmuar.",
    // [REVIEW] Replace this Quran translation only with reviewer-supplied published wording.
    text: "Allahu thotë në Kuran: “...Vërtet, falja e sabahut është e dëshmuar.”",
    // [REVIEW] Verify this paraphrase against the linked tafsir before publication.
    companion:
      "Në tefsirin e këtij ajeti, Ibn Kethiri shpjegon se në namazin e sabahut takohen engjëjt e natës dhe engjëjt e ditës.",
    closing:
      "Para se dita jote të fillojë, sabahu është tashmë një takim me vlerë të veçantë.",
    sources: [
      { label: "Kurani, El-Isra, 17:78", link: "https://quran.com/17/78" },
      {
        label: "Tefsiri i Ibn Kethirit",
        link: "https://quran.com/17:78/tafsirs/en-tafisr-ibn-kathir",
      },
    ],
  },
  {
    icon: Shield,
    // [REVIEW] Confirm this headline's scope before publication.
    title: "Mbrojtja e Allahut për atë që fal sabahun.",
    text: "Pejgamberi ﷺ ka thënë se kush e fal namazin e sabahut, është nën mbrojtjen e Allahut.",
    note: "Hadithi flet për atë që e fal sabahun. Nuk e kufizon këtë virtyt vetëm te falja në xhami ose me xhemat.",
    sources: [
      { label: "Sahih Muslim, 657", link: "https://sunnah.com/muslim:657" },
    ],
  },
  {
    icon: Gem,
    title: "Dy rekatet para farzit.",
    text: "Pejgamberi ﷺ ka thënë se dy rekatet sunet para farzit të sabahut janë më të mira se kjo botë dhe gjithçka që gjendet në të.",
    note: "Hadithi flet për dy rekatet sunet para farzit, jo për farzin e sabahut.",
    sources: [
      { label: "Sahih Muslim, 725a", link: "https://sunnah.com/muslim:725" },
    ],
  },
  {
    icon: MoonStar,
    // [REVIEW] Author and reviewer to decide whether to retain this hadith card.
    title: "Sikur ta dinim shpërblimin...",
    text: "Profeti ﷺ ka thënë:",
    arabic:
      "إِنَّ أَثْقَلَ صَلَاةٍ عَلَى الْمُنَافِقِينَ صَلَاةُ الْعِشَاءِ وَصَلَاةُ الْفَجْرِ، وَلَوْ يَعْلَمُونَ مَا فِيهِمَا لَأَتَوْهُمَا وَلَوْ حَبْوًا",
    quotation:
      "“Namazet më të rënda për hipokritët janë namazi i jacisë dhe namazi i sabahut. Sikur ta dinin shpërblimin që gjendet në to, do të vinin edhe duke u zvarritur.”",
    companion:
      "Sabahu nuk është thjesht një namaz që duhet kryer herët në mëngjes. Është një sprovë e sinqeritetit, e përkushtimit dhe e raportit tonë me Allahun. Kur është lehtë të flemë, por zgjedhim të ngrihemi për Allahun, po bëjmë një zgjedhje që ka vlerë të jashtëzakonshme.",
    note: "Mos e interpreto këtë hadith si leje për t’i quajtur të tjerët hipokritë. Është paralajmërim për secilin prej nesh që ta shqyrtojë gjendjen e vet.",
    sources: [
      { label: "Sahih el-Buhari, 657", link: "https://sunnah.com/bukhari:657" },
      { label: "Sahih Muslim, 651", link: "https://sunnah.com/muslim:651" },
    ],
  },
  {
    icon: Sun,
    title: "Sabahu dhe ikindia.",
    text: "Pejgamberi ﷺ ka thënë se kush i fal dy namazet e freskëta, sabahun dhe ikindinë, do të hyjë në Xhenet.",
    companion:
      "Sabahu është një prej dy namazeve që përmenden në këtë përgëzim madhështor.",
    sources: [
      { label: "Sahih el-Buhari, 574", link: "https://sunnah.com/bukhari:574" },
    ],
  },
  {
    icon: Footprints,
    title: "Çdo hap ka shpërblim.",
    text: "Pejgamberi ﷺ ka treguar se personit që merr abdes dhe niset për namaz në xhami, për çdo hap i ngritet një shkallë dhe i fshihet një mëkat; engjëjt luten për të derisa qëndron në vendin e faljes.",
    companion: "Mirësia fillon para se të arrish te dera e xhamisë.",
    note: "Ky hadith flet për virtytin e përgjithshëm të shkuarjes në xhami për namaz, jo vetëm për sabahun.",
    sources: [
      { label: "Sahih el-Buhari, 647", link: "https://sunnah.com/bukhari:647" },
    ],
  },
  {
    icon: Users,
    title: "Si e shihnin sahabët mungesën në namaz?",
    text: "Abdullah ibn Mesudi (Allahu qoftë i kënaqur me të), njëri prej sahabëve të mëdhenj, ka transmetuar:",
    arabic:
      "وَلَقَدْ رَأَيْتُنَا وَمَا يَتَخَلَّفُ عَنِ الصَّلَاةِ إِلَّا مُنَافِقٌ قَدْ عُلِمَ نِفَاقُهُ أَوْ مَرِيضٌ",
    quotation:
      "“Kam jetuar në një kohë kur askush nuk mungonte nga namazi, përveç një hipokriti, hipokrizia e të cilit ishte e njohur, ose një të sëmuri.”",
    companion:
      "Imagjinoje përkushtimin e atyre njerëzve. Për sahabët, namazi me xhemat nuk ishte një aktivitet që bëhej vetëm kur kishin kohë, kur kishin disponim apo kur nuk ishin të lodhur. Ishte pjesë e jetës së tyre dhe një nga shenjat e përkushtimit të tyre ndaj Allahut. Ai tregon se edhe i sëmuri vinte në namaz duke u mbështetur në dy persona, nëse kishte mundësi. Pastaj shton se i Dërguari i Allahut ﷺ ua kishte mësuar rrugët e udhëzimit dhe se prej tyre ishte falja e namazit në xhaminë ku thirrej ezani. Sot, ndonjëherë e kemi të vështirë të largohemi nga shtrati, ndërsa ata e kuptonin se çfarë vlere kishte të qëndroje në saf para Allahut.",
    closing:
      "Burrat e Sabahut duhet ta rikthejnë këtë frymë: xhamia të mos jetë vendi ku shkojmë vetëm kur na përshtatet, por një pjesë e pandashme e jetës sonë.",
    // [REVIEW] Verify the supplied narration and its context before publication.
    note:
      "Mos e interpreto këtë transmetim si leje për t’i quajtur të tjerët hipokritë. Lexoje si përshkrim të asaj që Ibn Mesudi dëshmoi.",
    sources: [
      { label: "Sahih Muslim, 654a", link: "https://sunnah.com/muslim:654a" },
    ],
  },
  {
    icon: Users,
    title: "Mos e humb vlerën e xhematit.",
    text: "Pejgamberi ﷺ ka treguar se namazi me xhemat është më i vlefshëm se namazi i falur vetëm me njëzet e shtatë shkallë.",
    companion:
      "Në saf nuk je vetëm. Je pjesë e një xhemati që është mbledhur për ta adhuruar Allahun.",
    note: "Ky është virtyt i përgjithshëm i namazit me xhemat, jo shpërblim ekskluziv për sabahun.",
    sources: [
      { label: "Sahih el-Buhari, 645", link: "https://sunnah.com/bukhari:645" },
    ],
  },
];

const proofOrder = [
  "Sahih Muslim, 656a",
  "Kurani, El-Isra, 17:78",
  "Sahih el-Buhari, 574",
  "Sahih el-Buhari, 645",
  "Sahih Muslim, 657",
  "Sahih Muslim, 725a",
  "Sahih el-Buhari, 647",
  "Sahih Muslim, 654a",
  "Sahih el-Buhari, 657",
];

const orderedProofs = proofOrder.map(
  (sourceLabel) =>
    proofs.find((proof) =>
      proof.sources.some((source) => source.label === sourceLabel),
    )!,
);

export default function WhySabah() {
  const [showMore, setShowMore] = useState(false);

  return (
    <section
      id="pse"
      aria-labelledby="why-sabah-title"
      className="bg-cream px-4 py-20 text-night sm:px-10 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal className="text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-deep sm:text-sm">
            Pse ia vlen të jesh në saf?
          </p>
          <h2
            id="why-sabah-title"
            className="mx-auto max-w-2xl font-display text-3xl leading-snug sm:text-5xl"
          >
            Një mirësi e madhe të pret në sabah.
          </h2>
          <p className="mx-auto mt-5 max-w-3xl leading-relaxed text-deep">
            E dimë, zgjimi herët nuk është gjithmonë i lehtë. Por sabahu na fton
            drejt një mirësie që ia vlen përpjekjen. Në Kuran dhe Sunet gjejmë
            dëshmi për vlerën e sabahut dhe të namazit me xhemat. Lexoji me
            kujdes, bashkë me burimet përkatëse.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5">
          {orderedProofs.slice(0, 4).map((p, i) => (
            <Reveal key={p.title} delay={Math.min(i, 4) * 60}>
              <article className="flex h-full flex-col rounded-3xl border border-deep/10 bg-white p-6 shadow-sm sm:p-8">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-night text-gold">
                  <p.icon className="h-6 w-6" strokeWidth={1.5} />
                </div>
                <h3 className="font-display text-xl sm:text-2xl">{p.title}</h3>
                <blockquote className="mt-4 text-[15px] leading-relaxed text-deep">
                  {p.text}
                </blockquote>
                {p.arabic && (
                  <p
                    lang="ar"
                    dir="rtl"
                    className="mt-4 font-arabic text-xl leading-[2] text-deep sm:text-2xl"
                  >
                    {p.arabic}
                  </p>
                )}
                {p.quotation && (
                  <blockquote className="mt-3 border-l-2 border-gold-deep pl-4 text-[15px] leading-relaxed text-deep">
                    {p.quotation}
                  </blockquote>
                )}
                {p.companion && (
                  <p className="mt-4 text-[15px] leading-relaxed text-deep/90">
                    {p.companion}
                  </p>
                )}
                {p.closing && (
                  <p className="mt-3 text-[15px] font-medium leading-relaxed text-deep">
                    {p.closing}
                  </p>
                )}
                {p.note && (
                  <p className="mt-4 border-l-2 border-gold-deep pl-4 text-sm leading-relaxed text-night/75">
                    {p.note}
                  </p>
                )}
                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
                  {p.sources.map((source) => (
                    <a
                      key={source.label}
                      href={source.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-1.5 py-2 text-sm font-semibold text-deep transition hover:text-night"
                    >
                      {source.label}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <div className="mt-5">
          <button
            type="button"
            aria-expanded={showMore}
            aria-controls="additional-proofs"
            onClick={() => setShowMore((value) => !value)}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-deep/20 px-5 py-2 text-sm font-semibold text-deep transition hover:bg-white"
          >
            {showMore ? "Mbylli dëshmitë shtesë" : "Shiko edhe 5 dëshmi"}
            <ChevronDown
              className={`h-4 w-4 transition-transform ${showMore ? "rotate-180" : ""}`}
            />
          </button>
        </div>
        <div
          id="additional-proofs"
          hidden={!showMore}
          className={showMore ? "mt-5 grid grid-cols-1 gap-5" : "hidden"}
        >
          {orderedProofs.slice(4).map((p) => (
            <Reveal key={p.title}>
              <article className="flex h-full flex-col rounded-3xl border border-deep/10 bg-white p-6 shadow-sm sm:p-8">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-night text-gold">
                  <p.icon className="h-6 w-6" strokeWidth={1.5} />
                </div>
                <h3 className="font-display text-xl sm:text-2xl">{p.title}</h3>
                <blockquote className="mt-4 text-[15px] leading-relaxed text-deep">
                  {p.text}
                </blockquote>
                {p.arabic && (
                  <p
                    lang="ar"
                    dir="rtl"
                    className="mt-4 font-arabic text-xl leading-[2] text-deep sm:text-2xl"
                  >
                    {p.arabic}
                  </p>
                )}
                {p.quotation && (
                  <blockquote className="mt-3 border-l-2 border-gold-deep pl-4 text-[15px] leading-relaxed text-deep">
                    {p.quotation}
                  </blockquote>
                )}
                {p.companion && (
                  <p className="mt-4 text-[15px] leading-relaxed text-deep/90">
                    {p.companion}
                  </p>
                )}
                {p.closing && (
                  <p className="mt-3 text-[15px] font-medium leading-relaxed text-deep">
                    {p.closing}
                  </p>
                )}
                {p.note && (
                  <p className="mt-4 border-l-2 border-gold-deep pl-4 text-sm leading-relaxed text-night/75">
                    {p.note}
                  </p>
                )}
                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
                  {p.sources.map((source) => (
                    <a
                      key={source.label}
                      href={source.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-1.5 py-2 text-sm font-semibold text-deep transition hover:text-night"
                    >
                      {source.label}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <p className="mt-10 font-display text-xl text-deep sm:text-2xl">
          Tash që e di vlerën, bëje hapin e parë.
        </p>
        <a
          href="#sonte"
          className="mt-5 inline-flex min-h-12 items-center justify-center rounded-full bg-night px-7 py-3 text-sm font-semibold text-cream transition hover:bg-deep"
        >
          Po vij në sabah
        </a>
      </div>
    </section>
  );
}
