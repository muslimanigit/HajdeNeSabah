import {
  AlarmClock,
  Bed,
  BellRing,
  BriefcaseBusiness,
  CalendarClock,
  ChevronDown,
  CloudSnow,
  DoorOpen,
  ExternalLink,
  Footprints,
  Heart,
  Home,
  MapPin,
  Moon,
  RefreshCw,
  UserRound,
  Users,
  type LucideIcon,
} from "lucide-react";
import Reveal from "./Reveal";

type Source = { label: string; link: string };
type Excuse = {
  icon: LucideIcon;
  quote: string;
  paragraphs: string[];
  tips?: string[];
  reminder?: string;
  sources?: Source[];
  highlight: string;
};

const excuses: Excuse[] = [
  {
    icon: BriefcaseBusiness,
    quote: "Jam shumë i lodhur nga puna…",
    paragraphs: [
      "E kuptojmë, vëlla. Kur dita është e gjatë dhe përgjegjësitë nuk mbarojnë, shtrati në fund të natës duket si e vetmja gjë që të duhet.",
      "Mos e lër lodhjen të vendosë çdo natë për ty. Fli pak më herët, përfundoji punët e panevojshme më shpejt dhe largoje telefonin para gjumit.",
    ],
    tips: ["Sonte bëje një ndryshim të vogël në rutinën e mbrëmjes."],
    reminder:
      "Nuk po të kërkojmë të mos lodhesh; po të ftojmë të përgatitesh që sonte.",
    highlight:
      "Sonte bëje një ndryshim të vogël. Nesër provoje sabahun në xhami.",
  },
  {
    icon: AlarmClock,
    quote: "Edhe pesë minuta po fle…",
    paragraphs: [
      "E njohim atë zë: “Edhe pak...” Pastaj alarmi shtyhet përsëri dhe mëngjesi ikën.",
      "Mos e lër vendimin për momentin kur je ende në gjumë. Merre sonte. Vendose telefonin larg shtratit dhe, kur të bjerë alarmi, ngrihu pa negociuar me veten.",
    ],
    tips: ["Vendose telefonin larg shtratit para se të flesh."],
    reminder: "Vendimin për t’u ngritur mund ta marrësh sonte.",
    highlight: "Mos vendos në mëngjes atë që mund ta vendosësh sonte.",
  },
  {
    icon: BellRing,
    quote: "Nuk po më del gjumi, edhe nëse e vendos alarmin…",
    paragraphs: [
      "Ndoshta një alarm nuk po mjafton. Ndrysho mënyrën si përgatitesh, jo vetëm zërin e alarmit.",
    ],
    tips: [
      "Vendose telefonin larg shtratit.",
      "Përdor dy alarme.",
      "Fli në një orar sa më të rregullt.",
      "Përgatiti rrobat dhe gjërat që të duhen.",
      "Kërko nga një familjar ose shok të të zgjojë.",
      "Nëse mundesh, caktohu me një vëlla që të shkoni bashkë.",
    ],
    reminder: "Merri masat dhe kërko ndihmën e Allahut.",
    highlight:
      "Mos u mbështet vetëm te alarmi. Krijo një plan që të ndihmon të ngrihesh.",
  },
  {
    icon: Users,
    quote: "Nuk kam kë të shkoj me të…",
    paragraphs: [
      "Ndoshta shokët e tu nuk zgjohen për sabah. Ndoshta nuk njeh askënd që shkon në të njëjtën xhami. Por ndoshta edhe dikush tjetër po mendon të njëjtën gjë për ty.",
      "Ftoje një vëlla, një fqinj, një kushëri ose një koleg. Nëse askush nuk mundet, mos e shty fillimin vetëm pse nuk ke shoqëri.",
    ],
    tips: ["Shkruaji një vëllai sonte dhe pyete nëse vjen bashkë me ty."],
    reminder: "Ndoshta edhe dikush tjetër po pret një ftesë si kjo.",
    highlight:
      "Bëhu ti ai që e nis ftesën. Ndoshta një vëlla tjetër ka pritur pikërisht ty.",
  },
  {
    icon: MapPin,
    quote: "Xhamia është larg shtëpisë…",
    paragraphs: [
      "E kuptojmë. Jo të gjithë e kanë xhaminë afër dhe jo të gjithë kanë të njëjtat mundësi.",
      "Nëse mundesh të shkosh, planifikoje rrugën që në mbrëmje. Përgatiti rrobat, llogarite kohën dhe shiko nëse mund të bashkohesh me dikë që shkon në të njëjtën xhami. Mos e mat veten me dikë që e ka xhaminë dy hapa larg.",
    ],
    tips: [
      "Përgatiti rrobat dhe gjërat e nevojshme që në mbrëmje.",
      "Llogarite kohën e ecjes dhe planifikoje daljen.",
      "Bëje atë që ke mundësi, me sinqeritet.",
    ],
    reminder: "Mos e mat mundësinë tënde me rrugën e dikujt tjetër.",
    highlight:
      "Nëse mundesh të nisesh, mos e shty vetëm ngaqë rruga kërkon pak përgatitje.",
  },
  {
    icon: CloudSnow,
    quote: "Është shumë ftohtë në mëngjes…",
    paragraphs: [
      "Po, ka mëngjese kur i ftohti ta vështirëson daljen. Nuk ka nevojë të shtiremi sikur është e lehtë.",
    ],
    tips: [
      "Lëri rrobat e ngrohta gati.",
      "Përgatiti çorapet dhe këpucët.",
      "Kontrollo motin para gjumit.",
      "Mos humb kohë duke kërkuar gjërat në mëngjes.",
    ],
    reminder: "Përgatitja sonte mund ta lehtësojë daljen nesër.",
    highlight:
      "Përgatitu sonte, që i ftohti të mos ta marrë vendimin në mëngjes.",
  },
  {
    icon: Home,
    quote: "Jam mësuar të falem në shtëpi…",
    paragraphs: [
      "Zakonet krijohen me kohë, prandaj edhe ndryshimi kërkon përpjekje. Nëse je mësuar ta falësh sabahun në shtëpi, provo të planifikosh një mëngjes në xhami dhe pastaj vazhdo hap pas hapi.",
      "Pejgamberi ﷺ ka treguar se namazi me xhemat ka vlerë shumë më të madhe se namazi i falur vetëm.",
    ],
    sources: [
      { label: "Sahih el-Buhari, 645", link: "https://sunnah.com/bukhari:645" },
    ],
    tips: [
      "Planifiko një mëngjes për të shkuar në xhami dhe vazhdo hap pas hapi.",
    ],
    reminder: "Namazi me xhemat ka vlerë të veçantë.",
    highlight: "Mos e nënvlerëso një hap të vogël drejt një zakoni më të mirë.",
  },
  {
    icon: Heart,
    quote: "Nuk jam aq i devotshëm sa të vij në xhami…",
    paragraphs: [
      "Vëlla, mos e bind veten se duhet të jesh i përsosur para se të hysh në xhami. Nuk po vjen sepse je pa gabime. Po vjen sepse ke nevojë për Allahun, siç kemi nevojë të gjithë.",
      "Mos e krahaso veten me ata që i sheh në saf. Nuk e di rrugëtimin e tyre dhe ata nuk kanë nevojë ta gjykojnë tëndin.",
    ],
    tips: ["Eja me sinqeritet dhe kërko nga Allahu të të përmirësojë."],
    reminder:
      "Xhamia është vend adhurimi për njerëz që kanë nevojë për Allahun.",
    highlight:
      "Mos prit të bëhesh më i mirë për të ardhur. Eja me sinqeritet dhe kërko nga Allahu të të përmirësojë.",
  },
  {
    icon: DoorOpen,
    quote: "Ndihem i huaj, nuk di si sillen në xhami…",
    paragraphs: [
      "E kuptojmë. Kur nuk je mësuar, hapi i parë mund të duket më i madh se sa është.",
    ],
    // [REVIEW] Confirm the practical mosque-etiquette guidance before publication.
    tips: [
      "Hyr, përshëndeti vëllezërit, qëndro në saf dhe ndiq imamin. Nëse nuk je i sigurt për diçka, pyet një vëlla ose imamin pas namazit.",
    ],
    reminder: "Nuk ke nevojë t’i dish të gjitha para se të shkosh.",
    highlight:
      "Nuk ke nevojë t’i dish të gjitha për të ardhur. Eja dhe mëso hap pas hapi.",
  },
  {
    icon: Users,
    quote: "Kam shumë angazhime dhe obligime familjare…",
    paragraphs: [
      "Puna, familja dhe kujdesi për fëmijët janë përgjegjësi reale. Ka net kur dikush duhet të kujdeset për familjen, kur fëmija nuk fle ose kur lodhja është e madhe.",
      "Mos e neglizho familjen dhe mos e ngarko veten përtej mundësive. Shiko ku mund të organizohesh më mirë: përgatiti gjërat më herët, ndaje përgjegjësinë kur është e mundur dhe planifiko gjumin.",
    ],
    tips: [
      "Përgatiti gjërat më herët dhe planifiko gjumin sipas rrethanave të tua.",
    ],
    reminder: "Organizohu sipas mundësive, pa e neglizhuar familjen.",
    highlight:
      "Mos kërko një jetë pa përgjegjësi. Kërko një mënyrë të mençur për t’i dhënë namazit vendin që meriton.",
  },
  {
    icon: Moon,
    quote: "Nuk e di a ia vlen të zgjohem kaq herët…",
    paragraphs: [
      "Pejgamberi ﷺ na ka treguar se kush e fal sabahun me xhemat, është sikur të ishte falur tërë natën.",
      "Kujtoje këtë përgëzim kur alarmi të duket i rëndë.",
    ],
    sources: [
      { label: "Sahih Muslim, 656a", link: "https://sunnah.com/muslim:656" },
    ],
    tips: ["Përgatitu që sonte për sabahun e ardhshëm."],
    reminder:
      "Kush e fal sabahun me xhemat, është sikur të ishte falur tërë natën.",
    highlight: "Po, ia vlen të përgatitesh që sonte.",
  },
  {
    icon: CalendarClock,
    quote: "Do të filloj nga java tjetër…",
    paragraphs: [
      "Java tjetër. Muaji tjetër. Kur të kem më pak punë. Kur të përmirësohet moti. Sa herë e kemi shtyrë një ndryshim të mirë duke pritur momentin e përsosur?",
      "Nuk ke nevojë të presësh të hënën, fillimin e muajit apo një datë të veçantë.",
    ],
    tips: ["Përgatiti rrobat, vendose alarmin dhe shkruaji një vëllai sonte."],
    reminder: "Nuk ke nevojë të presësh të hënën apo një datë të veçantë.",
    highlight: "Mos e shty një hap të mirë që mund ta bësh që sonte.",
  },
  {
    icon: RefreshCw,
    quote: "Kam frikë se nuk do të mund ta mbaj këtë rutinë…",
    paragraphs: [
      "Nuk ke nevojë ta zgjidhësh sot se si do të jenë të gjithë muajt e ardhshëm. Përqendrohu te sabahu i radhës.",
      "Nëse një ditë nuk ia del, mos e kthe një pengesë në arsye për t’u dorëzuar. Kthehu te përpjekja dhe vazhdo.",
      "Pejgamberi ﷺ ka treguar se veprat më të dashura tek Allahu janë ato që vazhdojnë, edhe nëse janë të pakta.",
    ],
    sources: [
      {
        label: "Sahih el-Buhari, 6464",
        link: "https://sunnah.com/bukhari:6464",
      },
      { label: "Sahih Muslim, 783", link: "https://sunnah.com/muslim:783" },
    ],
    tips: [
      "Përqendrohu te sabahu i radhës dhe kthehu te përpjekja nëse një ditë nuk ia del.",
    ],
    reminder:
      "Pejgamberi ﷺ ka treguar se veprat e vazhdueshme, edhe kur janë të pakta, janë të dashura tek Allahu.",
    highlight: "Mos kërko përsosmëri. Kërko sinqeritet dhe qëndrueshmëri.",
  },
  {
    icon: UserRound,
    quote: "Më vjen turp të shkoj, sepse kam kohë që nuk vij…",
    paragraphs: [
      "Ndoshta ke munguar për një kohë të gjatë. Ndoshta mendon se dikush do të të pyesë ku ke qenë.",
      "Mos e lër turpin të bëhet një mur mes teje dhe xhamisë. Nuk ke nevojë të japësh shpjegime për vendimin tënd për t’u kthyer. Hyr, përshëndeti vëllezërit dhe gjeje vendin tënd në saf.",
    ],
    tips: [
      "Hyr dhe gjeje vendin tënd në saf; nuk ke nevojë të japësh shpjegime.",
    ],
    reminder:
      "Nuk ke nevojë të japësh shpjegime për vendimin tënd për t’u kthyer.",
    highlight: "Nuk ka nevojë për fjalë të mëdha. Thjesht kthehu.",
  },
  {
    icon: Footprints,
    quote: "Nuk ndihem i motivuar…",
    paragraphs: [
      "Motivimi ndryshon. Ka ditë kur ndihesh i gatshëm dhe ditë kur nuk ndien asgjë të veçantë.",
      "Mos e lër çdo vendim vetëm në dorë të ndjenjës së momentit. Përgatitu paraprakisht, krijo një rutinë dhe kërko mbështetjen e një vëllai.",
    ],
    tips: ["Përgatitu paraprakisht dhe kërko mbështetjen e një vëllai."],
    reminder: "Motivimi ndryshon; një plan i thjeshtë mund të të ndihmojë.",
    highlight: "Nuk ke nevojë të presësh motivimin për ta bërë hapin e parë.",
  },
  {
    icon: Bed,
    quote: "Një ditë pa sabah në xhami nuk bën shumë dallim…",
    paragraphs: [
      "Ndonjëherë një ditë e vështirë është thjesht një ditë e vështirë. Por kur e shtyjmë vazhdimisht, mungesa mund të bëhet zakon.",
      "Mos e përdor këtë mendim për ta dënuar veten. Përdore si kujtesë që mundësia e radhës ka rëndësi.",
    ],
    tips: ["Ktheje vëmendjen te sabahu i ardhshëm dhe përgatitu sonte."],
    reminder: "Mundësia e radhës ka rëndësi.",
    highlight: "Mos u ndal te ajo që kaloi. Përgatitu për sabahun e ardhshëm.",
  },
];

