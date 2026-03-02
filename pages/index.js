import config from '../tier1-config.json';
import ContactForm from '../components/ContactForm';
import HardwareLinks from '../components/HardwareLinks';

export default function Home() {
    const { name, physical_address } = config.business_logic.company_details;
    const services = config.business_logic.service_offerings;

    return (
        <>
            <header className="py-8 px-6 md:px-12 border-b border-gray-200 dark:border-gray-800">
                <div className="max-w-7xl mx-auto flex justify-between items-center">
                    <h1 className="text-2xl font-bold font-secondary tracking-tight" style={{ color: config.brand_identity.colors.primary }}>
                        {name}
                    </h1>
                </div>
            </header>

            {/* Hero Section */}
            <section className="py-20 px-6 md:px-12 max-w-7xl mx-auto">
                <div className="max-w-3xl space-y-8">
                    <h2 className="text-5xl md:text-7xl font-extrabold tracking-tighter leading-tight font-secondary">
                        {config.brand_identity.seo_metadata.site_title}
                    </h2>
                    <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300">
                        {config.brand_identity.seo_metadata.site_description}
                    </p>
                    <div className="pt-4">
                        <HardwareLinks />
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section className="py-20 px-6 md:px-12 bg-gray-50 dark:bg-gray-800/50">
                <div className="max-w-7xl mx-auto">
                    <h3 className="text-3xl font-bold mb-12 font-secondary">Our Services</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.map((service, index) => (
                            <article key={index} className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 hover:shadow-md transition-shadow">
                                <h4 className="text-xl font-bold mb-3">{service.title}</h4>
                                <p className="text-gray-600 dark:text-gray-400 mb-4">{service.description}</p>
                                <p className="font-semibold" style={{ color: config.brand_identity.colors.primary }}>
                                    {service.price_estimate}
                                </p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <h3 className="text-3xl font-bold mb-4 font-secondary">Get in Touch</h3>
                    <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                        Ready to elevate your digital presence? Reach out to us below and our team will get back to you within 24 hours.
                    </p>
                </div>
                <ContactForm />
            </section>

            {/* Footer */}
            <footer className="py-12 px-6 md:px-12 border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-black">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-gray-500 font-medium">
                        &copy; {new Date().getFullYear()} {name}. All rights reserved.
                    </p>
                    <div className="flex gap-6 text-sm text-gray-500">
                        <p>{physical_address}</p>
                    </div>
                </div>
            </footer>
        </>
    );
}
