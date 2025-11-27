/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect } from 'react';
import { HeroScene, FrameworkScene } from './components/QuantumScene';
import { BeingLoopDiagram, RelevanceRadarDiagram } from './components/Diagrams';
import { ArrowDown, Menu, X, CheckCircle, Compass, Brain, Layers, Target, Activity } from 'lucide-react';

const ProgramDay = ({ day, title, theme, items, delay }: { day: string, title: string, theme: string, items: string[], delay: string }) => {
  return (
    <div className="flex flex-col group animate-fade-in-up p-8 bg-white rounded-xl border border-stone-200 shadow-sm hover:shadow-md transition-all duration-300 w-full hover:border-nobel-gold/50" style={{ animationDelay: delay }}>
      <div className="flex justify-between items-start mb-4">
        <span className="text-xs font-bold tracking-widest text-nobel-gold uppercase border border-nobel-gold/30 px-2 py-1 rounded-full">{day}</span>
      </div>
      <h3 className="font-serif text-2xl text-stone-900 mb-2">{title}</h3>
      <p className="text-sm font-medium text-stone-500 italic mb-6">"{theme}"</p>
      
      <ul className="space-y-3 mt-auto">
        {items.map((item, idx) => (
            <li key={idx} className="flex items-start gap-3 text-stone-600 text-sm leading-relaxed">
                <CheckCircle size={14} className="text-nobel-gold shrink-0 mt-1" />
                <span>{item}</span>
            </li>
        ))}
      </ul>
    </div>
  );
};

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#F9F8F4] text-stone-800 selection:bg-nobel-gold selection:text-white">
      
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#F9F8F4]/95 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-4 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-8 h-8 bg-stone-900 rounded-sm flex items-center justify-center text-nobel-gold font-serif font-bold text-xl shadow-sm">C</div>
            <span className={`font-serif font-bold text-lg tracking-wide transition-opacity text-stone-900`}>
              Clear <span className="font-normal text-stone-500">EDGE</span>
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide text-stone-600">
            <a href="#philosophy" onClick={scrollToSection('philosophy')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Philosophy</a>
            <a href="#framework" onClick={scrollToSection('framework')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Framework</a>
            <a href="#curriculum" onClick={scrollToSection('curriculum')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Curriculum</a>
            <a href="#tools" onClick={scrollToSection('tools')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Tools</a>
            <a 
              href="#facilitator"
              onClick={scrollToSection('facilitator')}
              className="px-5 py-2 bg-nobel-gold text-white rounded-full hover:bg-stone-800 transition-colors shadow-sm cursor-pointer"
            >
              Get the Guide
            </a>
          </div>

          <button className="md:hidden text-stone-900 p-2" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-[#F9F8F4] flex flex-col items-center justify-center gap-8 text-xl font-serif animate-fade-in">
            <a href="#philosophy" onClick={scrollToSection('philosophy')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Philosophy</a>
            <a href="#framework" onClick={scrollToSection('framework')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Framework</a>
            <a href="#curriculum" onClick={scrollToSection('curriculum')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Curriculum</a>
            <a href="#tools" onClick={scrollToSection('tools')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Tools</a>
            <button onClick={() => setMenuOpen(false)} className="px-6 py-3 bg-stone-900 text-white rounded-full shadow-lg cursor-pointer">
              Get the Guide
            </button>
        </div>
      )}

      {/* Hero Section */}
      <header className="relative h-screen flex items-center justify-center overflow-hidden">
        <HeroScene />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(249,248,244,0.85)_0%,rgba(249,248,244,0.6)_50%,rgba(249,248,244,0.4)_100%)]" />

        <div className="relative z-10 container mx-auto px-6 text-center">
          <div className="inline-block mb-4 px-3 py-1 border border-stone-300 text-stone-500 text-xs tracking-[0.2em] uppercase font-bold rounded-full backdrop-blur-sm bg-white/30">
            Facilitator Guide
          </div>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-medium leading-tight mb-6 text-stone-900 drop-shadow-sm">
            From Fear to <br/><span className="italic font-normal text-nobel-gold block mt-2">Future-Proofing</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-stone-700 font-light leading-relaxed mb-10">
            A strategic unlearning program for mid-career professionals ready to transform years of experience into their authentic next chapter.
          </p>
          
          <div className="flex justify-center gap-4">
             <a href="#philosophy" onClick={scrollToSection('philosophy')} className="px-8 py-3 bg-stone-900 text-white font-medium rounded-full hover:bg-stone-800 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                Start the Journey
             </a>
          </div>
          
          <div className="absolute bottom-12 left-0 right-0 flex justify-center animate-bounce">
            <ArrowDown className="text-stone-400" />
          </div>
        </div>
      </header>

      <main>
        {/* Philosophy */}
        <section id="philosophy" className="py-24 bg-white">
          <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
            <div className="md:col-span-5">
              <div className="inline-block mb-3 text-xs font-bold tracking-widest text-stone-500 uppercase">Our Philosophy</div>
              <h2 className="font-serif text-4xl mb-6 leading-tight text-stone-900">Reinvention begins with unlearning.</h2>
              <div className="w-24 h-1 bg-nobel-gold mb-8"></div>
              <p className="text-stone-600 leading-relaxed mb-6">
                 This is not a job search workshop—it's a <strong>consciousness shift</strong>. Participants arrive carrying outdated success scripts and hollow victories. They leave with a concrete roadmap.
              </p>
              <div className="p-6 bg-[#F9F8F4] border-l-4 border-nobel-gold italic text-stone-700 font-serif">
                "You are NOT starting over. You are starting from depth."
              </div>
            </div>
            <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                    { icon: Brain, title: "The Transformation", desc: "Identify and release limiting beliefs and outdated career identities." },
                    { icon: Compass, title: "Future-Proofing", desc: "Develop a career strategy using the Relevance Radar to navigate AI disruption." },
                    { icon: Layers, title: "Depth, Not Zero", desc: "Reframe years of experience as a competitive advantage, not a cage." },
                    { icon: Target, title: "Actionable Blueprint", desc: "Create a personalized Clear EDGE Blueprint with clear experiments." }
                ].map((item, i) => (
                    <div key={i} className="p-6 border border-stone-100 rounded-xl hover:border-nobel-gold/30 hover:shadow-md transition-all bg-stone-50/50">
                        <item.icon className="text-nobel-gold mb-4" size={28} />
                        <h4 className="font-serif text-xl mb-2 text-stone-900">{item.title}</h4>
                        <p className="text-sm text-stone-600 leading-relaxed">{item.desc}</p>
                    </div>
                ))}
            </div>
          </div>
        </section>

        {/* Framework */}
        <section id="framework" className="py-24 bg-[#F5F4F0] border-t border-stone-200">
            <div className="container mx-auto px-6 text-center mb-16">
                 <div className="inline-block mb-3 text-xs font-bold tracking-widest text-stone-500 uppercase">The Methodology</div>
                 <h2 className="font-serif text-4xl md:text-5xl mb-6 text-stone-900">The D.R.E.A.M. Framework</h2>
                 <p className="max-w-2xl mx-auto text-stone-600">A structured journey from diagnosis to sustained transformation.</p>
            </div>
            
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
                    {[
                        { l: "D", t: "Discover", d: "Self-awareness & Diagnosis. Surface limiting beliefs and name the fears." },
                        { l: "R", t: "Reflect", d: "Meaning-Making. Reframe past setbacks as sources of wisdom." },
                        { l: "E", t: "Envision", d: "Future Design. Map strengths and identify high-leverage skills." },
                        { l: "A", t: "Act", d: "Strategic Execution. Build the Blueprint and take the first step." },
                        { l: "M", t: "Maintain", d: "Sustainable Growth. Establish habits and resilience systems." },
                    ].map((phase, i) => (
                        <div key={i} className="bg-white p-6 rounded-lg shadow-sm border-t-4 border-stone-300 hover:border-nobel-gold transition-all group">
                            <div className="text-4xl font-serif font-bold text-stone-200 mb-2 group-hover:text-nobel-gold transition-colors">{phase.l}</div>
                            <h3 className="font-bold text-stone-900 mb-2">{phase.t}</h3>
                            <p className="text-sm text-stone-600">{phase.d}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* Curriculum / Journey */}
        <section id="curriculum" className="py-24 bg-white relative overflow-hidden">
             <div className="absolute top-0 right-0 w-1/2 h-full opacity-5 pointer-events-none">
                 <FrameworkScene />
             </div>
             
             <div className="container mx-auto px-6 relative z-10">
                <div className="mb-16">
                    <div className="inline-block mb-3 text-xs font-bold tracking-widest text-stone-500 uppercase">Program Structure</div>
                    <h2 className="font-serif text-4xl md:text-5xl mb-6 text-stone-900">4 Days to Reinvention</h2>
                    <p className="text-stone-600 max-w-xl">Four intensive days across two weekends, designed to dismantle the old self and build the new.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <ProgramDay 
                        day="Day 1"
                        title="Discover & Reflect"
                        theme="Letting Go to Begin Again"
                        items={["Unlearning Audit", "The Success Trap", "The Being Loop Model", "Scar Story Mapping"]}
                        delay="0s"
                    />
                    <ProgramDay 
                        day="Day 2"
                        title="Envision"
                        theme="Starting from Depth, Not Zero"
                        items={["Range & Roots Inventory", "80/8 Focus Finder", "Skill Remixing with AI", "Identity Introduction"]}
                        delay="0.1s"
                    />
                    <ProgramDay 
                        day="Day 3"
                        title="Act"
                        theme="From Clarity to Commitment"
                        items={["Relevance Radar Strategy", "Future Bio Writing", "Clear EDGE Blueprint Sprint", "Venture Squads"]}
                        delay="0.2s"
                    />
                     <ProgramDay 
                        day="Day 4"
                        title="Maintain"
                        theme="Sustaining Your Mid-Career"
                        items={["Clarity Calendar Setup", "Emotional Resilience", "Community Planning", "Closing Ritual"]}
                        delay="0.3s"
                    />
                </div>
             </div>
        </section>

        {/* Key Models Interactive */}
        <section id="tools" className="py-24 bg-stone-900 text-stone-100 overflow-hidden relative">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none bg-[radial-gradient(circle_at_top_right,rgba(197,160,89,0.3)_0%,transparent_50%)]" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="font-serif text-4xl md:text-5xl mb-4 text-white">Core Frameworks</h2>
                    <p className="text-stone-400 max-w-2xl mx-auto">Proprietary mental models designed to navigate complex career transitions.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                     <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-stone-800 text-nobel-gold text-xs font-bold tracking-widest uppercase rounded-full mb-6 border border-stone-700">
                            <Activity size={14}/> THE TRUTH ENGINE
                        </div>
                        <h3 className="font-serif text-3xl mb-4 text-white">The Being Loop</h3>
                        <p className="text-lg text-stone-400 mb-8 leading-relaxed">
                            Your current reality is a reflection of your internal "truth engine." To change results, you must first change inputs, not just behaviors.
                        </p>
                        <BeingLoopDiagram />
                     </div>
                     
                     <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-stone-800 text-nobel-gold text-xs font-bold tracking-widest uppercase rounded-full mb-6 border border-stone-700">
                            <Target size={14}/> FUTURE PROOFING
                        </div>
                        <h3 className="font-serif text-3xl mb-4 text-white">The Relevance Radar</h3>
                        <p className="text-lg text-stone-400 mb-8 leading-relaxed">
                             Don't fear replacement—proactively reallocate your energy. Map your skills against AI capabilities to find your human-only edge.
                        </p>
                        <RelevanceRadarDiagram />
                     </div>
                </div>
            </div>
        </section>

        {/* Facilitator & CTA */}
        <section id="facilitator" className="py-24 bg-[#C5A059] text-stone-900">
           <div className="container mx-auto px-6">
                <div className="bg-white rounded-2xl shadow-xl p-8 md:p-16 flex flex-col md:flex-row gap-12 items-center">
                    <div className="flex-1">
                        <div className="inline-block mb-3 text-xs font-bold tracking-widest text-stone-500 uppercase">For Facilitators</div>
                        <h2 className="font-serif text-4xl mb-6">Ready to lead the transformation?</h2>
                        <p className="text-stone-600 text-lg mb-6 leading-relaxed">
                            This comprehensive guide includes the complete training manual, workshop blueprint, participant worksheets, and preparation checklists to run the 4-day program.
                        </p>
                        <div className="flex flex-col gap-4">
                            <div className="flex items-center gap-3">
                                <CheckCircle className="text-nobel-gold" size={20} />
                                <span className="text-stone-700 font-medium">Complete facilitator script & timing</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <CheckCircle className="text-nobel-gold" size={20} />
                                <span className="text-stone-700 font-medium">10+ proprietary mental models</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <CheckCircle className="text-nobel-gold" size={20} />
                                <span className="text-stone-700 font-medium">Notebook LLM integration prompts</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex-1 w-full flex justify-center">
                        <div className="bg-stone-100 p-8 rounded-xl border border-stone-200 text-center w-full max-w-sm">
                            <h3 className="font-serif text-2xl mb-2">Facilitator Guide</h3>
                            <p className="text-sm text-stone-500 mb-6">Complete Training Manual & Workshop Blueprint</p>
                            <button className="w-full py-4 bg-stone-900 text-white font-bold rounded-lg hover:bg-stone-800 transition-colors shadow-lg">
                                Access Materials
                            </button>
                            <p className="text-xs text-stone-400 mt-4">Version 2.0 • Updated for AI Era</p>
                        </div>
                    </div>
                </div>
           </div>
        </section>

      </main>

      <footer className="bg-stone-900 text-stone-400 py-16 border-t border-stone-800">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left">
                <div className="text-white font-serif font-bold text-2xl mb-2">Clear EDGE</div>
                <p className="text-sm max-w-md">Transforming mid-career professionals through strategic unlearning. From fear to future-proofing.</p>
            </div>
            <div className="flex gap-8 text-sm font-medium">
                <a href="#" className="hover:text-white transition-colors">Program</a>
                <a href="#" className="hover:text-white transition-colors">Philosophy</a>
                <a href="#" className="hover:text-white transition-colors">Contact</a>
            </div>
        </div>
        <div className="text-center mt-12 text-xs text-stone-600">
            © 2024 Clear EDGE Program. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default App;