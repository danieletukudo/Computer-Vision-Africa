import Image from "next/image";

const partnerLogos = [
  {
    name: "KodeCamp",
    src: "/partners/kodecamp.png",
    darkTile: true,
  },
  {
    name: "KodeHauz",
    src: "/partners/kodehauz.png",
    darkTile: false,
  },
  {
    name: "MeallensAI",
    src: "/partners/meallensai.png",
    darkTile: false,
  },
  {
    name: "iClearer",
    src: "/partners/iclearer.png",
    darkTile: false,
  },
];

export function Partners() {
  return (
    <section
      id="partners"
      className="relative flex w-full items-center overflow-hidden border-b border-white/10 bg-black px-6 py-24 text-white md:px-14 lg:px-20"
    >
      {/* Shared dark background image */}
      <Image
        src="/partners-terminal-bg.png"
        alt="Partners Background"
        fill
        unoptimized
        className="object-cover object-center opacity-55"
      />
      <div className="absolute inset-0 bg-black/55" />

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/65">
            Ecosystem
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl lg:text-5xl">
            Our Partners
          </h2>
        </div>

        {/* 4 Clean Partner Logo Tiles */}
        <div className="mt-12 grid grid-cols-2 gap-5 md:grid-cols-4">
          {partnerLogos.map((logo) => (
            <div
              key={logo.name}
              className={`flex h-36 items-center justify-center rounded-2xl border p-6 shadow-xl transition-transform duration-300 hover:scale-[1.03] ${
                logo.darkTile
                  ? "border-white/20 bg-black"
                  : "border-white/20 bg-white"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={logo.src}
                alt={`${logo.name} — Computer Vision Africa partner logo`}
                className="max-h-20 w-auto max-w-full object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
