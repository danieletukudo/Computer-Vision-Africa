import Image from "next/image";

export function Footer() {
  return (
    <footer className="bg-black px-6 py-12 text-white md:px-14 lg:px-20">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <a href="#" className="flex items-center">
          <Image
            src="/logo-dark.png"
            alt="Computer Vision Africa"
            width={180}
            height={60}
            className="h-10 w-auto object-contain mix-blend-lighten"
          />
        </a>

        <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-semibold uppercase tracking-[0.14em] text-white/65">
          <a
            href="https://bit.ly/47GDF1Q"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white"
          >
            WhatsApp
          </a>
          <a
            href="https://www.youtube.com/@TechFromDan"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white"
          >
            YouTube
          </a>
          <a
            href="https://www.linkedin.com/search/results/all/?keywords=Daniel%20Etukudo"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white"
          >
            LinkedIn
          </a>
          <a
            href="https://x.com/etukudodaniel4"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white"
          >
            X / Twitter
          </a>
        </div>

        <p className="text-xs text-white/45">
          © {new Date().getFullYear()} Computer Vision Africa
        </p>
      </div>
    </footer>
  );
}
