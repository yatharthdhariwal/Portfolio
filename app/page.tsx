import { portfolioData } from "@/data/portfolio";
import { Navbar } from "@/components/Navbar";
import { UnoDeck } from "@/components/UnoDeck";
import { PortfolioSections } from "@/components/PortfolioSections";

export default function Home() {
  const { personal, projects } = portfolioData;

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      <Navbar />

      <main className="flex-1 pt-20 sm:pt-28">
        {/* HERO SECTION */}
        <section
          aria-label="Hero and Projects Deck"
          className="max-w-5xl mx-auto px-4 sm:px-8 pt-6 pb-12 sm:pb-24 flex flex-col items-center text-center"
        >
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-[1.1] max-w-3xl">
            {personal.headline}
          </h1>
          <p className="mt-3.5 sm:mt-5 text-sm sm:text-lg text-neutral-400 max-w-2xl leading-relaxed px-2 sm:px-0">
            {personal.subtitle}
          </p>

          <div className="mt-10 sm:mt-14 w-full flex justify-center">
            <UnoDeck projects={projects} />
          </div>
        </section>

        {/* PORTFOLIO SECTIONS */}
        <PortfolioSections />
      </main>
    </div>
  );
}
