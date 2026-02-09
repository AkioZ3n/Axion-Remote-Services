import React from 'react';
import { Droplets, Settings, Building2, LineChart, CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal } from '../components/Reveal';

const Industries: React.FC = () => {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative w-full overflow-hidden bg-navy py-16 md:py-24 lg:py-32">
        <div className="absolute inset-0 opacity-40">
            <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/80 to-transparent z-10"></div>
            <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCocq2L-WOf3OKVZxH8B7fWPLvQV73lpb7sfroETD_QQ46KeJTVtBoZkUHLUpA1EPQOGfkKRWQRp4GXitJbvB3r23_cDX9V_OWNzdWZcf9mcAdo9c2cn7R-LRdhXjmz-6pf2hsfqZlqUgxGzp1ocTSGTKP5ATQPucTKR8wsh63toEYzUUIRisNLd1E8AyDdBkK6MLNlKhWFzcz1kSlStxEXiF-COWMFu6iQ8okFlMdakxChTrlMdIOwiif1BAM18VC3c1vvlnaDr20" 
                alt="Modern corporate building architecture" 
                className="h-full w-full object-cover"
                // @ts-ignore
                fetchPriority="high"
                loading="eager"
            />
        </div>
        <div className="container relative z-20 mx-auto px-6 lg:px-10">
            <div className="max-w-3xl">
                <Reveal>
                  <span className="mb-4 inline-block rounded border border-primary/30 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-primary md:text-xs hover:bg-white/20 transition-colors cursor-default">Domain Expertise</span>
                </Reveal>
                <Reveal delay={100}>
                  <h1 className="mb-6 text-4xl font-black leading-[1.1] tracking-tighter text-white md:text-5xl lg:text-7xl">
                      Industries <span className="text-primary">Served</span>
                  </h1>
                </Reveal>
                <Reveal delay={200}>
                  <p className="mb-8 max-w-2xl text-base font-normal leading-relaxed text-gray-300 md:text-lg lg:text-xl">
                      Reliable, Precise, Globally Aligned solutions for specialized technical sectors. We bridge the gap between complex engineering needs and efficient remote execution.
                  </p>
                </Reveal>
                <Reveal delay={300}>
                  <div className="flex flex-col gap-4 sm:flex-row md:gap-5">
                      <Link to="/contact" className="group w-full rounded-lg bg-primary px-8 py-4 text-center text-base font-bold text-navy transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/30 sm:w-auto flex items-center justify-center gap-2">
                        Talk to an Expert
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                      <Link to="/services" className="w-full rounded-lg border border-white/20 bg-white/10 px-8 py-4 text-center text-base font-bold text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/20 hover:-translate-y-1 sm:w-auto">View Services</Link>
                  </div>
                </Reveal>
            </div>
        </div>
        {/* Accent Strip */}
        <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-navy via-primary to-navy opacity-80"></div>
      </section>

      {/* Content Section */}
      <section className="container mx-auto px-6 py-16 md:px-10 md:py-20 lg:py-24">
        <div className="mb-12 text-center md:mb-16">
            <Reveal>
              <h2 className="mb-4 text-3xl font-black leading-tight text-navy md:text-4xl dark:text-white">Our Specialized Verticals</h2>
              <p className="mx-auto max-w-2xl text-sm leading-relaxed text-gray-600 md:text-base dark:text-slate-400">Providing high-precision outsourcing that integrates seamlessly with your existing enterprise workflows.</p>
            </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {[
                { 
                    title: "Oilfield & Energy", 
                    icon: <Droplets size={28} />, 
                    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDeBj7rOWtK2h5fZ1uZaAVr6LLsD5Aqbe2VosEShWtJ5rr2cqNA706NAb7hWmTK-K51PMEQtxZsroH3eJ9DYVGHtbZNOTFQNDSJhK70Lw3GoIAAlE8KbklO0a6HXu0Uezo6FpiZaiQ3oDiz57j1YTWAHPlS37CqYNhDkrXtgDfhGAe2CPP0YpnvwJWZOnhBbxzS-UBJSSAC18iptGMQQxAF4NpyqPBV8HOPSLFUXgX9wdxGJNRWQEWZ84XzLz9zRHZatrVyivfol5E",
                    desc: "Supporting offshore, onshore, and renewable energy sectors with technical data services, well logs digitization, and environmental impact reporting.",
                    points: ["Well Log Processing", "GIS Mapping & Data Support", "Asset Management Services"]
                },
                { 
                    title: "Engineering & EPC", 
                    icon: <Settings size={28} />, 
                    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAtA8bWnup_i9ybix82DpHnRSM5hN8izQYE1u5vYXNoLLPhlEgFFaZqGQ-L-cWw5Bd4GVByRp-JCNYdisMLHZtjLHFog4mEaHWy9Ol8qxRVpENLJjc47mIrZMnyhR5Z-lxQHM5wqVTt-5mO46O_oI2o5HTN3k-_-4oTRnVowiMfW9HwsIO4d-Pu4MZgxe8ez9v13xcjqZ8ZzL_GLOsc2LKdpbYW8dWcDo3w5QIMzI4gH1_-Ngm_use6Gs5kFn5FMsOU5Edwt4--FI8",
                    desc: "Precision CAD drafting and project management support for large-scale infrastructure projects, ensuring technical accuracy and global compliance.",
                    points: ["2D/3D CAD Drafting", "Technical Documentation", "Structural Integrity Analysis"]
                },
                { 
                    title: "Architecture & Design", 
                    icon: <Building2 size={28} />, 
                    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDfvYmtBZcJpRfCiYzz01pNcXcqfAB0vsy-FS_tLc78B70tkKNL2TOQc4twVICPuiO2W4hDWrvpfLYF0LAeB5ev0WDRU3spPW2PEMXTMGmYbJfmkGKCzd3OMz-2O72Kb8xnnVYEtbo4lHOYoOgkqKtqD4Y6ws17xBJ9UvNTd6uzdgqn_7XXpplPLCm7PbMzwqb9ItR9s1-pax0zF3cv0PbmhVgxifoEdlSwdpQIqb7wno6BvwfSqroZEySalFBxJ1z6uHGbzntpHdA",
                    desc: "Comprehensive BIM modeling and design support for modern architectural firms, helping visualize complex structures with pixel-perfect precision.",
                    points: ["BIM & Revit Modeling", "Photorealistic Rendering", "Interior Design Assistance"]
                },
                { 
                    title: "Enterprise Operations", 
                    icon: <LineChart size={28} />, 
                    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCV6RV0FDzIqM3ovaHUtIDCqc8Juft1jvwYHjT_2wDsQf7Q78pxVbzqbOPQniXXwxr-6JfTqe1_qpYfHjd-y56zxZFKCmM9HwauXrHrQXOni9jGtV3rpHU8V1NOchUDW2dkd-Jzdk37C881KYQQnNVmzrE6a2flCweDZeDAeN_tj_DcSASl94J88lDHS3sihT-yQEbOdLHJi5MPWLllklpZP9I9TABVjwhmMLJM8G1dJt7JzbD98LsD8wohV9zl4Tsbpu2a80-34-A",
                    desc: "Optimizing back-office efficiency with globally aligned data and administrative services, ensuring operational scalability and cost management.",
                    points: ["Data Entry & Management", "Project Coordination", "Back-office Process Automation"]
                }
            ].map((industry, index) => (
                <Reveal key={index} delay={index * 150} className="h-full">
                  <div className="group flex h-full flex-col overflow-hidden rounded-xl border border-gray-100 bg-white shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:border-primary/20 cursor-default dark:bg-navy-light dark:border-white/5">
                      <div className="relative h-48 overflow-hidden md:h-56 lg:h-64">
                          <img 
                            src={industry.image} 
                            alt={industry.title} 
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" 
                          />
                          <div className="absolute inset-0 bg-navy/30 transition-all duration-500 group-hover:bg-navy/50"></div>
                          <div className="absolute bottom-4 left-4 flex items-center gap-3 md:bottom-6 md:left-6">
                              <div className="rounded-lg bg-white p-2 shadow-lg md:p-3 text-primary transition-transform duration-300 group-hover:scale-110">
                                  {industry.icon}
                              </div>
                              <h3 className="text-xl font-bold text-white md:text-2xl transition-colors group-hover:text-primary">{industry.title}</h3>
                          </div>
                      </div>
                      <div className="flex flex-1 flex-col p-6 md:p-8">
                          <p className="mb-6 text-sm leading-relaxed text-gray-600 md:text-base dark:text-slate-300">{industry.desc}</p>
                          <ul className="mt-auto space-y-3">
                              {industry.points.map((point, i) => (
                                  <li key={i} className="flex items-center gap-2 text-sm text-gray-500 transition-colors group-hover:text-navy dark:text-slate-400 dark:group-hover:text-white">
                                      <CheckCircle size={16} className="text-primary transition-transform group-hover:scale-110" />
                                      {point}
                                  </li>
                              ))}
                          </ul>
                      </div>
                  </div>
                </Reveal>
            ))}
        </div>
      </section>

      {/* Gentle Divider */}
      <div className="w-full px-6 md:px-10 flex justify-center">
        <div className="h-px w-full max-w-[1400px] bg-gradient-to-r from-transparent via-slate-300 to-transparent dark:via-white/10"></div>
      </div>

      {/* CTA Section */}
      <section className="bg-primary py-16 md:py-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 h-64 w-64 rounded-full bg-white/10 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -mb-10 -ml-10 h-64 w-64 rounded-full bg-navy/5 blur-3xl"></div>
        
        <div className="container mx-auto px-6 lg:px-10 relative z-10">
            <Reveal>
              <div className="flex flex-col items-center justify-between gap-10 md:gap-12 lg:flex-row">
                  <div className="max-w-2xl text-center lg:text-left text-navy">
                      <h2 className="mb-4 text-3xl font-black leading-tight md:text-4xl lg:text-5xl">Ready to optimize your sector's operations?</h2>
                      <p className="text-base text-navy/80 md:text-lg lg:text-xl">Partner with Axion to leverage specialized technical expertise and scale your delivery capabilities globally.</p>
                  </div>
                  <div className="flex w-full shrink-0 flex-col gap-4 sm:flex-row md:gap-6 sm:w-auto">
                      <Link to="/contact" className="group w-full rounded-lg bg-navy px-8 py-4 text-center font-bold text-white shadow-lg transition-all duration-300 hover:bg-navy/90 hover:-translate-y-1 hover:shadow-xl md:px-10 md:py-5 flex items-center justify-center gap-2">
                        Contact Our Experts
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                      <button className="w-full rounded-lg border border-navy/10 bg-white px-8 py-4 text-center font-bold text-navy shadow-sm transition-all duration-300 hover:bg-gray-50 hover:-translate-y-1 md:px-10 md:py-5">Download Brochure</button>
                  </div>
              </div>
            </Reveal>
        </div>
      </section>
    </div>
  );
};

export default Industries;