const objectionOrder = [
  "Jam shumë i lodhur nga puna…",
  "Edhe pesë minuta po fle…",
  "Nuk po më del gjumi, edhe nëse e vendos alarmin…",
  "Nuk kam kë të shkoj me të…",
  "Më vjen turp të shkoj, sepse kam kohë që nuk vij…",
  "Nuk jam aq i devotshëm sa të vij në xhami…",
  "Jam mësuar të falem në shtëpi…",
  "Ndihem i huaj, nuk di si sillen në xhami…",
  "Xhamia është larg shtëpisë…",
  "Është shumë ftohtë në mëngjes…",
  "Kam shumë angazhime dhe obligime familjare…",
  "Nuk ndihem i motivuar…",
  "Do të filloj nga java tjetër…",
  "Kam frikë se nuk do të mund ta mbaj këtë rutinë…",
  "Nuk e di a ia vlen të zgjohem kaq herët…",
  "Një ditë pa sabah në xhami nuk bën shumë dallim…",
];

const orderedExcuses = objectionOrder.map(
  (quote) => excuses.find((excuse) => excuse.quote === quote)!,
);

export default function Excuses() {
  return (
    <section
      id="arsyetimet"
      aria-labelledby="excuses-title"
      className="bg-night px-4 py-20 sm:px-10 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-gold/80 sm:text-sm">
            E dimë që nuk është gjithmonë e lehtë
          </p>
          <h2
            id="excuses-title"
            className="max-w-2xl font-display text-3xl leading-snug text-white sm:text-5xl"
          >
            Ndoshta edhe ti e ke një arsye...
          </h2>
          <div className="mt-4 max-w-2xl space-y-3 text-sm leading-relaxed text-cream/75 sm:text-base">
            <p>
              Ndoshta je i lodhur. Ndoshta ke fjetur vonë. Ndoshta alarmi bie
              dhe ti e shtyn edhe pesë minuta. Nuk je i vetmi; shumë prej nesh e
              njohin atë moment kur shtrati duket më i rehatshëm se gjithçka
              tjetër.
            </p>
            <p>
              Nuk duhet të presësh që të bëhet e lehtë për të filluar. Lute
              Allahun, përgatitu që sonte dhe provoje sabahun e ardhshëm.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4">
          {orderedExcuses.map((excuse, index) => (
            <Reveal key={excuse.quote} delay={Math.min(index, 4) * 60}>
              <details className="group rounded-2xl border border-cream/10 bg-deep/40 transition-colors open:border-gold/30">
                <summary className="flex min-h-16 cursor-pointer list-none items-center gap-4 p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold [&::-webkit-details-marker]:hidden sm:p-6">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold/15 text-gold">
                    <excuse.icon className="h-5 w-5" strokeWidth={1.5} />
                  </span>
                  <span className="flex-1 font-display text-lg leading-snug text-gold sm:text-xl">
                    {excuse.quote}
                  </span>
                  <ChevronDown className="h-5 w-5 shrink-0 text-cream/80 transition-transform group-open:rotate-180" />
                </summary>
                <div className="space-y-4 border-t border-cream/10 px-5 pb-6 pt-5 sm:px-6 sm:pb-7">
                  <div className="max-w-4xl space-y-3">
                    <p className="text-sm font-semibold text-gold">
                      E kuptojmë
                    </p>
                    {excuse.paragraphs.map((paragraph) => (
                      <p
                        key={paragraph}
                        className="text-[15px] leading-relaxed text-cream/85"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                  {excuse.tips && (
                    <div className="max-w-4xl">
                      <p className="mb-2 text-sm font-semibold text-gold">
                        Provoje këtë
                      </p>
                      <ul className="space-y-2 pl-5 text-[15px] leading-relaxed text-cream/90 marker:text-gold">
                        {excuse.tips.map((tip) => (
                          <li key={tip}>{tip}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {(excuse.reminder || excuse.sources) && (
                    <div>
                      <p className="mb-1 text-sm font-semibold text-gold">
                        Kujtoje
                      </p>
                      {excuse.reminder && (
                        <p className="max-w-4xl text-[15px] leading-relaxed text-cream/85">
                          {excuse.reminder}
                        </p>
                      )}
                      {excuse.sources && (
                        <div className="mt-1 flex flex-wrap gap-x-5 gap-y-1">
                          {excuse.sources.map((source) => (
                            <a
                              key={source.label}
                              href={source.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-11 items-center gap-1.5 py-2 text-sm font-semibold text-gold underline-offset-4 transition hover:text-white hover:underline"
                            >
                              Burimi: {source.label}
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                  <div className="max-w-4xl">
                    <p className="mb-2 text-sm font-semibold text-gold">
                      Hapi yt
                    </p>
                    <p className="border-l-2 border-gold/60 pl-4 font-display text-[15px] italic leading-relaxed text-gold">
                      {excuse.highlight}
                    </p>
                  </div>
                  <a
                    href="#sonte"
                    className="inline-flex min-h-11 items-center text-sm font-semibold text-cream/90 underline decoration-cream/40 underline-offset-4 transition hover:text-gold"
                  >
                    Këtë e rregulloj sonte →
                  </a>
                </div>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
