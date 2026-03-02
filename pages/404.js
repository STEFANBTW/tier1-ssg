import Link from 'next/link';
import config from '../tier1-config.json';

export default function Custom404() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center px-6 md:px-12 bg-gray-50 dark:bg-gray-900 text-center">
            <h1 className="text-9xl font-extrabold tracking-tighter mb-4 opacity-10" style={{ color: config.brand_identity.colors.primary }}>
                404
            </h1>
            <h2 className="text-3xl font-bold mb-6 font-secondary">Signal Lost</h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-10 max-w-lg mx-auto">
                The endpoint you're trying to reach does not exist or has been re-routed.
            </p>

            <Link
                href="/"
                className="px-8 py-4 text-white font-bold rounded-full transition-transform hover:scale-105 inline-block shadow-lg"
                style={{ backgroundColor: config.brand_identity.colors.primary }}
                aria-label="Return to Main Framework"
            >
                Return to Safety
            </Link>
        </div>
    );
}
