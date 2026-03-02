import Head from 'next/head';
import { Inter, Playfair_Display } from 'next/font/google';
import config from '../tier1-config.json';
import '../styles/globals.css';

// Zero-lookup Build-Time Font Integration
const primaryFont = Inter({
    subsets: ['latin'],
    variable: '--font-primary',
    display: 'swap',
});

const secondaryFont = Playfair_Display({
    subsets: ['latin'],
    variable: '--font-secondary',
    display: 'swap',
});

export default function App({ Component, pageProps }) {
    const { seo_metadata, colors } = config.brand_identity;

    return (
        <>
            <Head>
                {/* Core Web Vitals & Base SEO Supremacy */}
                <title>{seo_metadata.site_title}</title>
                <meta name="description" content={seo_metadata.site_description} />
                <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />

                {/* OpenGraph / Social Share Rendering */}
                <meta property="og:title" content={seo_metadata.site_title} />
                <meta property="og:description" content={seo_metadata.site_description} />
                <meta property="og:image" content={seo_metadata.open_graph_image_url} />
                <meta property="og:type" content="website" />

                {/* Twitter Card Architecture */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content={seo_metadata.site_title} />
                <meta name="twitter:description" content={seo_metadata.site_description} />
                <meta name="twitter:image" content={seo_metadata.open_graph_image_url} />

                {/* Browser Theme Adaptation */}
                <meta name="theme-color" content={colors.primary} />
            </Head>

            {/* Dark Mode Responsive Root Wrapper */}
            <main className={`${primaryFont.variable} ${secondaryFont.variable} font-primary bg-background-light text-text-light dark:bg-background-dark dark:text-text-dark min-h-screen transition-colors duration-300`}>
                <Component {...pageProps} />
            </main>
        </>
    );
}
