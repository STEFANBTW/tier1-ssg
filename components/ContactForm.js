import { useState } from 'react';
import { useRouter } from 'next/router';
import config from '../tier1-config.json';

export default function ContactForm() {
    const [status, setStatus] = useState('idle');
    const router = useRouter();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('submitting');

        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData.entries());

        try {
            const response = await fetch(process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT || config.external_endpoints.formspree_url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(data)
            });

            if (response.ok) {
                setStatus('success');
                router.push('/success'); // Redirects to static confirmation
            } else {
                setStatus('error');
            }
        } catch (error) {
            console.error('Serverless ingestion error:', error);
            setStatus('error');
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="max-w-xl mx-auto space-y-6 bg-white dark:bg-gray-900 p-8 rounded-xl shadow-lg border border-gray-100 dark:border-gray-800"
            aria-label="Secure Contact Form"
        >
            <div className="space-y-4">
                <div>
                    <label htmlFor="name" className="block text-sm font-semibold mb-2">Full Name</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        aria-required="true"
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-transparent focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                        placeholder="John Doe"
                    />
                </div>

                <div>
                    <label htmlFor="email" className="block text-sm font-semibold mb-2">Email Address</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        aria-required="true"
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-transparent focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                        placeholder="john@example.com"
                    />
                </div>

                <div>
                    <label htmlFor="message" className="block text-sm font-semibold mb-2">Message</label>
                    <textarea
                        id="message"
                        name="message"
                        rows="5"
                        required
                        aria-required="true"
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-transparent focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all resize-none"
                        placeholder="How can we help?"
                    ></textarea>
                </div>
            </div>

            <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full py-4 px-6 text-white font-bold rounded-lg transition-transform active:scale-95 disabled:opacity-70 flex items-center justify-center"
                style={{ backgroundColor: config.brand_identity.colors.primary }}
            >
                {status === 'submitting' ? 'Encrypting & Sending...' : 'Send Message'}
            </button>

            {status === 'error' && (
                <p className="text-red-500 text-sm mt-3 text-center font-medium" role="alert">
                    Unable to route message. Please verify connection and try again.
                </p>
            )}
        </form>
    );
}
