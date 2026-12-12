import heroImage from "../assets/hero.png";

function Hero() {
  return (
    <section id="home" className="mx-auto max-w-7xl px-4 py-12 md:px-8 lg:py-20">
      <div className="flex flex-col items-center gap-10 text-center lg:flex-row lg:text-left">
        <div className="lg:flex-[3]">
          <h1 className="text-4xl font-extrabold text-slate-900 md:text-6xl">
            Build Your Ideal <span className="text-brand-gradient">Development Stack</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-slate-500 lg:mx-0">
            Explore frontend, backend, database, and tooling options, compare them side by side, and put together the stack that fits your next project.
          </p>
          <div className="mt-8 flex justify-center gap-3 md:gap-4 lg:justify-start">
            <a
              href="#technologies"
              className="rounded-lg bg-brand-gradient px-4 py-3 text-sm font-semibold whitespace-nowrap text-white md:px-6 md:text-base"
            >
              Explore Technologies
            </a>
            <a
              href="#contact"
              className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-semibold whitespace-nowrap text-slate-700 md:px-6 md:text-base"
            >
              Learn More
            </a>
          </div>
        </div>

        <div className="flex justify-center lg:flex-[2]">
          <img src={heroImage} alt="Development stack illustration" className="w-full max-w-md" />
        </div>
      </div>
    </section>
  );
}

export default Hero;