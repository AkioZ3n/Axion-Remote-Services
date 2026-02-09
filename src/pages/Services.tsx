import React from 'react';
import { Ruler, FileText, Database, ShieldCheck, Briefcase, DraftingCompass, Target, TrendingUp, Globe, MoveRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal } from '../components/Reveal';

const Services: React.FC = () => {
  return (
    <div className="w-full">
      {/* Services Header */}
      <section className="bg-white py-20 relative dark:bg-navy dark:border-t dark:border-white/5">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10 relative z-10">
          <Reveal>
            <div className="mb-16 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <h2 className="text-4xl font-black tracking-tight text-navy dark:text-white">Our Core Service Areas</h2>
                <p className="mt-4 text-slate-500 dark:text-slate-400">Comprehensive outsourcing solutions tailored for manufacturing, construction, and global corporate operations.</p>
              </div>
              <div className="flex gap-2 mb-2">
                <span className="h-1.5 w-12 rounded-full bg-primary animate-pulse"></span>
                <span className="h-1.5 w-4 rounded-full bg-gray-200 dark:bg-white/10"></span>
                <span className="h-1.5 w-4 rounded-full bg-gray-200 dark:bg-white/10"></span>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              { 
                icon: <DraftingCompass size={28} />, 
                title: "CAD & Engineering Drawings", 
                slug: "cad-engineering-drawings",
                desc: "Professional 2D/3D modeling and blueprint conversions for global engineering standards.",
                outcome: "We specialize in high-detail architectural and mechanical designs."
              },
              { 
                icon: <Ruler size={28} />, 
                title: "Technical Drafting", 
                slug: "technical-drafting",
                desc: "Detailed schematics, shop drawings, and technical documentation for the manufacturing and construction sectors.",
                outcome: "Precision-driven and industry-compliant results."
              },
              { 
                icon: <Database size={28} />, 
                title: "Data Entry & Documentation", 
                slug: "data-entry-documentation",
                desc: "High-accuracy processing, digital record management, and structured data entry solutions.",
                outcome: "Keep your organization’s information flow seamless and error-free."
              },
              { 
                icon: <ShieldCheck size={28} />, 
                title: "Audit Support", 
                slug: "audit-support",
                desc: "Streamlining compliance, pre-audit documentation, and verification processes.",
                outcome: "We help your business prepare for rigorous international quality standards."
              },
              { 
                icon: <Briefcase size={28} />, 
                title: "Remote Back-Office", 
                slug: "remote-back-office",
                desc: "Scalable administrative and operational support to optimize business efficiency.",
                outcome: "Focus on your core competencies while we handle the operational heavy lifting."
              },
            ].map((service, idx) => (
              <Reveal key={idx} delay={idx * 150} duration={1200} className="h-full">
                <Link to={`/services/${service.slug}`} className="group relative flex h-full flex-col justify-between rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition-all duration-500 hover:shadow-2xl hover:border-primary/30 hover:-translate-y-2 cursor-pointer overflow-hidden dark:bg-navy-light dark:border-white/5">
                  {/* Subtle Gradient Overlay on Hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-primary/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
                  
                  <div className="relative z-10 flex flex-col h-full">
                    <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF9E7] text-primary transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 group-hover:bg-primary group-hover:text-navy shadow-sm">
                      {service.icon}
                    </div>
                    
                    <h3 className="text-xl font-bold text-navy group-hover:text-primary transition-colors duration-300 dark:text-white">{service.title}</h3>
                    <p className="mt-4 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{service.desc}</p>
                    
                    <div className="mt-auto pt-8">
                      <div className="rounded-xl bg-slate-50 p-5 border border-slate-100 transition-all duration-300 group-hover:bg-primary/10 group-hover:border-primary/20 dark:bg-black/20 dark:border-white/5">
                        <div className="flex items-center gap-3 mb-3">
                           <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/20 text-primary">
                               <CheckCircle2 size={14} strokeWidth={3} />
                           </div>
                           <span className="text-xs font-bold uppercase tracking-widest text-primary">Key Outcome</span>
                        </div>
                        <p className="text-sm font-medium text-navy leading-relaxed dark:text-slate-200">{service.outcome}</p>
                      </div>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
            
            {/* Custom Solution Card */}
            <Reveal delay={750} duration={1200} className="h-full">
              <div className="relative flex h-full flex-col items-center justify-center overflow-hidden rounded-2xl bg-primary p-8 text-center shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_top_right,white,transparent)] opacity-20 transition-opacity duration-300 group-hover:opacity-30"></div>
                <h3 className="text-2xl font-black text-navy relative z-10">Need a Custom Solution?</h3>
                <p className="mx-auto mt-4 max-w-xs text-sm font-medium text-navy/80 relative z-10">Our engineers can develop a workflow specific to your unique project requirements.</p>
                <Link to="/contact" className="group mt-8 flex w-full items-center justify-center rounded-lg bg-white px-6 py-4 text-sm font-bold text-navy shadow-sm transition-all duration-300 hover:bg-white/90 hover:shadow-md relative z-10">
                  Talk to an Expert
                  <MoveRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Gentle Divider */}
      <div className="w-full bg-white dark:bg-navy">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
            <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent dark:via-white/10"></div>
        </div>
      </div>

      {/* Advantage Section */}
      <section className="bg-background-light py-24 relative dark:bg-navy dark:border-t dark:border-white/5">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <Reveal>
            <div className="mb-16 text-center">
              <h2 className="text-3xl font-black tracking-tight text-navy dark:text-white">The Axion Advantage</h2>
              <div className="mx-auto mt-4 h-1 w-12 rounded-full bg-primary"></div>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
            <Reveal delay={0}>
              <div className="group flex flex-col items-center text-center cursor-default">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-md text-primary transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:text-navy group-hover:bg-primary dark:bg-navy-light dark:text-primary dark:group-hover:text-navy">
                  <Target size={32} />
                </div>
                <h4 className="text-lg font-bold text-navy dark:text-white">Uncompromising Precision</h4>
                <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-500 dark:text-slate-400">We adhere to the highest industry standards, ensuring every drawing and data point is 100% accurate before delivery.</p>
              </div>
            </Reveal>
            <Reveal delay={150}>
              <div className="group flex flex-col items-center text-center cursor-default">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-md text-primary transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:text-navy group-hover:bg-primary dark:bg-navy-light dark:text-primary dark:group-hover:text-navy">
                  <TrendingUp size={32} />
                </div>
                <h4 className="text-lg font-bold text-navy dark:text-white">Seamless Scalability</h4>
                <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-500 dark:text-slate-400">Our remote teams integrate directly into your workflow, scaling capacity up or down instantly based on your project cycles.</p>
              </div>
            </Reveal>
            <Reveal delay={300}>
              <div className="group flex flex-col items-center text-center cursor-default">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-md text-primary transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:text-navy group-hover:bg-primary dark:bg-navy-light dark:text-primary dark:group-hover:text-navy">
                  <Globe size={32} />
                </div>
                <h4 className="text-lg font-bold text-navy dark:text-white">Global Reach</h4>
                <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-500 dark:text-slate-400">Leverage a 24/7 operational model that keeps your projects moving forward while your headquarters is offline.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Gentle Divider */}
      <div className="w-full bg-background-light dark:bg-navy">
         <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
            <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-300 to-transparent opacity-60 dark:via-white/10"></div>
         </div>
      </div>

      {/* Bottom CTA */}
      <section className="bg-white pb-20 pt-10 relative dark:bg-navy">
        <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-background-light to-transparent opacity-50 pointer-events-none dark:from-navy dark:to-transparent"></div>
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10 relative z-10">
          <Reveal>
            <div className="flex flex-col items-center justify-between rounded-2xl bg-navy p-10 lg:flex-row lg:px-16 lg:py-14 transition-transform duration-500 hover:scale-[1.005] hover:shadow-2xl dark:bg-navy-light dark:border dark:border-white/10">
              <div className="max-w-xl text-center lg:text-left">
                <h2 className="text-3xl font-bold text-white md:text-4xl">Ready to optimize your operations?</h2>
                <p className="mt-4 text-sm text-gray-400">Join over 50+ global firms that trust Axion for their critical engineering and documentation needs.</p>
              </div>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row lg:mt-0">
                <Link to="/contact" className="group rounded-lg bg-primary px-8 py-3.5 text-sm font-bold text-navy transition-all duration-300 hover:bg-primary/90 hover:-translate-y-1 hover:shadow-lg flex items-center justify-center">
                  Start Your Project
                  <MoveRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link to="/contact" className="rounded-lg border border-gray-700 bg-transparent px-8 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:bg-white/5 hover:-translate-y-1">
                  View Case Studies
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default Services;