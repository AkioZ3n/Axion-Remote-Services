import React from 'react';
import { Reveal } from '../components/Reveal';

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="w-full">
      <div className="bg-navy py-16 md:py-24 dark:bg-navy border-b border-white/5">
        <div className="container mx-auto px-6 lg:px-10">
            <Reveal>
                <h1 className="text-3xl font-black text-white md:text-5xl">Privacy Policy</h1>
                <p className="mt-4 text-slate-400">Effective Date: 02/09/2026</p>
            </Reveal>
        </div>
      </div>

      <section className="bg-white py-16 md:py-24 dark:bg-navy">
        <div className="container mx-auto px-6 lg:px-10 max-w-4xl">
            <div className="prose prose-lg prose-slate dark:prose-invert max-w-none">
                <Reveal>
                    <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-400 mb-8">
                        At Axion Remote Services, we respect your privacy and protect your business information with care. This policy explains what we collect, how we use it, and how we keep it secure.
                    </p>
                </Reveal>

                <Reveal delay={100}>
                    <div className="mb-10">
                        <h2 className="text-2xl font-bold text-navy dark:text-white mb-4">1. Information We Collect</h2>
                        <p className="text-slate-600 dark:text-slate-400 mb-4">We may collect:</p>
                        
                        <div className="bg-background-light p-6 rounded-xl dark:bg-navy-light mb-6">
                            <h3 className="font-bold text-navy dark:text-white mb-2">Contact Information</h3>
                            <ul className="list-disc list-inside space-y-1 text-slate-600 dark:text-slate-400 ml-2">
                                <li>Name</li>
                                <li>Company name</li>
                                <li>Email address</li>
                                <li>Phone number</li>
                            </ul>
                        </div>

                        <div className="bg-background-light p-6 rounded-xl dark:bg-navy-light mb-6">
                            <h3 className="font-bold text-navy dark:text-white mb-2">Business Information</h3>
                            <ul className="list-disc list-inside space-y-1 text-slate-600 dark:text-slate-400 ml-2">
                                <li>Financial records</li>
                                <li>Accounting data</li>
                                <li>Project documents</li>
                                <li>Operational files shared for service delivery</li>
                            </ul>
                        </div>

                        <div className="bg-background-light p-6 rounded-xl dark:bg-navy-light">
                            <h3 className="font-bold text-navy dark:text-white mb-2">Website Data</h3>
                            <ul className="list-disc list-inside space-y-1 text-slate-600 dark:text-slate-400 ml-2">
                                <li>IP address</li>
                                <li>Browser type</li>
                                <li>Pages visited</li>
                            </ul>
                        </div>
                    </div>
                </Reveal>

                <Reveal delay={200}>
                    <div className="mb-10">
                        <h2 className="text-2xl font-bold text-navy dark:text-white mb-4">2. How We Use Your Information</h2>
                        <p className="text-slate-600 dark:text-slate-400 mb-4">We use your information to:</p>
                        <ul className="list-disc list-inside space-y-2 text-slate-600 dark:text-slate-400 ml-4 mb-4">
                            <li>Deliver accounting, drafting, and data services</li>
                            <li>Respond to inquiries</li>
                            <li>Schedule consultations</li>
                            <li>Send invoices</li>
                            <li>Improve our website and services</li>
                        </ul>
                        <p className="font-medium text-navy dark:text-white">We do not sell or trade your information.</p>
                    </div>
                </Reveal>

                <Reveal delay={300}>
                    <div className="mb-10">
                        <h2 className="text-2xl font-bold text-navy dark:text-white mb-4">3. Data Protection</h2>
                        <p className="text-slate-600 dark:text-slate-400 mb-4">We take security seriously. We use:</p>
                        <ul className="list-disc list-inside space-y-2 text-slate-600 dark:text-slate-400 ml-4 mb-4">
                            <li>Secure cloud systems</li>
                            <li>Encrypted file transfers</li>
                            <li>Access controls</li>
                            <li>Confidentiality agreements with team members</li>
                        </ul>
                        <p className="font-medium text-navy dark:text-white">Your business data is handled with strict confidentiality.</p>
                    </div>
                </Reveal>

                <Reveal delay={400}>
                    <div className="mb-10">
                        <h2 className="text-2xl font-bold text-navy dark:text-white mb-4">4. Sharing Information</h2>
                        <p className="text-slate-600 dark:text-slate-400 mb-4">We only share information:</p>
                        <ul className="list-disc list-inside space-y-2 text-slate-600 dark:text-slate-400 ml-4 mb-4">
                            <li>With trusted service providers (such as secure hosting providers)</li>
                            <li>When legally required</li>
                        </ul>
                        <p className="font-medium text-navy dark:text-white">We never share your data for marketing or advertising purposes.</p>
                    </div>
                </Reveal>

                <Reveal delay={500}>
                    <div className="mb-10">
                        <h2 className="text-2xl font-bold text-navy dark:text-white mb-4">5. Data Retention</h2>
                        <p className="text-slate-600 dark:text-slate-400">
                            We keep information only as long as necessary to provide services or meet legal requirements. After that, it is securely deleted.
                        </p>
                    </div>
                    
                    <div className="mb-10">
                        <h2 className="text-2xl font-bold text-navy dark:text-white mb-4">6. Your Rights</h2>
                        <p className="text-slate-600 dark:text-slate-400 mb-4">You may request to:</p>
                        <ul className="list-disc list-inside space-y-2 text-slate-600 dark:text-slate-400 ml-4 mb-6">
                            <li>Access your information</li>
                            <li>Correct inaccurate information</li>
                            <li>Request deletion (where legally permitted)</li>
                        </ul>
                        <p className="text-slate-600 dark:text-slate-400">
                            Contact us at: <a href="mailto:info@axionremoteservices.com" className="text-primary hover:underline">info@axionremoteservices.com</a>
                        </p>
                    </div>

                    <div className="mb-10">
                        <h2 className="text-2xl font-bold text-navy dark:text-white mb-4">7. Updates</h2>
                        <p className="text-slate-600 dark:text-slate-400">
                            We may update this policy from time to time. The latest version will always be available on our website.
                        </p>
                    </div>
                </Reveal>
            </div>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicy;