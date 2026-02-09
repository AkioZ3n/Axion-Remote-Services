import React from 'react';
import { Reveal } from '../components/Reveal';

const Terms: React.FC = () => {
  return (
    <div className="w-full">
      <div className="bg-navy py-16 md:py-24 dark:bg-navy border-b border-white/5">
        <div className="container mx-auto px-6 lg:px-10">
            <Reveal>
                <h1 className="text-3xl font-black text-white md:text-5xl">Terms & Conditions</h1>
                <p className="mt-4 text-slate-400">Effective Date: 02/09/2026</p>
            </Reveal>
        </div>
      </div>

      <section className="bg-white py-16 md:py-24 dark:bg-navy">
        <div className="container mx-auto px-6 lg:px-10 max-w-4xl">
            <div className="prose prose-lg prose-slate dark:prose-invert max-w-none">
                <Reveal>
                    <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-400 mb-8">
                        These Terms govern the use of our website and services provided by Axion Remote Services.
                    </p>
                </Reveal>

                <Reveal delay={100}>
                    <div className="mb-10">
                        <h2 className="text-2xl font-bold text-navy dark:text-white mb-4">1. Our Services</h2>
                        <p className="text-slate-600 dark:text-slate-400 mb-4">Axion Remote Services provides:</p>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-4">
                            <li className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                                <span className="h-1.5 w-1.5 rounded-full bg-primary"></span>
                                Accounting & bookkeeping
                            </li>
                            <li className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                                <span className="h-1.5 w-1.5 rounded-full bg-primary"></span>
                                Drafting & CAD support
                            </li>
                            <li className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                                <span className="h-1.5 w-1.5 rounded-full bg-primary"></span>
                                Data management
                            </li>
                            <li className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                                <span className="h-1.5 w-1.5 rounded-full bg-primary"></span>
                                Audit support
                            </li>
                        </ul>
                        <p className="text-slate-500 italic dark:text-slate-500 text-sm">The exact scope of work will be outlined in individual agreements.</p>
                    </div>
                </Reveal>

                <Reveal delay={200}>
                    <div className="mb-10">
                        <h2 className="text-2xl font-bold text-navy dark:text-white mb-4">2. Client Responsibilities</h2>
                        <p className="text-slate-600 dark:text-slate-400 mb-4">Clients agree to:</p>
                        <ul className="list-disc list-inside space-y-2 text-slate-600 dark:text-slate-400 ml-4 mb-4">
                            <li>Provide accurate and complete information</li>
                            <li>Give timely access to required systems or documents</li>
                            <li>Review deliverables promptly</li>
                            <li>Pay invoices on time</li>
                        </ul>
                        <p className="font-medium text-navy dark:text-white">We are not responsible for errors caused by incomplete or incorrect information provided by the client.</p>
                    </div>
                </Reveal>

                <Reveal delay={300}>
                    <div className="mb-10">
                        <h2 className="text-2xl font-bold text-navy dark:text-white mb-4">3. Payments</h2>
                        <ul className="list-disc list-inside space-y-2 text-slate-600 dark:text-slate-400 ml-4">
                            <li>Fees are defined in service agreements</li>
                            <li>Payments must be made within agreed terms</li>
                            <li>Late payments may result in paused services</li>
                        </ul>
                    </div>
                </Reveal>

                <Reveal delay={400}>
                    <div className="mb-10">
                        <h2 className="text-2xl font-bold text-navy dark:text-white mb-4">4. Confidentiality</h2>
                        <p className="text-slate-600 dark:text-slate-400">
                            Both parties agree to keep business information confidential. This obligation continues even after services end.
                        </p>
                    </div>
                    
                    <div className="mb-10">
                        <h2 className="text-2xl font-bold text-navy dark:text-white mb-4">5. Intellectual Property</h2>
                        <ul className="list-disc list-inside space-y-2 text-slate-600 dark:text-slate-400 ml-4">
                            <li>Clients retain ownership of their original data</li>
                            <li>Deliverables become the client’s property after full payment</li>
                            <li>Axion retains ownership of internal tools and processes</li>
                        </ul>
                    </div>

                    <div className="mb-10">
                        <h2 className="text-2xl font-bold text-navy dark:text-white mb-4">6. Limitation of Liability</h2>
                        <p className="text-slate-600 dark:text-slate-400 mb-4">
                            To the extent permitted by law, Axion is not liable for indirect or consequential damages.
                        </p>
                        <p className="text-slate-600 dark:text-slate-400">
                            Total liability will not exceed the amount paid for services during the previous 12 months.
                        </p>
                    </div>

                    <div className="mb-10">
                        <h2 className="text-2xl font-bold text-navy dark:text-white mb-4">7. Termination</h2>
                        <p className="text-slate-600 dark:text-slate-400">
                            Either party may terminate services according to the agreed contract terms.
                        </p>
                    </div>
                </Reveal>
            </div>
        </div>
      </section>
    </div>
  );
};

export default Terms;