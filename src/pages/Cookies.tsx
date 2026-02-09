import React from 'react';
import { Reveal } from '../components/Reveal';

const Cookies: React.FC = () => {
  return (
    <div className="w-full">
      <div className="bg-navy py-16 md:py-24 dark:bg-navy border-b border-white/5">
        <div className="container mx-auto px-6 lg:px-10">
            <Reveal>
                <h1 className="text-3xl font-black text-white md:text-5xl">Cookies Policy</h1>
                <p className="mt-4 text-slate-400">Effective Date: 02/09/2026</p>
            </Reveal>
        </div>
      </div>

      <section className="bg-white py-16 md:py-24 dark:bg-navy">
        <div className="container mx-auto px-6 lg:px-10 max-w-4xl">
            <div className="prose prose-lg prose-slate dark:prose-invert max-w-none">
                <Reveal>
                    <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-400 mb-8">
                        This policy explains how Axion Remote Services uses cookies on our website.
                    </p>
                </Reveal>

                <Reveal delay={100}>
                    <div className="mb-10">
                        <h2 className="text-2xl font-bold text-navy dark:text-white mb-4">1. What Are Cookies?</h2>
                        <p className="text-slate-600 dark:text-slate-400">
                            Cookies are small files stored on your device that help websites function properly.
                        </p>
                    </div>
                </Reveal>

                <Reveal delay={200}>
                    <div className="mb-10">
                        <h2 className="text-2xl font-bold text-navy dark:text-white mb-4">2. How We Use Cookies</h2>
                        <p className="text-slate-600 dark:text-slate-400 mb-4">We use cookies to:</p>
                        <ul className="list-disc list-inside space-y-2 text-slate-600 dark:text-slate-400 ml-4 mb-4">
                            <li>Ensure website functionality</li>
                            <li>Improve user experience</li>
                            <li>Analyze website traffic</li>
                        </ul>
                        <p className="font-medium text-navy dark:text-white">We do not use cookies for aggressive advertising.</p>
                    </div>
                </Reveal>

                <Reveal delay={300}>
                    <div className="mb-10">
                        <h2 className="text-2xl font-bold text-navy dark:text-white mb-4">3. Managing Cookies</h2>
                        <p className="text-slate-600 dark:text-slate-400 mb-4">
                            You can disable cookies through your browser settings.
                        </p>
                        <p className="text-slate-500 italic dark:text-slate-500 text-sm">
                            Please note that some features of the website may not work properly if cookies are disabled.
                        </p>
                    </div>
                </Reveal>

                <Reveal delay={400}>
                    <div className="mb-10">
                        <h2 className="text-2xl font-bold text-navy dark:text-white mb-4">4. Updates</h2>
                        <p className="text-slate-600 dark:text-slate-400">
                            We may update this policy occasionally. The latest version will always be posted on our website.
                        </p>
                    </div>
                </Reveal>
            </div>
        </div>
      </section>
    </div>
  );
};

export default Cookies;