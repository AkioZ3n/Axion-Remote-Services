import React from 'react';
import { ShieldCheck, Banknote, FileCheck, Ruler, ClipboardCheck, Settings, Zap, TrendingUp, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal } from '../components/Reveal';

const Home: React.FC = () => {
  return (
    <div className="w-full overflow-hidden">
      {/* Hero Section */}
      <section className="relative w-full pt-6 pb-24 md:pt-12 md:pb-32 lg:pt-16 lg:pb-40">
        {/* Animated Background */}
        <div className="absolute inset-0 -z-10 overflow-hidden bg-background-light dark:bg-navy transition-colors duration-500">
          {/* Soft Gradients with slow animation */}
          <div
            className="absolute top-[-20%] left-[-10%] h-[800px] w-[800px] rounded-full bg-primary/5 blur-[120px] animate-pulse"
            style={{ animationDuration: '8s' }}
          ></div>
          <div
            className="absolute bottom-[-20%] right-[-10%] h-[800px] w-[800px] rounded-full bg-blue-500/5 blur-[120px] animate-pulse"
            style={{ animationDuration: '10s', animationDelay: '1s' }}
          ></div>
          <div
            className="absolute top-[40%] left-[30%] h-[600px] w-[600px] rounded-full bg-purple-500/5 blur-[100px] animate-pulse"
            style={{ animationDuration: '12s', animationDelay: '2s' }}
          ></div>
        </div>

        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <div className="flex flex-col gap-12 lg:flex-row lg:items-center lg:gap-16">
            <div className="flex flex-col gap-8 lg:w-[60%] z-10">
              <Reveal>
                <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-white/50 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary backdrop-blur-sm transition-transform hover:scale-105 cursor-default dark:bg-white/5">
                  <span className="h-2 w-2 rounded-full bg-primary animate-pulse"></span>
                  Global Outsourcing Partner
                </div>
              </Reveal>
              <Reveal delay={100}>
                <div className="flex flex-col">
                  <h1 className="text-5xl font-black leading-[0.9] tracking-tighter text-navy md:text-6xl lg:text-[4.5rem] xl:text-[5.5rem] dark:text-white mb-6">
                    Premium Accounting, Drafting & Back-Office Support for <span className="text-primary">Growing Businesses</span>
                  </h1>
                  <p className="max-w-xl text-lg font-medium leading-relaxed text-slate-600 md:text-xl dark:text-slate-400">
                    Empowering global corporations with high-accuracy financial reporting, scalable bookkeeping, and meticulous data management solutions.
                  </p>
                </div>
              </Reveal>
              <Reveal delay={200}>
                <div className="flex flex-wrap gap-4">
                  <Link to="/contact" className="group flex h-14 min-w-[160px] items-center justify-center rounded-lg bg-primary px-8 text-base font-bold text-navy shadow-lg shadow-primary/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/30">
                    Get Started
                  </Link>
                  <Link to="/services" className="flex h-14 min-w-[160px] items-center justify-center rounded-lg border border-slate-200 bg-white/80 px-8 text-base font-bold text-navy backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:bg-white hover:shadow-lg dark:bg-white/5 dark:border-white/10 dark:text-white dark:hover:bg-white/10">
                    View Solutions
                  </Link>
                </div>
              </Reveal>
            </div>

            <div className="relative w-full lg:w-[40%] mt-8 lg:mt-0 opacity-90 hover:opacity-100 transition-opacity duration-500 hidden md:block">
              <Reveal delay={300}>
                <div className="relative aspect-[4/5] md:aspect-square lg:aspect-[4/5] overflow-hidden rounded-3xl shadow-2xl ring-1 ring-slate-900/5 dark:ring-white/10">
                  <div className="absolute inset-0 bg-gradient-to-tr from-navy/20 to-transparent z-10"></div>
                  <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuD9CDMepoXrsDuAOhoIiGF7x4CAS2cKaT2HFYZjD5yubr_mvdw6QTyIoGB2CQ9PNOhRZG7pi7NpgSgk-ZIfYgWtN9y3dR6Aht-jX93CyLqTdSYGPsQWaXcW63xiOF1PSoMUvOLFBqrUNIB2DBpnuq09sMRnM08BkyPbN-tM9A1quHh_Su1QmgF0omslx98DUb3mPgQZOP_inPlZdTRdmvhijYHX1zTFQ_-v8L90SDPOzlRug10NDeTzsuZP8LSI0VZBZMQgn3Tx-wQ"
                    alt="Data Analysis Dashboard"
                    className="h-full w-full object-cover transform hover:scale-105 transition-transform duration-700"
                    // @ts-ignore - fetchPriority is valid in React 19 but types might lag
                    fetchPriority="high"
                    loading="eager"
                  />

                  {/* Floating Elements on Image */}
                  <div className="absolute bottom-6 left-6 right-6 z-20">
                    <div className="rounded-xl bg-white/95 p-4 backdrop-blur-md shadow-lg border border-white/20 dark:bg-navy/90 dark:border-white/10">
                      <div className="flex items-center gap-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-600">
                          <ShieldCheck size={20} />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-navy dark:text-white">Audit Ready</p>
                          <p className="text-[10px] text-slate-500 dark:text-slate-400">100% Compliance Score</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Gentle Divider */}
      <div className="w-full px-6 md:px-10 flex justify-center">
        <div className="h-px w-full max-w-[1400px] bg-gradient-to-r from-transparent via-slate-200 to-transparent dark:via-white/10"></div>
      </div>

      {/* Core Expertise Section */}
      <section className="px-6 py-16 md:px-10 md:py-24 relative bg-white dark:bg-navy transition-colors duration-500">
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-16 flex flex-col justify-between gap-6 md:mb-20 md:flex-row md:items-start lg:gap-12">
            <div className="max-w-[700px]">
              <Reveal>
                <h2 className="mb-4 text-[10px] font-bold uppercase tracking-[0.2em] text-primary">Core Expertise</h2>
              </Reveal>
              <Reveal delay={100}>
                <h3 className="text-3xl font-black leading-tight tracking-tight text-navy md:text-5xl dark:text-white">
                  Specialized Financial & Data Operations
                </h3>
              </Reveal>
            </div>
            <Reveal delay={200}>
              <p className="max-w-[450px] text-base leading-relaxed text-slate-500 md:pt-2 md:text-lg dark:text-slate-400">
                Strategic accounting and back-office support delivered with corporate precision and global scalability.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {/* Card 1 */}
            <Reveal delay={0} className="h-full">
              <div className="group flex h-full flex-col gap-6 rounded-2xl border border-white/5 bg-navy p-8 shadow-2xl transition-all duration-300 hover:-translate-y-2 hover:shadow-primary/5 hover:border-white/10 md:p-10 cursor-default dark:bg-navy-light dark:border-white/5">
                <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-primary text-navy shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                  <Banknote size={28} />
                </div>
                <div className="flex flex-col gap-3">
                  <h4 className="text-xl font-bold text-white group-hover:text-primary transition-colors">Accounting Services</h4>
                  <p className="text-sm leading-relaxed text-white/70">
                    Comprehensive bookkeeping, accounts payable/receivable, and financial statement preparation tailored to international standards.
                  </p>
                </div>
              </div>
            </Reveal>
            {/* Card 2 */}
            <Reveal delay={150} className="h-full">
              <div className="group flex h-full flex-col gap-6 rounded-2xl border border-white/5 bg-navy p-8 shadow-2xl transition-all duration-300 hover:-translate-y-2 hover:shadow-primary/5 hover:border-white/10 md:p-10 cursor-default dark:bg-navy-light dark:border-white/5">
                <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-primary text-navy shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                  <Ruler size={28} />
                </div>
                <div className="flex flex-col gap-3">
                  <h4 className="text-xl font-bold text-white group-hover:text-primary transition-colors">Drafting Services</h4>
                  <p className="text-sm leading-relaxed text-white/70">
                    Professional architectural and engineering drafting solutions, providing high-precision CAD technical drawings for complex global projects.
                  </p>
                </div>
              </div>
            </Reveal>
            {/* Card 3 */}
            <Reveal delay={300} className="h-full md:col-span-2 lg:col-span-1">
              <div className="group flex h-full flex-col gap-6 rounded-2xl border border-white/5 bg-navy p-8 shadow-2xl transition-all duration-300 hover:-translate-y-2 hover:shadow-primary/5 hover:border-white/10 md:p-10 cursor-default dark:bg-navy-light dark:border-white/5">
                <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-primary text-navy shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                  <FileCheck size={28} />
                </div>
                <div className="flex flex-col gap-3">
                  <h4 className="text-xl font-bold text-white group-hover:text-primary transition-colors">Data Management</h4>
                  <p className="text-sm leading-relaxed text-white/70">
                    Clean, structured data processing and digital asset documentation to support audit readiness and financial transparency.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Methodology Section */}
      <section className="bg-background-light py-16 md:py-24 relative overflow-hidden dark:bg-navy dark:border-t dark:border-white/5 transition-colors duration-500">
        {/* Top Fade */}
        <div className="absolute top-0 left-0 w-full h-16 bg-gradient-to-b from-white to-transparent opacity-50 pointer-events-none dark:from-navy dark:to-transparent"></div>

        <div className="mx-auto max-w-[1400px] px-6 md:px-10 relative z-10">
          <div className="mb-16 text-center md:mb-20">
            <Reveal>
              <h2 className="mb-4 text-[10px] font-bold uppercase tracking-[0.2em] text-primary">Our Approach</h2>
              <h3 className="text-3xl font-black leading-tight tracking-tight text-navy md:text-5xl dark:text-white">Our Proven Methodology</h3>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
            {[
              { id: "01", icon: <ClipboardCheck size={32} />, title: "Assessment", desc: "Understanding client needs and operational landscape to tailor our approach." },
              { id: "02", icon: <Settings size={32} />, title: "Implementation", desc: "Setting up robust workflows and integrating seamless communication channels." },
              { id: "03", icon: <Zap size={32} />, title: "Execution", desc: "Precise drafting and accounting delivery with rigorous quality control." },
              { id: "04", icon: <TrendingUp size={32} />, title: "Optimization", desc: "Continuous improvement, strategic reporting, and performance scaling." }
            ].map((step, idx) => (
              <Reveal key={step.id} delay={idx * 150}>
                <div className="relative flex flex-col items-center text-center group cursor-default">
                  <div className="relative mb-6">
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 select-none text-[80px] font-black leading-none text-primary/10 transition-colors group-hover:text-primary/20">
                      {step.id}
                    </div>
                    <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl border border-navy/5 bg-white shadow-xl text-navy transition-all duration-300 group-hover:scale-110 group-hover:border-primary/30 group-hover:shadow-primary/20 group-hover:text-primary dark:bg-navy-light dark:border-white/5 dark:text-white">
                      {step.icon}
                    </div>
                  </div>
                  <h4 className="mb-3 text-xl font-bold text-navy transition-colors group-hover:text-primary dark:text-white">{step.title}</h4>
                  <p className="max-w-[240px] text-sm leading-relaxed text-slate-500 dark:text-slate-400">{step.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Gentle Divider */}
      <div className="w-full bg-background-light dark:bg-navy transition-colors duration-500">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent dark:via-white/10"></div>
        </div>
      </div>

      {/* Industries Section */}
      <section className="bg-white py-16 md:py-24 relative dark:bg-navy dark:border-t dark:border-white/5 transition-colors duration-500">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <div className="mb-12 text-center md:mb-16">
            <Reveal>
              <h2 className="mb-4 text-[10px] font-bold uppercase tracking-[0.2em] text-primary">Industries</h2>
              <h3 className="text-3xl font-black leading-tight tracking-tight text-navy md:text-5xl dark:text-white">Sectors We Empower</h3>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "Corporate Finance", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAU9AaHcdedCbnZe5dL0w-SwHDGPqTiSV1RGn4eVxPhmXsPiRwQ55_fcLGUAS5Nh1yWzY2JahPGPx_tKQigfYXlIqHQSK0qt4NhQ_HCfGAi_b6PjwT1OGmS9ecI2OygVePnDuyaQcWy8TtIY14KfekXuKJBv_Wk-78Gr-1IlT6gmxs4ooj7FRX8sUv7LYm_jQ_8mKL-WFpCtfd_4GkrR14WMMcDKkDaMi3oObiE4oEJiGgGUOhg03Yvya4N1ekyyXXvXEmpInC4nMA", desc: "M&A support, consolidation, and reporting for multinational entities." },
              { title: "Engineering Firms", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAt6i1IuZuxniZEWXRecPJawenmCNQlTV0vYk1f4IrXD_UMv6ral8bkjrbzRgxhN4xDgJeOjuYvzsQjzkzxRIUvNStGM0zzKSskk9V6WGZ2dBrIUs0gzBFBB832G9E06v8yC_cbM5UMRB4XYeVATpvo3vh4ZfGo2Q_4HWLohMmb10t2FHkfRyXBmQKygX8kQUK7SR8oMeLaWzJ0vPuA73B4E1CL3pY9SAm5WtlUBJ-BtupxXhzexQP2lDyddCnQ8py2OYOz6kqBcyk", desc: "Project-based accounting, resource utilization tracking, and financial overhead management." },
              { title: "Professional Services", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCeXLHzMdZiwMIQFzJzazwMqlMSi88dTIgyW95RB4UhdxmxZvrIlupA4KF03NGd9FJ7qClBWdz35wSrJqrjM9NYePgmTiVWxlYrjtntL_FKHqmLnFX19s6hOJvnNKTK43K5HGGQb1zZP_JqzoMbjHEcgWZ33UznOEr5hS1yX07EKVagjaQtDDUtBYL_hTnFvWpiwLjVkt3S3t8UW-T_NEMdLCgxDCm9_zkrK-_TvtQngJB06tbZsNUni2WclsE4dcaaC1ecgZJaoLg", desc: "Project-based accounting and resource utilization tracking for modern consultancy groups." },
              { title: "Insolvency Firms", image: "/insolvency_firms.png", desc: "Bankruptcy administration, financial restructuring, and liquidation accounting services." },
              { title: "Banking", image: "/banking.png", desc: "Financial compliance, reconciliation, and robust accounting support for financial institutions." },
              { title: "Energy Sector", image: "/energy_sector.png", desc: "Asset management, contract accounting, and compliance reporting for energy companies." }
            ].map((item, index) => (
              <Reveal key={index} delay={index * 150} className={`block h-full`}>
                <Link to="/industries" className="group relative block h-[400px] overflow-hidden rounded-2xl md:h-[450px] shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
                  <div className="absolute inset-0 z-10 bg-gradient-to-t from-navy/90 via-navy/20 to-transparent"></div>
                  {/* Optimized Image Component replacing background-image */}
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute bottom-0 left-0 z-20 p-8 text-left">
                    <h5 className="mb-2 text-2xl font-bold text-white group-hover:text-primary transition-colors">{item.title}</h5>
                    <p className="max-w-[280px] text-sm text-gray-300 transition-colors group-hover:text-white">{item.desc}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Gentle Divider */}
      <div className="w-full px-6 md:px-10 flex justify-center">
        <div className="h-px w-full max-w-[1400px] bg-gradient-to-r from-transparent via-slate-200 to-transparent dark:via-white/10"></div>
      </div>

      {/* CTA Section */}
      <section className="px-6 py-16 md:px-10 md:py-24">
        <Reveal>
          <div className="relative mx-auto flex flex-col items-center overflow-hidden rounded-[2rem] bg-navy p-10 text-center shadow-2xl transition-transform duration-500 hover:scale-[1.01] md:rounded-[2.5rem] md:p-16 lg:max-w-[1400px] lg:p-24 dark:bg-navy-light dark:border dark:border-white/10">
            <h2 className="relative z-10 mb-6 max-w-[900px] text-3xl font-black leading-[1.1] text-white md:mb-8 md:text-4xl lg:text-[56px]">
              Ready to optimize your business operations?
            </h2>
            <p className="relative z-10 mb-10 max-w-[700px] text-base font-medium text-white/70 md:mb-12 md:text-lg lg:text-xl">
              Join leading firms that trust Axion for precision, reliability, and scalable accounting support.
            </p>
            <div className="relative z-10 flex flex-wrap justify-center gap-4">
              <Link to="/contact" className="group h-14 rounded-lg bg-primary px-8 text-base font-bold text-navy transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/20 md:px-10 flex items-center justify-center gap-2">
                Talk to an Expert
                <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link to="/contact" className="h-14 rounded-lg border border-white/20 bg-transparent px-8 text-base font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 md:px-10 flex items-center justify-center">
                Request a Proposal
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
};

export default Home;