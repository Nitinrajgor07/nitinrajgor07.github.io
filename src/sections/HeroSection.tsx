import React from 'react';
import { FadeIn } from '../components/FadeIn';
import { Magnet } from '../components/Magnet';
import { ContactButton } from '../components/ContactButton';

export const HeroSection: React.FC = () => {
  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative h-screen w-full flex flex-col justify-between overflow-x-clip bg-darkBg text-textColor select-none">
      {/* Navbar */}
      <FadeIn delay={0} y={-20} as="nav" className="w-full z-30 px-6 md:px-10 pt-6 md:pt-8 flex justify-between items-center">
        <span className="font-bold tracking-widest text-lg md:text-xl lg:text-[1.5rem] cursor-pointer" onClick={() => handleScrollTo('hero')}>
          JACK
        </span>
        <div className="flex gap-6 md:gap-10 lg:gap-16">
          {[
            { label: 'About', id: 'about' },
            { label: 'Price', id: 'services' },
            { label: 'Projects', id: 'projects' },
            { label: 'Contact', id: 'contact-footer' },
          ].map((link) => (
            <button
              key={link.label}
              onClick={() => handleScrollTo(link.id)}
              className="text-sm md:text-lg lg:text-[1.4rem] font-medium uppercase tracking-wider text-[#D7E2EA] hover:opacity-70 transition-opacity duration-200 cursor-pointer"
            >
              {link.label}
            </button>
          ))}
        </div>
      </FadeIn>

      {/* Hero Portrait - Centered Absolutely */}
      <div className="absolute inset-0 flex justify-center items-center pointer-events-none z-10">
        <div className="relative w-full h-full">
          <FadeIn
            delay={0.6}
            y={30}
            className="absolute left-1/2 -translate-x-1/2 w-[280px] sm:w-[360px] md:w-[440px] lg:w-[520px] pointer-events-auto top-1/2 -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-0"
          >
            <Magnet
              padding={150}
              strength={3}
              activeTransition="transform 0.3s ease-out"
              inactiveTransition="transform 0.6s ease-in-out"
              className="w-full h-full flex justify-center items-end"
            >
              <img
                src="https://shrug-person-78902957.figma.site/_components/v2/d24c01ad3a56fc65e942a1f501eb73db42d7cf9a/Rectangle_40443.81459862.png"
                alt="Jack Portrait"
                className="w-full object-contain max-h-[85vh] select-none pointer-events-none"
                draggable={false}
              />
            </Magnet>
          </FadeIn>
        </div>
      </div>

      {/* Hero Heading Container */}
      <div id="hero" className="flex-grow flex items-center justify-center relative z-20 px-6 md:px-10">
        <div className="overflow-hidden w-full text-center sm:text-left mt-6 sm:mt-4 md:-mt-5">
          <FadeIn delay={0.15} y={40} className="w-full">
            <h1 className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-[14vw] sm:text-[15vw] md:text-[16vw] lg:text-[17.5vw]">
              Hi, i&apos;m jack
            </h1>
          </FadeIn>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="w-full z-20 px-6 md:px-10 pb-7 sm:pb-8 md:pb-10 flex justify-between items-end">
        <FadeIn delay={0.35} y={20}>
          <p className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[160px] sm:max-w-[220px] md:max-w-[260px] text-left" style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}>
            a 3d creator driven by crafting striking and unforgettable projects
          </p>
        </FadeIn>

        <FadeIn delay={0.5} y={20}>
          <ContactButton />
        </FadeIn>
      </div>
    </section>
  );
};

export default HeroSection;
