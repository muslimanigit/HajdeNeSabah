import { ExternalLink } from "lucide-react";
import Reveal from "./Reveal";

// [REVIEW] Verify all Albanian Quran translations against a published translation before launch.
const supportingVerses = [
  {
    title: "Përmendja e Allahut në mëngjes dhe mbrëmje",
    arabic:
      "وَاذْكُر رَّبَّكَ فِي نَفْسِكَ تَضَرُّعًا وَخِيفَةً وَدُونَ الْجَهْرِ مِنَ الْقَوْلِ بِالْغُدُوِّ وَالْآصَالِ وَلَا تَكُن مِّنَ الْغَافِلِينَ",
    translation:
      "Kujtoje Zotin tënd në veten tënde, me përulje dhe frikë-respekt, pa e ngritur zërin, në mëngjes dhe në mbrëmje, dhe mos u bëj prej të shkujdesurve!",
    reference: "Kurani, El-A’raf, 7:205",
    link: "https://quran.com/7/205",
  },
  {
    title: "Përmendeni Allahun shumë",
    arabic:
      "يَا أَيُّهَا الَّذِينَ آمَنُوا اذْكُرُوا اللَّهَ ذِكْرًا كَثِيرًا ۝ وَسَبِّحُوهُ بُكْرَةً وَأَصِيلًا",
    translation:
      "O ju që keni besuar! Përmendeni Allahun shumë! Dhe madhërojeni Atë në mëngjes dhe në mbrëmje!",
    reference: "Kurani, El-Ahzab, 33:41–42",
    link: "https://quran.com/33/41-42",
  },
  {
    title: "Burrat dhe gratë që e përmendin Allahun",
    arabic:
      "وَالذَّاكِرِينَ اللَّهَ كَثِيرًا وَالذَّاكِرَاتِ أَعَدَّ اللَّهُ لَهُم مَّغْفِرَةً وَأَجْرًا عَظِيمًا",
    translation:
      "...Edhe për burrat që e përmendin Allahun shumë dhe për gratë që e përmendin Allahun shumë, Allahu ka përgatitur falje dhe shpërblim të madh.",
    reference: "Kurani, El-Ahzab, 33:35",
    link: "https://quran.com/33/35",
  },
];

export default function QuranIdentity() {
  return (
    <section
      id="ajete"
      aria-labelledby="quran-identity-title"
      className="bg-deep px-4 py-20 text-cream sm:px-10 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-gold/85">
            Identiteti shpirtëror i Burrave të Sabahut
          </p>
          <h2
            id="quran-identity-title"
            className="max-w-3xl font-display text-3xl leading-snug text-white sm:text-5xl"
          >
            Burra që nuk i largon dynjaja nga përmendja e Allahut.
          </h2>
        </Reveal>

        <Reveal delay={100}>
          <article className="mt-10 rounded-3xl border border-gold/25 bg-night/60 p-6 sm:p-10">
            <p className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-gold">
              Motoja kuranore · En-Nur, 24:36–37
            </p>
            <p
              lang="ar"
              dir="rtl"
              className="font-arabic text-2xl leading-[2] text-gold sm:text-3xl"
            >
              فِي بُيُوتٍ أَذِنَ اللَّهُ أَن تُرْفَعَ وَيُذْكَرَ فِيهَا اسْمُهُ
              يُسَبِّحُ لَهُ فِيهَا بِالْغُدُوِّ وَالْآصَالِ
            </p>
            <p
              lang="ar"
              dir="rtl"
              className="mt-3 font-arabic text-2xl leading-[2] text-gold sm:text-3xl"
            >
              رِجَالٌ لَّا تُلْهِيهِمْ تِجَارَةٌ وَلَا بَيْعٌ عَن ذِكْرِ اللَّهِ
              وَإِقَامِ الصَّلَاةِ وَإِيتَاءِ الزَّكَاةِ يَخَافُونَ يَوْمًا
              تَتَقَلَّبُ فِيهِ الْقُلُوبُ وَالْأَبْصَارُ
            </p>
            <div className="mt-8 space-y-4 border-t border-cream/15 pt-6 leading-relaxed text-cream/90">
              <p>
                “Në ato shtëpi (xhami), të cilat Allahu ka urdhëruar të ngrihen
                dhe në to të përmendet emri i Tij, Atë e madhërojnë në mëngjes
                dhe në mbrëmje.”
              </p>
              <p>
                “Burra, të cilët as tregtia e as shitblerja nuk i pengon nga
                përmendja e Allahut, falja e namazit dhe dhënia e zekatit. Ata i
                frikësohen një Dite, në të cilën do të tronditen zemrat dhe
                shikimet.”
              </p>
            </div>
            <p className="mt-6 border-l-2 border-gold/60 pl-4 text-sm leading-relaxed text-cream/80">
              Ajetet përshkruajnë përkushtimin ndaj Allahut dhe namazit në
              përgjithësi; nuk flasin vetëm për namazin e sabahut me xhemat.
            </p>
            <a
              href="https://quran.com/24/36-37"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-11 items-center gap-1.5 py-2 text-sm font-semibold text-gold transition hover:text-white"
            >
              Kurani, En-Nur, 24:36–37
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </article>
        </Reveal>

        <div className="mt-6 grid grid-cols-1 gap-6">
          {supportingVerses.map((verse, index) => (
            <Reveal key={verse.reference} delay={index * 100}>
              <article className="rounded-3xl border border-cream/10 bg-night/35 p-6 sm:p-8">
                <h3 className="font-display text-xl text-white sm:text-2xl">
                  {verse.title}
                </h3>
                <p
                  lang="ar"
                  dir="rtl"
                  className="mt-5 font-arabic text-xl leading-[2] text-gold sm:text-2xl"
                >
                  {verse.arabic}
                </p>
                <p className="mt-5 leading-relaxed text-cream/85">
                  “{verse.translation}”
                </p>
                <a
                  href={verse.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex min-h-11 items-center gap-1.5 py-2 text-sm font-semibold text-gold transition hover:text-white"
                >
                  {verse.reference}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
