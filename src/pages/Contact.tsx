import React, { useState } from 'react';
import { Mail, Globe, HelpCircle, Users, Shield, Handshake, Lock, ArrowRight, CheckCircle, Loader2, CheckCircle2, AlertCircle, ChevronDown } from 'lucide-react';
import { Reveal } from '../components/Reveal';

const Contact: React.FC = () => {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        companyName: '',
        serviceType: '',
        message: ''
    });

    const [touched, setTouched] = useState<Record<string, boolean>>({});
    const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

    // Simple validation logic
    const validate = (name: string, value: string) => {
        switch (name) {
            case 'email':
                return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
            case 'firstName':
            case 'lastName':
            case 'companyName':
            case 'serviceType':
                return value.trim().length > 0;
            case 'message':
                return value.trim().length >= 10;
            default:
                return true;
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name } = e.target;
        setTouched(prev => ({ ...prev, [name]: true }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Validate all fields before submitting
        const allValid = Object.keys(formData).every(key => validate(key, formData[key as keyof typeof formData]));

        if (!allValid) {
            // Mark all as touched to show errors
            const allTouched = Object.keys(formData).reduce((acc, key) => ({ ...acc, [key]: true }), {} as Record<string, boolean>);
            setTouched(allTouched);
            return;
        }

        setStatus('submitting');

        try {
            const response = await fetch("https://formspree.io/f/xkovgjny", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                setStatus('success');
                setFormData({
                    firstName: '',
                    lastName: '',
                    email: '',
                    companyName: '',
                    serviceType: '',
                    message: ''
                });
                setTouched({});
            } else {
                const data = await response.json();
                console.error("Form submission error:", data);
                setStatus('idle');
                alert("There was a problem submitting your form. Please try again.");
            }
        } catch (error) {
            console.error("Form submission error:", error);
            setStatus('idle');
            alert("There was a problem submitting your form. Please check your internet connection.");
        }
    };

    // Helper to determine input visual state
    const getInputState = (name: keyof typeof formData) => {
        const isTouched = touched[name];
        const isValid = validate(name as string, formData[name as keyof typeof formData]);

        if (!isTouched) return 'neutral';
        return isValid ? 'success' : 'error';
    };

    const getBorderColor = (state: string) => {
        if (state === 'success') return 'border-green-500/50 bg-green-500/5 focus:border-green-500 focus:ring-green-500/20';
        if (state === 'error') return 'border-red-500/50 bg-red-500/5 focus:border-red-500 focus:ring-red-500/20';
        return 'border-slate-700 bg-slate-800/40 focus:border-primary focus:ring-primary/20 hover:border-primary/50';
    };

    return (
        <div className="w-full">
            {/* Header Content */}
            <div className="mx-auto max-w-[1400px] px-6 py-12 md:px-10">
                <div className="mb-12">
                    <Reveal>
                        <h1 className="mb-4 text-3xl font-black leading-tight tracking-tight text-navy md:text-5xl dark:text-white">Contact Axion Remote Services</h1>
                        <p className="max-w-2xl text-base text-slate-600 md:text-lg dark:text-slate-400">
                            Partner with global engineering and data experts to scale your enterprise operations. Our team is ready to design a custom solution for your needs.
                        </p>
                    </Reveal>
                </div>

                <div className="mb-16 grid grid-cols-1 items-start gap-8 md:mb-24 md:gap-16 lg:grid-cols-12">
                    {/* Form */}
                    <div className="lg:col-span-7">
                        <Reveal delay={100} className="h-full">
                            <div className="rounded-xl border border-slate-700 bg-navy p-6 shadow-lg md:p-8 h-full dark:bg-navy-light dark:border-white/10 relative overflow-hidden">

                                {/* Success Message Overlay */}
                                <div className={`absolute inset-0 z-20 flex flex-col items-center justify-center bg-navy p-8 text-center transition-all duration-500 ${status === 'success' ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}`}>
                                    <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-500/20 text-green-500">
                                        <CheckCircle2 size={40} className="animate-in zoom-in duration-500" />
                                    </div>
                                    <h3 className="mb-2 text-2xl font-bold text-white">Message Sent Successfully!</h3>
                                    <p className="mb-8 max-w-sm text-slate-400">Thank you for contacting Axion. Our specialized team has received your inquiry and will respond within 24 hours.</p>
                                    <button
                                        onClick={() => setStatus('idle')}
                                        className="rounded-lg bg-white/10 px-8 py-3 font-bold text-white transition-all hover:bg-white/20"
                                    >
                                        Send Another Message
                                    </button>
                                </div>

                                {/* Actual Form */}
                                <div className={`transition-opacity duration-300 ${status === 'success' ? 'opacity-0' : 'opacity-100'}`}>
                                    <h3 className="mb-6 text-xl font-bold text-white md:mb-8">Send an Inquiry</h3>
                                    <form className="space-y-4 md:space-y-6" onSubmit={handleSubmit}>
                                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
                                            {/* First Name */}
                                            <div className="space-y-2 group">
                                                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 md:text-xs transition-colors group-hover:text-primary group-focus-within:text-primary">First Name</label>
                                                <div className="relative">
                                                    <input
                                                        name="firstName"
                                                        value={formData.firstName}
                                                        onChange={handleChange}
                                                        onBlur={handleBlur}
                                                        required
                                                        className={`peer h-12 w-full rounded-lg border px-4 py-3 text-sm text-white placeholder-slate-500 focus:ring-4 transition-all duration-300 outline-none ${getBorderColor(getInputState('firstName'))}`}
                                                        placeholder="John"
                                                        type="text"
                                                    />
                                                    {/* Validation Icons */}
                                                    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                                                        <CheckCircle className={`text-green-500 transition-all duration-300 transform ${getInputState('firstName') === 'success' ? 'opacity-100 scale-100' : 'opacity-0 scale-0'}`} size={18} />
                                                        <AlertCircle className={`absolute top-0 right-0 text-red-500 transition-all duration-300 transform ${getInputState('firstName') === 'error' ? 'opacity-100 scale-100' : 'opacity-0 scale-0'}`} size={18} />
                                                    </div>
                                                </div>
                                            </div>
                                            {/* Last Name */}
                                            <div className="space-y-2 group">
                                                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 md:text-xs transition-colors group-hover:text-primary group-focus-within:text-primary">Last Name</label>
                                                <div className="relative">
                                                    <input
                                                        name="lastName"
                                                        value={formData.lastName}
                                                        onChange={handleChange}
                                                        onBlur={handleBlur}
                                                        required
                                                        className={`peer h-12 w-full rounded-lg border px-4 py-3 text-sm text-white placeholder-slate-500 focus:ring-4 transition-all duration-300 outline-none ${getBorderColor(getInputState('lastName'))}`}
                                                        placeholder="Doe"
                                                        type="text"
                                                    />
                                                    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                                                        <CheckCircle className={`text-green-500 transition-all duration-300 transform ${getInputState('lastName') === 'success' ? 'opacity-100 scale-100' : 'opacity-0 scale-0'}`} size={18} />
                                                        <AlertCircle className={`absolute top-0 right-0 text-red-500 transition-all duration-300 transform ${getInputState('lastName') === 'error' ? 'opacity-100 scale-100' : 'opacity-0 scale-0'}`} size={18} />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
                                            {/* Email */}
                                            <div className="space-y-2 group">
                                                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 md:text-xs transition-colors group-hover:text-primary group-focus-within:text-primary">Company Email</label>
                                                <div className="relative">
                                                    <input
                                                        name="email"
                                                        value={formData.email}
                                                        onChange={handleChange}
                                                        onBlur={handleBlur}
                                                        required
                                                        className={`peer h-12 w-full rounded-lg border px-4 py-3 text-sm text-white placeholder-slate-500 focus:ring-4 transition-all duration-300 outline-none ${getBorderColor(getInputState('email'))}`}
                                                        placeholder="john@company.com"
                                                        type="email"
                                                    />
                                                    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                                                        <CheckCircle className={`text-green-500 transition-all duration-300 transform ${getInputState('email') === 'success' ? 'opacity-100 scale-100' : 'opacity-0 scale-0'}`} size={18} />
                                                        <AlertCircle className={`absolute top-0 right-0 text-red-500 transition-all duration-300 transform ${getInputState('email') === 'error' ? 'opacity-100 scale-100' : 'opacity-0 scale-0'}`} size={18} />
                                                    </div>
                                                </div>
                                            </div>
                                            {/* Company Name */}
                                            <div className="space-y-2 group">
                                                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 md:text-xs transition-colors group-hover:text-primary group-focus-within:text-primary">Company Name</label>
                                                <div className="relative">
                                                    <input
                                                        name="companyName"
                                                        value={formData.companyName}
                                                        onChange={handleChange}
                                                        onBlur={handleBlur}
                                                        required
                                                        className={`peer h-12 w-full rounded-lg border px-4 py-3 text-sm text-white placeholder-slate-500 focus:ring-4 transition-all duration-300 outline-none ${getBorderColor(getInputState('companyName'))}`}
                                                        placeholder="Enterprise Corp"
                                                        type="text"
                                                    />
                                                    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                                                        <CheckCircle className={`text-green-500 transition-all duration-300 transform ${getInputState('companyName') === 'success' ? 'opacity-100 scale-100' : 'opacity-0 scale-0'}`} size={18} />
                                                        <AlertCircle className={`absolute top-0 right-0 text-red-500 transition-all duration-300 transform ${getInputState('companyName') === 'error' ? 'opacity-100 scale-100' : 'opacity-0 scale-0'}`} size={18} />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        {/* Service Type */}
                                        <div className="space-y-2 group">
                                            <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 md:text-xs transition-colors group-hover:text-primary group-focus-within:text-primary">Service Type</label>
                                            <div className="relative">
                                                <select
                                                    name="serviceType"
                                                    value={formData.serviceType}
                                                    onChange={handleChange}
                                                    onBlur={handleBlur}
                                                    required
                                                    className={`peer h-12 w-full rounded-lg border px-4 py-3 text-sm text-white focus:ring-4 transition-all duration-300 outline-none appearance-none cursor-pointer ${getBorderColor(getInputState('serviceType'))}`}
                                                >
                                                    <option value="" className="bg-navy text-slate-400">Select a service</option>
                                                    <option value="Financial and Audit Support" className="bg-navy">Financial and Audit Support</option>
                                                    <option value="Bookkeeping and Accounting" className="bg-navy">Bookkeeping and Accounting</option>
                                                    <option value="Data Entry and Documentation" className="bg-navy">Data Entry and Documentation</option>
                                                    <option value="CAD and Engineering Drawings" className="bg-navy">CAD and Engineering Drawings</option>
                                                    <option value="Digital Back-Offices Services" className="bg-navy">Digital Back-Offices Services</option>
                                                    <option value="Other" className="bg-navy">Other</option>
                                                </select>
                                                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 group-hover:text-primary group-focus-within:text-primary transition-colors">
                                                    <ChevronDown size={16} />
                                                </div>
                                                <div className="absolute right-10 top-1/2 -translate-y-1/2 pointer-events-none">
                                                    <CheckCircle className={`text-green-500 transition-all duration-300 transform ${getInputState('serviceType') === 'success' ? 'opacity-100 scale-100' : 'opacity-0 scale-0'}`} size={18} />
                                                </div>
                                            </div>
                                        </div>
                                        {/* Message */}
                                        <div className="space-y-2 group">
                                            <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 md:text-xs transition-colors group-hover:text-primary group-focus-within:text-primary">Project Scope & Message</label>
                                            <div className="relative">
                                                <textarea
                                                    name="message"
                                                    value={formData.message}
                                                    onChange={handleChange}
                                                    onBlur={handleBlur}
                                                    required
                                                    className={`w-full rounded-lg border px-4 py-3 text-sm text-white focus:ring-4 transition-all duration-300 outline-none placeholder-slate-500 ${getBorderColor(getInputState('message'))}`}
                                                    placeholder="Tell us about your project requirements (min 10 chars)..."
                                                    rows={4}
                                                ></textarea>
                                                <div className="absolute right-3 top-4 pointer-events-none">
                                                    <CheckCircle className={`text-green-500 transition-all duration-300 transform ${getInputState('message') === 'success' ? 'opacity-100 scale-100' : 'opacity-0 scale-0'}`} size={18} />
                                                    <AlertCircle className={`absolute top-0 right-0 text-red-500 transition-all duration-300 transform ${getInputState('message') === 'error' ? 'opacity-100 scale-100' : 'opacity-0 scale-0'}`} size={18} />
                                                </div>
                                            </div>
                                        </div>
                                        <button
                                            className="group flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-4 font-bold text-navy transition-all duration-300 hover:bg-yellow-500 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/20 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none"
                                            type="submit"
                                            disabled={status === 'submitting'}
                                        >
                                            {status === 'submitting' ? (
                                                <>
                                                    <Loader2 size={18} className="animate-spin" />
                                                    Sending Request...
                                                </>
                                            ) : (
                                                <>
                                                    Request Consultation
                                                    <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                                                </>
                                            )}
                                        </button>
                                    </form>
                                </div>
                            </div>
                        </Reveal>
                    </div>

                    {/* Side Content */}
                    <div className="flex flex-col gap-8 lg:col-span-5">
                        <Reveal delay={200}>
                            <div className="space-y-6">
                                <a href="mailto:info@axionremoteservices.com" className="flex items-center gap-4 group rounded-xl p-4 -ml-4 hover:bg-white hover:shadow-sm transition-all duration-300 border border-transparent hover:border-gray-100 dark:hover:bg-navy-light dark:hover:border-white/5">
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-navy">
                                        <Mail size={24} />
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-bold text-navy group-hover:text-primary transition-colors dark:text-white">Email Us</h4>
                                        <p className="text-sm text-slate-500 dark:text-slate-400">info@axionremoteservices.com</p>
                                        <p className="mt-0.5 text-[10px] text-slate-400">24-hour response time guaranteed.</p>
                                    </div>
                                </a>
                            </div>
                        </Reveal>

                        <Reveal delay={300}>
                            <div className="relative flex w-full flex-col gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-md hover:border-primary/20 dark:bg-navy-light dark:border-white/5">
                                <div className="flex items-center justify-between">
                                    <h4 className="flex items-center gap-2 text-sm font-bold text-navy dark:text-white">
                                        <Globe className="text-primary animate-pulse" size={20} />
                                        Globally Aligned
                                    </h4>
                                    <span className="rounded bg-green-100 px-2 py-0.5 text-[10px] font-bold text-green-700">24/7 Operations</span>
                                </div>
                                <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-lg border border-slate-100 bg-[#0c1e35] dark:border-white/10">
                                    <img
                                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuDeLX0g7TjX6ayaA2C6prTrowLdxpqTj85xu32vSrKKbFr92I1BuN2v3avDt3jOuRxhBobhIpR9DegdfjgHI-kFcaOX4DHbHWGK5C0HqEHRMMamOVBPWm4oQGWDJL4WaNsHA-fbGTzkx6vEmp7f96aw0qE8okPtS1cgOthbBrPlHgBR0ur3-jVlcogek7uyCRlDOHhLUrL09j4VediCn8_CEcaocLkfvuH8MSY08RUmzw4f_QwE08r6fxpV9XL7MIGOCcxl-IXHptQ"
                                        alt="Global Map"
                                        loading="lazy"
                                        decoding="async"
                                        className="w-full h-full object-cover opacity-60"
                                    />
                                    {/* Map Pins */}
                                    <div className="absolute top-[25%] left-[25%] h-2 w-2 rounded-full bg-primary shadow-[0_0_8px_rgba(250,198,56,1)] animate-ping"></div>
                                    <div className="absolute top-[25%] left-[25%] h-2 w-2 rounded-full bg-primary shadow-[0_0_8px_rgba(250,198,56,1)]"></div>

                                    <div className="absolute top-[35%] left-[50%] h-2 w-2 rounded-full bg-primary shadow-[0_0_8px_rgba(250,198,56,1)] animate-ping delay-300"></div>
                                    <div className="absolute top-[35%] left-[50%] h-2 w-2 rounded-full bg-primary shadow-[0_0_8px_rgba(250,198,56,1)]"></div>

                                    <div className="absolute top-[50%] left-[70%] h-2 w-2 rounded-full bg-primary shadow-[0_0_8px_rgba(250,198,56,1)] animate-ping delay-700"></div>
                                    <div className="absolute top-[50%] left-[70%] h-2 w-2 rounded-full bg-primary shadow-[0_0_8px_rgba(250,198,56,1)]"></div>
                                </div>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </div>

            {/* Gentle Divider */}
            <div className="w-full px-6 md:px-10 flex justify-center">
                <div className="h-px w-full max-w-[1400px] bg-gradient-to-r from-transparent via-slate-200 to-transparent dark:via-white/10"></div>
            </div>

            {/* FAQ Section */}
            <section className="bg-white py-16 md:py-24 dark:bg-navy dark:border-t dark:border-white/5">
                <div className="mx-auto max-w-[1400px] px-6 md:px-10">
                    <Reveal>
                        <div className="mb-12 text-center md:mb-16">
                            <h2 className="mb-4 text-2xl font-black tracking-tight text-navy md:text-4xl dark:text-white">Frequently Asked Questions</h2>
                            <p className="text-sm text-slate-600 md:text-base dark:text-slate-400">Clear answers to our most common operational and service inquiries.</p>
                        </div>
                    </Reveal>
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
                        {[
                            { icon: <HelpCircle size={20} />, q: "What services do you provide?", a: "We provide engineering drafting, CAD support, data management, audit assistance, and structured digital back-office solutions." },
                            { icon: <Users size={20} />, q: "Who do you work with?", a: "We support oilfield operators, engineering and EPC firms, architectural practices, and enterprise teams requiring reliable technical and operational support." },
                            { icon: <Globe size={20} />, q: "Do you operate internationally?", a: "Yes. We work with clients globally and align with international documentation and compliance standards." },
                            { icon: <Shield size={20} />, q: "How do you ensure quality?", a: "Our work follows defined workflows, review checkpoints, and standardized documentation processes to ensure accuracy and consistency." },
                            { icon: <Handshake size={20} />, q: "What engagement models do you offer?", a: "We support both project-based assignments and ongoing remote service partnerships, depending on client requirements." },
                            { icon: <Lock size={20} />, q: "How is client data protected?", a: "Client information is handled through secure file-sharing systems, controlled access protocols, and confidentiality agreements." },
                        ].map((faq, idx) => (
                            <Reveal key={idx} delay={idx * 100}>
                                <div className="group rounded-xl border border-slate-800 bg-[#071325] p-6 shadow-lg transition-all duration-300 hover:border-primary/40 hover:-translate-y-1 md:p-8 cursor-default h-full dark:bg-navy-light dark:border-white/10">
                                    <div className="mb-4 flex items-start gap-3 md:gap-4">
                                        <span className="mt-1 shrink-0 text-primary transition-transform duration-300 group-hover:scale-110">{faq.icon}</span>
                                        <h3 className="text-base font-bold leading-tight text-white md:text-lg group-hover:text-primary transition-colors">{faq.q}</h3>
                                    </div>
                                    <p className="ml-9 text-xs leading-relaxed text-slate-400 md:ml-10 md:text-sm group-hover:text-slate-300 transition-colors">{faq.a}</p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;