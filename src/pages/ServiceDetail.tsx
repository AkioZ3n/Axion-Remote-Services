import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { Reveal } from '../components/Reveal';

// Mock data for the services
const servicesData: Record<string, { title: string; description: string; longDescription: string; benefits: string[] }> = {
  'cad-engineering-drawings': {
    title: "CAD & Engineering Drawings",
    description: "Professional 2D/3D modeling and blueprint conversions for global engineering standards.",
    longDescription: "Our CAD & Engineering Drawings service provides high-precision modeling and drafting solutions tailored for architectural, mechanical, and civil engineering projects. We employ industry-standard software to deliver accurate, scalable, and compliant drawings that meet global engineering codes. Whether you need to convert legacy blueprints to digital formats or require complex 3D modeling for new prototypes, our team ensures every detail is captured with mathematical precision.",
    benefits: [
      "2D to 3D Conversions",
      "BIM Modeling (Revit)",
      "Mechanical Parts Design",
      "Architectural Floor Plans",
      "Structural Steel Detailing",
      "Civil Engineering Drafts"
    ]
  },
  'technical-drafting': {
    title: "Technical Drafting",
    description: "Detailed schematics, shop drawings, and technical documentation for the manufacturing and construction sectors.",
    longDescription: "We specialize in creating detailed technical drafts that serve as the blueprint for manufacturing and construction. Our drafts ensure clarity, accuracy, and adherence to production standards, minimizing errors on the factory floor or construction site. We work closely with your engineers to translate concepts into fabrication-ready documents.",
    benefits: [
      "Shop Drawings",
      "As-Built Drawings",
      "Fabrication Drawings",
      "P&ID Diagrams",
      "Electrical Schematics",
      "Assembly Instructions"
    ]
  },
  'data-entry-documentation': {
    title: "Data Entry & Documentation",
    description: "High-accuracy processing, digital record management, and structured data entry solutions.",
    longDescription: "Transform your raw data into organized, actionable digital assets. Our data entry and documentation specialists ensure high speed and 99.9% accuracy, handling everything from invoice processing to large-scale database management. We implement rigorous quality control measures to ensure data integrity across all your systems.",
    benefits: [
      "CRM Data Cleansing",
      "Invoice & PO Processing",
      "Medical Record Data Entry",
      "Document Digitization",
      "Form Processing",
      "Database Maintenance"
    ]
  },
  'audit-support': {
    title: "Audit Support",
    description: "Streamlining compliance, pre-audit documentation, and verification processes.",
    longDescription: "Prepare for financial and operational audits with confidence. Our team assists in organizing records, verifying compliance documentation, and ensuring that your specialized reports meet the rigorous standards of external auditors. We act as an extension of your internal team to reduce the stress and workload during audit cycles.",
    benefits: [
      "Pre-Audit File Preparation",
      "Compliance Checklist Verification",
      "Financial Record Reconciliation",
      "Internal Control Documentation",
      "Regulatory Reporting Support",
      "Variance Analysis"
    ]
  },
  'remote-back-office': {
    title: "Remote Back-Office",
    description: "Scalable administrative and operational support to optimize business efficiency.",
    longDescription: "Offload time-consuming administrative tasks to our dedicated remote teams. From executive assistance to supply chain coordination, we provide the operational backbone that allows your core team to focus on strategic growth. Our solutions are flexible, allowing you to scale support up or down based on seasonal demands.",
    benefits: [
      "Virtual Executive Assistance",
      "Supply Chain Coordination",
      "HR & Payroll Support",
      "Customer Support Operations",
      "Calendar & Email Management",
      "Vendor Management"
    ]
  }
};

const ServiceDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? servicesData[slug] : undefined;

  useEffect(() => {
    window.scrollTo(0, 0);

    if (service) {
      // Dynamic SEO: Update Title
      document.title = `${service.title} | Axion Remote Services`;

      // Dynamic SEO: Update Meta Description
      let metaDescription = document.querySelector('meta[name="description"]');
      if (!metaDescription) {
        metaDescription = document.createElement('meta');
        metaDescription.setAttribute('name', 'description');
        document.head.appendChild(metaDescription);
      }
      metaDescription.setAttribute('content', service.description);
    } else {
      document.title = 'Service Not Found | Axion Remote Services';
    }

    // Cleanup: Reset title when component unmounts
    return () => {
        document.title = 'Axion Remote Services';
    };
  }, [slug, service]);

  if (!service) {
    return (
      <div className="flex h-[60vh] w-full flex-col items-center justify-center px-6 pt-20">
        <h2 className="mb-4 text-3xl font-black text-navy dark:text-white">Service Not Found</h2>
        <p className="mb-8 text-slate-500">The service you are looking for does not exist or has been moved.</p>
        <Link to="/services" className="rounded-lg bg-primary px-6 py-3 font-bold text-navy hover:bg-primary/90">
          Back to Services
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full">
        {/* Header */}
        <div className="bg-navy py-20 md:py-32 relative overflow-hidden">
             <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-transparent z-10"></div>
             {/* Abstract background */}
             <div className="absolute top-[-50%] right-[-10%] h-[600px] w-[600px] rounded-full bg-primary/5 blur-[100px]"></div>

             <div className="container relative z-20 mx-auto px-6 lg:px-10">
                <Link to="/services" className="mb-8 inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-white transition-colors">
                    <ArrowLeft size={16} />
                    Back to Services
                </Link>
                <Reveal>
                    <h1 className="text-4xl font-black leading-tight text-white md:text-5xl lg:text-6xl mb-6">
                        {service.title}
                    </h1>
                </Reveal>
                <Reveal delay={100}>
                    <p className="max-w-2xl text-lg text-slate-300 md:text-xl">
                        {service.description}
                    </p>
                </Reveal>
             </div>
        </div>

        {/* Content */}
        <section className="bg-white py-16 md:py-24 dark:bg-navy dark:border-t dark:border-white/5">
            <div className="container mx-auto px-6 lg:px-10">
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
                    <Reveal>
                        <h3 className="text-2xl font-bold text-navy dark:text-white mb-6">Overview</h3>
                        <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-400 mb-8">
                            {service.longDescription}
                        </p>
                        <div className="h-1 w-20 bg-primary/50"></div>
                    </Reveal>
                    <Reveal delay={200}>
                         <div className="rounded-2xl bg-background-light p-8 dark:bg-navy-light border border-slate-100 dark:border-white/5">
                            <h3 className="text-xl font-bold text-navy dark:text-white mb-6">Key Capabilities</h3>
                            <ul className="space-y-4">
                                {service.benefits.map((benefit, idx) => (
                                    <li key={idx} className="flex items-start gap-3 group">
                                        <CheckCircle2 className="shrink-0 text-primary mt-0.5 transition-transform group-hover:scale-110" size={20} />
                                        <span className="text-slate-600 dark:text-slate-300 font-medium">{benefit}</span>
                                    </li>
                                ))}
                            </ul>
                         </div>
                    </Reveal>
                </div>
            </div>
        </section>

        {/* CTA */}
        <section className="bg-background-light py-16 dark:bg-navy-light relative overflow-hidden">
            <div className="absolute top-0 right-0 -mr-20 -mt-20 h-64 w-64 rounded-full bg-primary/5 blur-3xl pointer-events-none"></div>
            <div className="container mx-auto px-6 lg:px-10 text-center relative z-10">
                <h2 className="text-3xl font-black text-navy dark:text-white mb-4">Need expertise in {service.title}?</h2>
                <p className="mb-8 text-slate-500 dark:text-slate-400 max-w-xl mx-auto">Get in touch with our specialists to discuss how we can support your specific project requirements.</p>
                <Link to="/contact" className="inline-block rounded-lg bg-primary px-8 py-4 font-bold text-navy hover:bg-primary/90 hover:-translate-y-1 transition-all shadow-lg shadow-primary/20">
                    Request a Consultation
                </Link>
            </div>
        </section>
    </div>
  );
};

export default ServiceDetail;