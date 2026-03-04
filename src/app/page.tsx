"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

export default function Home() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-accent selection:text-white">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 transition-all duration-300 ${scrolled
        ? "bg-background/80 backdrop-blur-md py-6"
        : "bg-transparent py-6"
        }`}>
        <div className="text-2xl font-bold tracking-tighter">
          Asim
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium uppercase tracking-widest text-zinc-400">
          <a href="#home" className="hover:text-white transition-colors">Home</a>
          <a href="#about" className="hover:text-white transition-colors">About</a>
          <a href="#experience" className="hover:text-white transition-colors">Experience</a>
          <a href="#services" className="hover:text-white transition-colors">Services</a>
          <a href="#contact" className="hover:text-white transition-colors">Contact</a>
        </div>
        <div className="text-sm font-medium">+92 (341) 2482040</div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-screen w-full overflow-hidden flex items-end md:items-center pb-12 md:pb-0">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/asim1.png"
            alt="Asim - Management Lead"
            fill
            className="object-cover md:object-contain object-top"
            priority
          />
          <div className="absolute inset-0 hero-overlay z-10" />
        </div>

        {/* Hero Content */}
        <div className="container mx-auto px-8 z-20 relative flex items-center">
          <div className="flex items-center gap-10">
            {/* Social Vertical Links */}
            <div className="hidden lg:flex flex-col items-center gap-6 text-zinc-500">
              <div className="w-px h-40 bg-zinc-800 mb-4" />
              <a href="#" className="hover:text-white transition-colors" title="LinkedIn">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></svg>
              </a>
              <a href="#" className="hover:text-white transition-colors" title="Instagram">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>
              </a>
              <a href="#" className="hover:text-white transition-colors" title="Twitter">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" /></svg>
              </a>
            </div>

            <div className="max-w-2xl pt-8">
              <span className="inline-block text-accent uppercase tracking-[0.3em] text-sm font-semibold mb-4">
                Management Lead
              </span>
              <h1 className="text-7xl md:text-9xl font-bold tracking-tighter mb-6 leading-tight">
                Asim
              </h1>
              <p className="text-xl text-zinc-400 max-w-lg leading-relaxed mb-8">
                Expert in Project and Operation Management at Xperts Global and Hoopoe Studios.
                Specializing in HR and Organizational Management.
              </p>
              <div className="flex gap-4">
                <button className="sm:px-8 px-6 py-4 bg-white text-black font-bold uppercase tracking-widest text-xs hover:bg-accent hover:text-white transition-all">
                  Download CV
                </button>
                <button className="sm:px-8 px-6 py-4 border border-zinc-800 font-bold uppercase tracking-widest text-xs hover:border-white transition-all">
                  Learn More
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 bg-background">
        <div className="container mx-auto px-8">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="text-4xl font-bold mb-12">Experience</h2>
              <div className="space-y-12">
                <div className="group">
                  <span className="text-zinc-500 text-sm mb-2 block">Present</span>
                  <h3 className="text-2xl font-bold group-hover:text-accent transition-colors">Xperts Global</h3>
                  <p className="text-zinc-400 mt-2">Project and Operation Management Lead</p>
                </div>
                <div className="group">
                  <span className="text-zinc-500 text-sm mb-2 block">Previous</span>
                  <h3 className="text-2xl font-bold group-hover:text-accent transition-colors">Hoopoe Studios</h3>
                  <p className="text-zinc-400 mt-2">Operations & Project Manager</p>
                </div>
              </div>
            </div>
            <div>
              <h2 className="text-4xl font-bold mb-12">Expertise</h2>
              <div className="grid grid-cols-2 gap-4">
                {["Project Management", "Operations", "HR Management", "Global Scaling", "Team Leadership", "Strategy"].map((skill) => (
                  <div key={skill} className="p-4 border border-border-subtle hover:border-white transition-all">
                    <span className="text-sm font-medium text-zinc-300">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-card-bg">
        <div className="container mx-auto px-8 text-center">
          <h2 className="text-5xl font-bold mb-16">Services & Expertise</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-12 glass transition-transform hover:-translate-y-2">
              <div className="w-12 h-12 bg-accent/20 flex items-center justify-center mx-auto mb-6">
                <div className="w-4 h-4 bg-accent rotate-45" />
              </div>
              <h3 className="text-xl font-bold mb-4 uppercase tracking-widest">Management</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Strategic oversight and operational excellence for complex international projects.
              </p>
            </div>
            <div className="p-12 glass transition-transform hover:-translate-y-2">
              <div className="w-12 h-12 bg-accent/20 flex items-center justify-center mx-auto mb-6">
                <div className="w-4 h-4 bg-accent rotate-45" />
              </div>
              <h3 className="text-xl font-bold mb-4 uppercase tracking-widest">Operations</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Streamlining workflows and optimizing processes for maximum efficiency.
              </p>
            </div>
            <div className="p-12 glass transition-transform hover:-translate-y-2">
              <div className="w-12 h-12 bg-accent/20 flex items-center justify-center mx-auto mb-6">
                <div className="w-4 h-4 bg-accent rotate-45" />
              </div>
              <h3 className="text-xl font-bold mb-4 uppercase tracking-widest">HR Strategy</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Building and leading world-class teams through modern HR practices.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border-subtle">
        <div className="container mx-auto px-8 flex justify-between items-center text-zinc-500 text-xs uppercase tracking-[0.2em]">
          <div>© 2026 Asim Portfolio</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
