import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.tsx',
    ],

    theme: {
        extend: {
            colors: {
                // ── Annacollections brand palette ──────────────────────────
                amber:        '#FFE007',   // primary — logo yellow-gold
                'amber-light':'#FFE94D',   // lighter for gradients
                'amber-dark': '#CCB400',   // deeper for hover states
                'brand-dark': '#1C0A00',   // very dark warm brown (logo text)
                'brand-cream':'#FDF8EC',   // warm cream — main background
                'brand-ivory':'#FAF4E4',   // slightly deeper ivory
                // ── Supporting tones ──────────────────────────────────────
                charcoal:     '#1C1C1C',
                muted:        '#7A6A5A',
                'border-soft':'#EDE3D0',
            },
            fontFamily: {
                script: ['Great Vibes', 'cursive'],
                serif:  ['Cormorant Garamond', 'Georgia', ...defaultTheme.fontFamily.serif],
                sans:   ['Inter', ...defaultTheme.fontFamily.sans],
            },
            letterSpacing: {
                ultra: '0.25em',
                mega:  '0.35em',
            },
        },
    },

    plugins: [forms],
};
