/** @type {import('tailwindcss').Config} */
const config = require('./tier1-config.json');

module.exports = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx}",
        "./components/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'media',
    theme: {
        extend: {
            colors: {
                primary: config.brand_identity.colors.primary,
                secondary: config.brand_identity.colors.secondary,
                background: {
                    light: config.brand_identity.colors.background_light,
                    dark: config.brand_identity.colors.background_dark
                },
                text: {
                    light: config.brand_identity.colors.text_light,
                    dark: config.brand_identity.colors.text_dark
                }
            },
            fontFamily: {
                primary: ['var(--font-primary)'],
                secondary: ['var(--font-secondary)'],
            }
        },
    },
    plugins: [
        require('@tailwindcss/typography'),
    ],
};
