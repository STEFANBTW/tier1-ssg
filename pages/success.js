import Link from 'next/link';
import config from '../tier1-config.json';

export default function SuccessPage() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center px-6 md:px-12 bg-gray-50 dark:bg-gray-900 text-center">
            <div
                className="w-24 h-24 rounded-full flex items-center justify-center mb-8 shadow-xl"
                style={{ backgroundColor: config.brand_identity.colors.primary + '10', color: config.brand_identity.colors.primary }}
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
            </div>

            <h1 className="text-4xl font-extrabold mb-4 font-secondary">Message Received</h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-10 max-w-lg mx-auto leading-relaxed">
                Thank you for reaching out. Your secure transmission has been routed to our team, and we will contact you shortly.
            </p>

            <Link
                href="/"
                className="px-8 py-4 border-2 font-bold rounded-full transition-all hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black inline-block"
                style={{ borderColor: config.brand_identity.colors.primary, color: config.brand_identity.colors.primary }}
            >
                Return Home
            </Link>
        </div>
    );
}
