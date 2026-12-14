export default function AdhanBand() {
  return (
    <section
      aria-labelledby="adhan-title"
      className="bg-deep px-4 py-8 text-cream sm:px-10 sm:py-10"
    >
      <div className="mx-auto max-w-6xl">
        <h2
          id="adhan-title"
          className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.25em] text-gold/85"
        >
          Në ezanin e sabahut
        </h2>
        <div className="grid gap-6 text-center sm:grid-cols-3 sm:gap-4">
          <div>
            <p
              lang="ar"
              dir="rtl"
              className="font-arabic text-2xl leading-[2] text-gold sm:text-3xl"
            >
              حَيَّ عَلَى الصَّلَاةِ
            </p>
            <p className="font-display text-lg">Ejani në namaz.</p>
          </div>
          <div>
            <p
              lang="ar"
              dir="rtl"
              className="font-arabic text-2xl leading-[2] text-gold sm:text-3xl"
            >
              حَيَّ عَلَى الْفَلَاحِ
            </p>
            {/* [REVIEW] Confirm the preferred Albanian rendering before publication. */}
            <p className="font-display text-lg">Ejani në shpëtim.</p>
          </div>
          <div>
            <p
              lang="ar"
              dir="rtl"
              className="font-arabic text-2xl leading-[2] text-gold sm:text-3xl"
            >
              الصَّلَاةُ خَيْرٌ مِنَ النَّوْمِ
            </p>
            <p className="font-display text-lg">
              Namazi është më i mirë se gjumi.
            </p>
          </div>
        </div>
        <p className="mt-5 text-center text-sm leading-relaxed text-cream/80">
          Fjalë të ezanit të sabahut, jo citim kuranor.
        </p>
      </div>
    </section>
  );
}
