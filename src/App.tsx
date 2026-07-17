import HeroSection from './sections/HeroSection';
import MarqueeSection from './sections/MarqueeSection';
import AboutSection from './sections/AboutSection';
import ServicesSection from './sections/ServicesSection';
import ProjectsSection from './sections/ProjectsSection';
import { Github, Twitter, Instagram, Linkedin, ArrowUp } from 'lucide-react';
import { FadeIn } from './components/FadeIn';

function App() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="w-full bg-[#0C0C0C] min-h-screen overflow-x-clip flex flex-col relative text-[#D7E2EA]">
      {/* Sections in designated order */}
      <HeroSection />
      
      <MarqueeSection />
      
      <AboutSection />
      
      <ServicesSection />
      
      <ProjectsSection />

      {/* Premium Footer / Contact Section */}
      <footer
        id="contact-footer"
        className="relative bg-[#0C0C0C] pt-24 pb-12 px-6 md:px-10 border-t border-zinc-900 z-35 select-none"
      >
        <div className="max-w-5xl mx-auto flex flex-col items-center">
          {/* Back to top button */}
          <button
            onClick={handleScrollToTop}
            className="group flex flex-col items-center gap-2 mb-16 text-sm uppercase tracking-widest text-[#D7E2EA] opacity-60 hover:opacity-100 transition-opacity duration-300 cursor-pointer"
          >
            <span className="p-3 rounded-full border border-[#D7E2EA]/30 group-hover:border-[#D7E2EA] transition-colors duration-300">
              <ArrowUp className="w-5 h-5 transition-transform duration-300 group-hover:-translate-y-1" />
            </span>
            Back to top
          </button>

          {/* Social Links */}
          <FadeIn delay={0.1} y={20} className="flex justify-center gap-6 sm:gap-10 mb-12">
            {[
              { icon: <Github className="w-6 h-6" />, href: 'https://github.com', label: 'GitHub' },
              { icon: <Twitter className="w-6 h-6" />, href: 'https://x.com', label: 'Twitter' },
              { icon: <Instagram className="w-6 h-6" />, href: 'https://instagram.com', label: 'Instagram' },
              { icon: <Linkedin className="w-6 h-6" />, href: 'https://linkedin.com', label: 'LinkedIn' },
            ].map((social, i) => (
              <a
                key={i}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="p-3 rounded-full bg-zinc-950 border border-zinc-800 text-[#D7E2EA] opacity-70 hover:opacity-100 hover:scale-110 hover:border-[#D7E2EA]/40 transition-all duration-300"
              >
                {social.icon}
              </a>
            ))}
          </FadeIn>

          {/* Contact Details */}
          <FadeIn delay={0.2} y={20} className="text-center mb-16">
            <p className="text-xs sm:text-sm uppercase tracking-widest text-[#D7E2EA]/50 font-light mb-2">
              Interested in collaborating?
            </p>
            <a
              href="mailto:jack@3dcreator.com"
              className="text-lg sm:text-2xl md:text-3xl font-medium tracking-wide text-[#D7E2EA] hover:text-white border-b border-transparent hover:border-white transition-all duration-300 pb-1"
            >
              jack@3dcreator.com
            </a>
          </FadeIn>

          {/* Copyright and Bottom info */}
          <div className="w-full flex flex-col sm:flex-row justify-between items-center pt-8 border-t border-zinc-900/60 text-xs sm:text-sm text-[#D7E2EA] opacity-40 font-light gap-4">
            <p>© {new Date().getFullYear()} Jack. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:opacity-100 transition-opacity duration-300">Privacy Policy</a>
              <a href="#" className="hover:opacity-100 transition-opacity duration-300">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
