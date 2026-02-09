import React, { useEffect, useRef } from 'react';
import { Target, Shield, Zap, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal } from '../components/Reveal';

const About: React.FC = () => {
  const heroImageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (heroImageRef.current) {
        const scrolled = window.scrollY;
        // Apply parallax effect only when the hero is likely in view/near top
        if (scrolled < 1000) {
            // scale(1.1) provides buffer space for the movement
            // translateY moves the image down as user scrolls down, creating depth
            heroImageRef.current.style.transform = `scale(1.1) translateY(${scrolled * 0.4}px)`;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="w-full">
        {/* Hero */}
        <section className="relative w-full overflow-hidden bg-navy py-20 md:py-32">
            {/* Background elements */}
             <div className="absolute inset-0 opacity-20">
                <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-transparent z-10"></div>
                <img
                    ref={heroImageRef}
                    src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000" 
                    alt="Corporate Meeting"
                    className="h-full w-full object-cover will-change-transform"
                    style={{ transform: 'scale(1.1)' }}
                    // @ts-ignore
                    fetchPriority="high"
                    loading="eager"
                />
            </div>
            <div className="container relative z-20 mx-auto px-6 lg:px-10">
                <div className="max-w-3xl">
                    <Reveal>
                        <span className="mb-4 inline-block rounded border border-primary/30 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-primary md:text-xs hover:bg-white/20 transition-colors cursor-default">Who We Are</span>
                    </Reveal>
                    <Reveal delay={100}>
                        <h1 className="mb-6 text-4xl font-black leading-[1.1] tracking-tighter text-white md:text-5xl lg:text-7xl">
                            Architects of <span className="text-primary">Efficiency</span>
                        </h1>
                    </Reveal>
                    <Reveal delay={200}>
                        <p className="mb-8 max-w-2xl text-base font-normal leading-relaxed text-gray-300 md:text-lg lg:text-xl">
                            Axion Remote Services connects global enterprises with world-class engineering, financial, and data talent. We bridge the gap between ambition and execution.
                        </p>
                    </Reveal>
                </div>
            </div>
        </section>

        {/* Mission Section */}
        <section className="bg-white py-16 md:py-24 dark:bg-navy dark:border-t dark:border-white/5">
             <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
                <div className="flex flex-col gap-12 lg:flex-row lg:items-center">
                    <div className="lg:w-1/2">
                        <Reveal>
                            <h2 className="mb-6 text-3xl font-black text-navy dark:text-white md:text-4xl">Our Mission</h2>
                            <div className="h-1 w-20 bg-primary mb-8"></div>
                            <p className="mb-6 text-lg leading-relaxed text-slate-600 dark:text-slate-300">
                                To empower organizations by providing scalable, high-precision remote workforce solutions that eliminate operational bottlenecks and drive sustainable growth.
                            </p>
                            <p className="text-base leading-relaxed text-slate-500 dark:text-slate-400">
                                We believe that geography should never limit talent access. By leveraging cutting-edge collaboration tools and rigorous quality standards, we deliver results that rival on-premise teams—at a fraction of the complexity.
                            </p>
                        </Reveal>
                    </div>
                     <div className="lg:w-1/2">
                        <Reveal delay={200}>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="rounded-2xl bg-background-light p-6 dark:bg-navy-light">
                                    <div className="mb-4 text-4xl font-black text-primary">25+</div>
                                    <div className="text-sm font-bold text-navy dark:text-white">Global Clients</div>
                                </div>
                                <div className="rounded-2xl bg-navy p-6 text-white dark:bg-primary dark:text-navy">
                                    <div className="mb-4 text-4xl font-black">24/7</div>
                                    <div className="text-sm font-bold">Operational Support</div>
                                </div>
                                <div className="rounded-2xl bg-primary p-6 text-navy">
                                    <div className="mb-4 text-4xl font-black">99%</div>
                                    <div className="text-sm font-bold">Retention Rate</div>
                                </div>
                                <div className="rounded-2xl bg-background-light p-6 dark:bg-navy-light">
                                    <div className="mb-4 text-4xl font-black text-primary">3</div>
                                    <div className="text-sm font-bold text-navy dark:text-white">Continents Served</div>
                                </div>
                            </div>
                        </Reveal>
                    </div>
                </div>
             </div>
        </section>

        {/* Values Section */}
        <section className="bg-background-light py-16 md:py-24 dark:bg-navy-light relative overflow-hidden">
             {/* Decorative blob */}
             <div className="absolute top-0 right-0 -mr-20 -mt-20 h-96 w-96 rounded-full bg-primary/5 blur-3xl pointer-events-none"></div>

             <div className="mx-auto max-w-[1400px] px-6 lg:px-10 relative z-10">
                <div className="mb-16 text-center">
                    <Reveal>
                        <h2 className="text-3xl font-black text-navy dark:text-white md:text-4xl">Our Core Values</h2>
                        <p className="mt-4 text-slate-500 dark:text-slate-400">The principles that guide every deliverable and interaction.</p>
                    </Reveal>
                </div>

                <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                    {[
                        { icon: <Target size={32} />, title: "Precision First", desc: "Accuracy isn't just a goal; it's our baseline. Whether it's a CAD drawing or a financial audit, we measure twice and cut once." },
                        { icon: <Shield size={32} />, title: "Unwavering Integrity", desc: "We operate with total transparency. Your data security and operational trust are paramount to our partnership." },
                        { icon: <Zap size={32} />, title: "Agile Innovation", desc: "We adapt quickly. As your business needs evolve, our workflows and resource allocation shift to match your pace." }
                    ].map((val, idx) => (
                        <Reveal key={idx} delay={idx * 150} className="h-full">
                            <div className="group h-full rounded-2xl bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/10 border border-transparent hover:border-primary/20 dark:bg-navy dark:border-white/5">
                                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-background-light text-navy group-hover:bg-primary group-hover:text-navy transition-colors dark:bg-white/5 dark:text-white">
                                    {val.icon}
                                </div>
                                <h3 className="mb-4 text-xl font-bold text-navy dark:text-white">{val.title}</h3>
                                <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">{val.desc}</p>
                            </div>
                        </Reveal>
                    ))}
                </div>
             </div>
        </section>

         {/* Team Expertise */}
        <section className="bg-white py-16 md:py-24 dark:bg-navy">
            <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
                <div className="mb-12">
                     <Reveal>
                        <h2 className="mb-6 text-3xl font-black text-navy dark:text-white md:text-4xl">Expertise You Can Trust</h2>
                        <p className="max-w-2xl text-lg text-slate-600 dark:text-slate-400">Our workforce consists of certified professionals selected through a rigorous vetting process.</p>
                     </Reveal>
                </div>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                     {[
                        { title: "Senior Engineers", desc: "Proficient in AutoCAD, Revit, SolidWorks, and global engineering codes." },
                        { title: "CPAs & Accountants", desc: "Experts in GAAP/IFRS standards, audits, and financial forecasting." },
                        { title: "Data Analysts", desc: "Specialists in structured data entry, GIS mapping, and database management." },
                        { title: "Project Managers", desc: "Dedicated coordinators ensuring milestones are met on time, every time." }
                     ].map((role, idx) => (
                        <Reveal key={idx} delay={idx * 100}>
                            <div className="group flex items-start gap-4 p-5 rounded-xl border border-gray-100 bg-white transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-primary/20 dark:bg-navy-light dark:border-white/10 dark:hover:border-primary/30 dark:hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)]">
                                <CheckCircle2 className="shrink-0 text-gray-300 transition-colors duration-300 group-hover:text-primary" size={24} />
                                <div>
                                    <h4 className="font-bold text-navy dark:text-white group-hover:text-primary transition-colors">{role.title}</h4>
                                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{role.desc}</p>
                                </div>
                            </div>
                        </Reveal>
                     ))}
                </div>
            </div>
        </section>

        {/* CTA */}
        <section className="bg-navy py-16 dark:bg-navy-light">
             <div className="mx-auto max-w-[1400px] px-6 lg:px-10 text-center">
                 <Reveal>
                     <h2 className="text-3xl font-black text-white md:text-4xl">Meet the Team Behind Your Success</h2>
                     <p className="mx-auto mt-4 max-w-xl text-slate-400">Let's discuss how Axion's specialized talent can integrate into your operations today.</p>
                     <div className="mt-8 flex justify-center gap-4">
                         <Link to="/contact" className="rounded-lg bg-primary px-8 py-3.5 text-sm font-bold text-navy hover:bg-white hover:text-primary transition-all duration-300">
                             Contact Us
                         </Link>
                     </div>
                 </Reveal>
             </div>
        </section>
    </div>
  );
};

export default About;