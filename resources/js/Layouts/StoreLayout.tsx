import { useState, useEffect, useRef, PropsWithChildren } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { useCart } from '@/contexts/CartContext';
import CartDrawer from '@/Components/CartDrawer';

const COLLECTIONS = [
    { label: 'Bridal Couture',        href: '/shop/bridal-couture',             sub: 'Custom wedding & event gowns' },
    { label: 'Bridal Ready-to-Wear',  href: '/shop/bridal-ready-to-wear',       sub: 'RTW collections & boutique orders' },
    { label: 'Little Princess',       href: '/shop/little-princess-collection', sub: 'Luxury kids event dresses' },
];

export default function StoreLayout({ children }: PropsWithChildren) {
    const [menuOpen,        setMenuOpen]        = useState(false);
    const [collectionsOpen, setCollectionsOpen] = useState(false);
    const [mobileCollOpen,  setMobileCollOpen]  = useState(false);
    const [scrolled,        setScrolled]        = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const { url } = usePage();
    const { count, openCart } = useCart();

    useEffect(() => {
        const fn = () => setScrolled(window.scrollY > 40);
        window.addEventListener('scroll', fn, { passive: true });
        return () => window.removeEventListener('scroll', fn);
    }, []);

    useEffect(() => { setMenuOpen(false); setCollectionsOpen(false); setMobileCollOpen(false); }, [url]);

    useEffect(() => {
        const fn = (e: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node))
                setCollectionsOpen(false);
        };
        document.addEventListener('mousedown', fn);
        return () => document.removeEventListener('mousedown', fn);
    }, []);

    return (
        <div className="min-h-screen flex flex-col bg-brand-cream">

            {/* ── Announcement bar ── */}
            <div className="bg-brand-dark py-2.5 px-4 text-center">
                <p className="text-[10px] tracking-mega uppercase font-light text-white/90">
                    Award-Winning Fashion Brand &nbsp;·&nbsp; Dar es Salaam, Tanzania &nbsp;🇹🇿&nbsp;·&nbsp; Free Consultation Available
                </p>
            </div>

            {/* ── Main nav ── */}
            <header className={`sticky top-0 z-40 bg-white transition-shadow duration-300 ${scrolled ? 'shadow-md' : ''}`}>
                <div className="border-b border-border-soft">
                    <div className="max-w-7xl mx-auto px-6 lg:px-10">
                        <div className="flex items-center gap-6 h-20">

                            {/* ── LOGO (left, flex) ── */}
                            <Link href="/" className="flex items-center gap-3 flex-shrink-0 group">
                                <img
                                    src="/Logo/Anna Collections Logo.jpg"
                                    alt="Annacollections"
                                    className="h-14 md:h-16 w-auto object-contain rounded-sm ring-1 ring-amber/30 ring-offset-1 shadow-sm"
                                    onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }}
                                />
                                <div className="flex flex-col leading-none">
                                    <span className="font-script text-xl sm:text-2xl text-brand-dark group-hover:text-charcoal transition-colors">
                                        Annacollections
                                    </span>
                                    <span className="text-[8px] sm:text-[9px] tracking-widest uppercase font-light text-muted mt-1">
                                        Elegance for Every Generation
                                    </span>
                                </div>
                            </Link>

                            {/* ── Nav links (desktop) ── */}
                            <nav className="hidden lg:flex items-center gap-7 ml-6">
                                <Link href="/" className="nav-link text-sm">Home</Link>

                                {/* Collections dropdown */}
                                <div ref={dropdownRef} className="relative">
                                    <button
                                        className="nav-link text-sm flex items-center gap-1"
                                        onClick={() => setCollectionsOpen(v => !v)}
                                    >
                                        Collections
                                        <svg className={`w-3 h-3 transition-transform duration-200 ${collectionsOpen ? 'rotate-180' : ''}`}
                                            fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </button>
                                    {collectionsOpen && (
                                        <div className="absolute top-full left-0 mt-3 w-72 bg-white border border-border-soft shadow-xl z-50">
                                            {COLLECTIONS.map(col => (
                                                <Link key={col.href} href={col.href}
                                                    className="flex flex-col px-5 py-4 hover:bg-brand-cream border-b border-border-soft last:border-0 group transition-colors">
                                                    <span className="text-[11px] tracking-ultra uppercase font-light text-brand-dark group-hover:text-charcoal transition-colors">
                                                        {col.label}
                                                    </span>
                                                    <span className="text-xs font-light text-muted mt-0.5">{col.sub}</span>
                                                </Link>
                                            ))}
                                            <Link href="/shop"
                                                className="flex items-center justify-center px-5 py-3 bg-brand-dark hover:bg-amber transition-colors duration-300 group">
                                                <span className="text-[10px] tracking-ultra uppercase font-light text-white group-hover:text-brand-dark transition-colors duration-300">View All Designs →</span>
                                            </Link>
                                        </div>
                                    )}
                                </div>

                                <Link href="/our-story" className="nav-link text-sm">Our Story</Link>
                                <Link href="/book-appointment" className="nav-link text-sm">Contact</Link>
                            </nav>

                            {/* ── Right actions ── */}
                            <div className="ml-auto flex items-center gap-4">
                                {/* Book Appointment (desktop) */}
                                <Link href="/book-appointment"
                                    className="hidden lg:inline-flex items-center gap-2 btn-amber py-2.5 px-5 text-[10px]">
                                    Book Appointment
                                </Link>

                                {/* Cart icon */}
                                <button onClick={openCart}
                                    className="relative p-2 text-brand-dark hover:text-charcoal transition-colors"
                                    aria-label="Open cart">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                                            d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                                    </svg>
                                    {count > 0 && (
                                        <span className="absolute -top-1 -right-1 w-4 h-4 bg-amber text-brand-dark text-[8px] font-bold rounded-full flex items-center justify-center">
                                            {count}
                                        </span>
                                    )}
                                </button>

                                {/* Mobile hamburger / close */}
                                <button className="lg:hidden p-2 text-brand-dark hover:text-charcoal transition-colors"
                                    onClick={() => setMenuOpen(v => !v)}
                                    aria-label={menuOpen ? 'Close menu' : 'Open menu'}>
                                    {menuOpen ? (
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                    ) : (
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
                                        </svg>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* ── Mobile menu — always in DOM, driven by CSS transitions ── */}
            <div className={`fixed inset-0 z-50 lg:hidden transition-all duration-300 ease-in-out ${menuOpen ? 'visible' : 'invisible'}`}>

                {/* Dim backdrop — fades in/out */}
                <div
                    className={`absolute inset-0 bg-brand-dark/60 transition-opacity duration-300 ${menuOpen ? 'opacity-100' : 'opacity-0'}`}
                    onClick={() => setMenuOpen(false)}
                />

                {/* Slide panel — comes in from the right */}
                <div className={`absolute top-0 right-0 h-full w-full sm:w-[360px] bg-white flex flex-col shadow-2xl
                    transition-transform duration-300 ease-in-out
                    ${menuOpen ? 'translate-x-0' : 'translate-x-full'}`}>

                    {/* Panel top bar — logo + close */}
                    <div className="flex items-center justify-between px-6 h-20 border-b border-border-soft flex-shrink-0">
                        <Link href="/" className="flex items-center gap-3" onClick={() => setMenuOpen(false)}>
                            <img src="/Logo/Anna Collections Logo.jpg" alt="Annacollections"
                                className="h-12 w-auto object-contain rounded-sm ring-1 ring-amber/30 ring-offset-1 shadow-sm"
                                onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }} />
                            <span className="font-script text-2xl text-amber leading-none">Annacollections</span>
                        </Link>
                        <button onClick={() => setMenuOpen(false)}
                            className="p-2 text-brand-dark hover:text-charcoal transition-colors"
                            aria-label="Close menu">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    {/* Nav links */}
                    <nav className="flex-1 overflow-y-auto px-6 py-6">
                        <ul className="space-y-1">

                            {/* Home */}
                            <li>
                                <Link href="/"
                                    className="flex items-center py-4 border-b border-border-soft font-serif text-xl font-light text-brand-dark hover:text-charcoal transition-colors">
                                    Home
                                </Link>
                            </li>

                            {/* Collections accordion */}
                            <li>
                                <button
                                    onClick={() => setMobileCollOpen(v => !v)}
                                    className="w-full flex items-center justify-between py-4 border-b border-border-soft font-serif text-xl font-light text-brand-dark hover:text-charcoal transition-colors">
                                    <span>Collections</span>
                                    <svg className={`w-5 h-5 flex-shrink-0 transition-transform duration-300 ${mobileCollOpen ? 'rotate-180' : ''}`}
                                        fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </button>

                                {/* Accordion — smooth height transition via max-height */}
                                <div className={`overflow-hidden transition-all duration-300 ease-in-out ${mobileCollOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                                    <ul className="pl-2 py-2 space-y-1 bg-brand-cream border-b border-border-soft">
                                        {COLLECTIONS.map(col => (
                                            <li key={col.href}>
                                                <Link href={col.href}
                                                    className="flex flex-col py-3 px-4 hover:bg-white transition-colors group">
                                                    <span className="text-sm font-normal text-brand-dark group-hover:text-charcoal transition-colors">{col.label}</span>
                                                    <span className="text-xs font-light text-muted mt-0.5">{col.sub}</span>
                                                </Link>
                                            </li>
                                        ))}
                                        <li>
                                            <Link href="/shop"
                                                className="flex items-center py-3 px-4 text-sm font-light text-brand-dark hover:text-charcoal transition-colors">
                                                View All Designs →
                                            </Link>
                                        </li>
                                    </ul>
                                </div>
                            </li>

                            {/* Our Story */}
                            <li>
                                <Link href="/our-story"
                                    className="flex items-center py-4 border-b border-border-soft font-serif text-xl font-light text-brand-dark hover:text-charcoal transition-colors">
                                    Our Story
                                </Link>
                            </li>

                            {/* Contact */}
                            <li>
                                <Link href="/book-appointment"
                                    className="flex items-center py-4 border-b border-border-soft font-serif text-xl font-light text-brand-dark hover:text-charcoal transition-colors">
                                    Contact
                                </Link>
                            </li>
                        </ul>
                    </nav>

                    {/* Bottom CTA */}
                    <div className="px-6 py-6 border-t border-border-soft flex-shrink-0">
                        <Link href="/book-appointment"
                            className="btn-amber w-full text-center block py-4 text-sm">
                            Book Appointment
                        </Link>
                    </div>
                </div>
            </div>

            {/* ── Cart drawer ── */}
            <CartDrawer />

            {/* ── Content ── */}
            <main className="flex-1">{children}</main>

            {/* ── Footer ── */}
            <footer className="bg-brand-dark text-white">
                <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-16 pb-10">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-12 border-b border-white/20">

                        {/* Brand */}
                        <div className="md:col-span-2">
                            <div className="flex items-center gap-3 mb-4">
                                <img src="/Logo/Anna Collections Logo.jpg" alt="Annacollections"
                                    className="h-12 w-auto object-contain rounded-sm ring-1 ring-amber/40"
                                    onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }} />
                                <div>
                                    <p className="font-script text-2xl text-amber leading-none">Annacollections</p>
                                    <p className="text-[9px] tracking-widest uppercase font-light text-white/85 mt-1">Elegance for Every Generation</p>
                                </div>
                            </div>
                            <p className="text-sm font-light text-white/90 leading-relaxed max-w-sm mb-5">
                                Award-winning luxury fashion brand from Dar es Salaam, Tanzania.
                                Bridal couture, ready-to-wear collections and luxury kids event dresses.
                            </p>
                            <p className="text-[11px] tracking-ultra uppercase font-light text-amber">
                                VAA · PENDEZA · FURAHI
                            </p>
                        </div>

                        {/* Collections */}
                        <div>
                            <p className="text-[10px] tracking-widest uppercase font-light text-amber mb-5">Collections</p>
                            <ul className="space-y-3">
                                {COLLECTIONS.map(col => (
                                    <li key={col.href}>
                                        <Link href={col.href}
                                            className="text-sm font-light text-white/90 hover:text-white transition-colors">
                                            {col.label}
                                        </Link>
                                    </li>
                                ))}
                                <li><Link href="/shop" className="text-sm font-light text-white/90 hover:text-white transition-colors">All Designs</Link></li>
                            </ul>
                        </div>

                        {/* Contact */}
                        <div>
                            <p className="text-[10px] tracking-widest uppercase font-light text-amber mb-5">Connect</p>
                            <ul className="space-y-3">
                                <li><a href="mailto:info@annacollections.co.tz" className="text-sm font-light text-white/90 hover:text-white transition-colors">info@annacollections.co.tz</a></li>
                                <li className="text-sm font-light text-white/90">Dar es Salaam, Tanzania 🇹🇿</li>
                                <li><a href="https://www.instagram.com/anna____collections/" target="_blank" rel="noreferrer" className="text-sm font-light text-white/90 hover:text-white transition-colors">@anna____collections</a></li>
                                <li><a href="https://www.instagram.com/annacollections_kids/" target="_blank" rel="noreferrer" className="text-sm font-light text-white/90 hover:text-white transition-colors">@annacollections_kids</a></li>
                                <li className="pt-2">
                                    <Link href="/book-appointment" className="btn-outline-light py-2 px-5 text-[10px] inline-block">Book Appointment</Link>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="flex flex-col md:flex-row items-center justify-between gap-3 pt-8">
                        <p className="text-[10px] tracking-wide uppercase font-light text-white/65">
                            © {new Date().getFullYear()} Annacollections. All rights reserved.
                        </p>
                        <p className="text-[10px] tracking-wide uppercase font-light text-white/65">
                            Fashion School: @afa_tanzania
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
