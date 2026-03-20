import { Head } from '@inertiajs/react';

interface Props {
    title: string;
    description?: string;
    image?: string;          // absolute URL
    type?: 'website' | 'product' | 'article';
    noIndex?: boolean;
}

const DEFAULT_DESC = 'Award-winning luxury fashion brand from Dar es Salaam, Tanzania. Bridal couture, ready-to-wear and luxury kids event dresses. Every piece made to order.';
const DEFAULT_IMG  = '/Logo/Anna Collections Logo.jpg';
const SITE_NAME    = 'Anna Collections';

export default function Seo({ title, description = DEFAULT_DESC, image = DEFAULT_IMG, type = 'website', noIndex = false }: Props) {
    const fullTitle = title.includes('Anna Collections') ? title : `${title} — Anna Collections`;

    return (
        <Head>
            <title>{fullTitle}</title>

            {noIndex && <meta name="robots" content="noindex, nofollow" />}

            <meta name="description" content={description} />

            {/* Open Graph */}
            <meta property="og:title" content={fullTitle} />
            <meta property="og:description" content={description} />
            <meta property="og:image" content={image} />
            <meta property="og:type" content={type === 'product' ? 'og:product' : type} />

            {/* Twitter */}
            <meta name="twitter:title" content={fullTitle} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={image} />
        </Head>
    );
}
