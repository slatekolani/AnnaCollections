import { Link } from '@inertiajs/react';
import StoreLayout from '@/Layouts/StoreLayout';
import Seo from '@/Components/Seo';
import { useCart } from '@/contexts/CartContext';
import { Category, Product } from '@/types/models';

interface Props { categories: Category[]; featured: Product[]; }

const VALUES = [
    { num: '01', title: 'Customer Devotion',    desc: 'Our clients are at the heart of everything we create. We listen, we understand, and we deliver experiences that exceed every expectation.' },
    { num: '02', title: 'Timeless Elegance',    desc: 'Every Annacollections piece is designed with a vision that transcends trends — reflecting grace, sophistication and enduring beauty.' },
    { num: '03', title: 'Exceptional Craft',    desc: 'Quality is our signature. We dedicate ourselves to meticulous attention to detail, luxurious fabrics and expert artistry in every stitch.' },
    { num: '04', title: 'Creativity & Vision',  desc: 'We embrace creativity to design unique pieces that celebrate individuality and modern elegance while maintaining the essence of luxury couture.' },
    { num: '05', title: 'Legacy & Celebration', desc: 'Annacollections celebrates life\'s milestones — from a child\'s first celebration to a bride\'s most unforgettable day, and beyond.' },
];

export default function Welcome({ categories, featured }: Props) {
    return (
        <StoreLayout>
            <Seo
                title="Annacollections — Elegance for Every Generation"
                description="Award-winning luxury fashion brand from Dar es Salaam, Tanzania. Bridal couture, ready-to-wear collections and luxury kids event dresses. Every piece handcrafted to order."
            />

            {/* ═══ HERO — VIDEO ══════════════════════════════════════════ */}
            <section className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-brand-dark">
                {/* Background fashion video */}
                <video
                    autoPlay muted loop playsInline
                    className="absolute inset-0 w-full h-full object-cover opacity-50"
                >
                    <source src="/Video/Intro Video 2.mp4" type="video/mp4" />
                </video>

                {/* Dark + amber gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/70 via-brand-dark/50 to-brand-dark/80" />
                <div className="absolute inset-0 pointer-events-none"
                    style={{ background: 'radial-gradient(ellipse at 30% 70%, rgba(212,137,10,0.18) 0%, transparent 55%)' }} />

                {/* Ornamental corners */}
                <div className="absolute top-10 left-10 w-14 h-14 border-l-2 border-t-2 border-amber/30" />
                <div className="absolute top-10 right-10 w-14 h-14 border-r-2 border-t-2 border-amber/30" />
                <div className="absolute bottom-10 left-10 w-14 h-14 border-l-2 border-b-2 border-amber/30" />
                <div className="absolute bottom-10 right-10 w-14 h-14 border-r-2 border-b-2 border-amber/30" />

                {/* Hero content */}
                <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
                    {/* Logo */}


                    <p className="font-script text-4xl md:text-5xl text-amber mb-3 drop-shadow">Annacollections</p>

                    <div className="flex items-center justify-center gap-5 mb-10">
                        <div className="h-px w-20 bg-amber/50" />
                        <p className="text-[12px] tracking-mega uppercase font-light text-white/85">Elegance for Every Generation</p>
                        <div className="h-px w-20 bg-amber/50" />
                    </div>

                    <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-light text-white leading-tight tracking-wide mb-5">
                        Where Every Moment<br />
                        <em className="text-amber/90 not-italic">Becomes Timeless</em>
                    </h1>

                    <p className="text-base font-light text-white/80 tracking-wide mb-12 max-w-lg mx-auto leading-relaxed">
                        Award-winning bridal couture & luxury fashion born in Dar es Salaam.
                        Crafting extraordinary designs for life's greatest milestones.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/book-appointment" className="btn-amber text-sm px-10 py-4">
                            Book Bridal Consultation
                        </Link>
                        <Link href="/shop" className="btn-outline-light text-sm px-10 py-4">
                            Explore Collections
                        </Link>
                    </div>

                    <p className="text-[10px] tracking-mega uppercase font-light text-amber mt-14">
                        VAA · PENDEZA · FURAHI
                    </p>
                </div>

                {/* Scroll indicator */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
                    <p className="text-[8px] tracking-mega uppercase text-white/50">Scroll</p>
                    <div className="w-px h-12 bg-gradient-to-b from-amber/40 to-transparent animate-pulse" />
                </div>
            </section>

            {/* ═══ COLLECTIONS ═══════════════════════════════════════════ */}
            <section className="py-24 md:py-32 bg-brand-cream">
                <div className="max-w-7xl mx-auto px-6 lg:px-10">
                    <div className="text-center mb-16">
                        <p className="section-eyebrow mb-3">Our Collections</p>
                        <h2 className="font-serif text-4xl md:text-5xl font-light text-brand-dark tracking-wide mb-5">
                            Crafted for Life's Greatest Moments
                        </h2>
                        <div className="w-12 h-0.5 bg-amber mx-auto" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[
                            { slug: 'bridal-couture',             title: 'Bridal Couture',       sub: 'Custom-Made',         desc: 'Exclusively crafted wedding, pre-wedding, reception, traditional bridal attire and luxury event gowns.', cta: 'Book Consultation', href: '/book-appointment', isEmail: false },
                            { slug: 'bridal-ready-to-wear',       title: 'Bridal RTW',           sub: 'Ready-to-Wear',       desc: 'Exquisite ready-to-wear bridal gowns for boutiques, retail partners and modern brides.',                  cta: 'View Collection',   href: '/shop/bridal-ready-to-wear', isEmail: false },
                            { slug: 'little-princess-collection', title: 'Little Princess',      sub: 'Kids Luxury Dresses', desc: 'Birthday celebrations, communion, flower girl, baptism and every family milestone — dressed in luxury.',   cta: 'Shop Kids',         href: '/shop/little-princess-collection', isEmail: false },
                        ].map(col => {
                            const cat = categories.find(c => c.slug === col.slug);
                            return (
                                <div key={col.slug} className="group flex flex-col bg-white border border-border-soft hover:border-amber/40 transition-colors duration-500">
                                    <div className="relative overflow-hidden" style={{ aspectRatio: '3/4' }}>
                                        {cat?.image_url ? (
                                            <img src={cat.image_url} alt={col.title}
                                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                                        ) : (
                                            <div className="w-full h-full bg-gradient-to-br from-amber/5 via-amber/15 to-amber/30 flex items-center justify-center">
                                                <span className="font-script text-5xl text-amber/25">{col.title}</span>
                                            </div>
                                        )}
                                        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/75 via-transparent to-transparent" />
                                        <div className="absolute bottom-0 left-0 right-0 p-6">
                                            <p className="text-[9px] tracking-mega uppercase font-light text-amber mb-1">{col.sub}</p>
                                            <h3 className="font-serif text-2xl font-light text-white">{col.title}</h3>
                                        </div>
                                    </div>
                                    <div className="p-7 flex flex-col flex-1">
                                        <p className="text-sm font-light text-muted leading-relaxed mb-6 flex-1">{col.desc}</p>
                                        <Link href={col.href} className="btn-outline text-center text-sm">{col.cta}</Link>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ═══ FEATURED PRODUCTS ═════════════════════════════════════ */}
            {featured.length > 0 && (
                <section className="py-24 bg-white">
                    <div className="max-w-7xl mx-auto px-6 lg:px-10">
                        <div className="text-center mb-14">
                            <p className="section-eyebrow mb-3 text-sm">Curated Selection</p>
                            <h2 className="font-serif text-4xl md:text-5xl font-light text-brand-dark tracking-wide mb-5">Featured Designs</h2>
                            <div className="w-12 h-0.5 bg-amber mx-auto" />
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-12">
                            {featured.map(p => <ProductCard key={p.id} product={p} />)}
                        </div>
                        <div className="text-center mt-14">
                            <Link href="/shop" className="btn-outline text-sm px-12">View All Designs</Link>
                        </div>
                    </div>
                </section>
            )}

            {/* ═══ GENERATIONAL STORY ════════════════════════════════════ */}
            <section id="our-story" className="py-24 md:py-36 bg-brand-ivory relative overflow-hidden">
                {/* Ambient decoration */}
                <div className="absolute top-0 left-0 w-64 h-64 bg-amber/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber/5 rounded-full translate-x-1/3 translate-y-1/3" />

                <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
                    <p className="section-eyebrow mb-4 text-sm">The Annacollections Story</p>
                    <h2 className="font-script text-5xl md:text-6xl text-amber mb-8">A Legacy of Elegance</h2>
                    <div className="w-12 h-0.5 bg-amber mx-auto mb-12" />

                    <div className="space-y-6 mb-12">
                        {[
                            'A baby girl wears Annacollections…',
                            'Grows into a beautiful bride…',
                            'Becomes a mother, choosing Annacollections for her own daughter…',
                        ].map((line, i) => (
                            <div key={i} className="flex items-center gap-4 justify-center">
                                <div className="w-2 h-2 bg-amber rounded-full flex-shrink-0" />
                                <p className="font-serif text-2xl md:text-3xl font-light text-brand-dark italic">{line}</p>
                            </div>
                        ))}
                    </div>

                    <div className="w-12 h-0.5 bg-amber mx-auto mb-10" />

                    <p className="text-lg font-light text-charcoal leading-loose max-w-xl mx-auto mb-10">
                        The story of Annacollections began with a simple passion for fashion and a dream to create beauty through design.
                        What began as a small tailoring service grew into an award-winning luxury brand — built on passion,
                        craftsmanship and a commitment to making every woman and every child feel extraordinary.
                    </p>

                    <p className="font-serif text-2xl italic text-brand-dark mb-10">
                        "Fashion should celebrate life, create memories, and connect generations."
                    </p>

                    <p className="text-sm tracking-mega uppercase font-normal text-charcoal">VAA · PENDEZA · FURAHI</p>
                </div>
            </section>

            {/* ═══ VALUES — EDITORIAL NUMBERED ═══════════════════════════ */}
            <section className="bg-brand-dark">
                <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6">
                    <div className="text-center py-16 border-b border-white/10">
                        <p className="text-base tracking-mega uppercase font-light text-white/60 mb-3">Who We Are</p>
                        <h2 className="font-serif text-4xl md:text-5xl font-light text-white tracking-wide">
                            What Makes <em className="text-amber not-italic">Annacollections</em>
                        </h2>
                    </div>
                </div>

                <div className="divide-y divide-white/10">
                    {VALUES.map((v, i) => (
                        <div key={v.num}
                            className={`group relative overflow-hidden transition-colors duration-500 hover:bg-[#2a1200] ${i % 2 === 0 ? '' : 'bg-[#160800]'}`}>
                            <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14 md:py-16">
                                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-center">
                                    {/* Number */}
                                    <div className="md:col-span-2 flex md:block items-center gap-4">
                                        <p className="font-serif text-6xl md:text-7xl font-light text-amber/20 group-hover:text-amber/40 transition-colors duration-500 leading-none">
                                            {v.num}
                                        </p>
                                        <div className="md:hidden w-8 h-0.5 bg-amber" />
                                    </div>

                                    {/* Title */}
                                    <div className="md:col-span-4">
                                        <div className="hidden md:block w-8 h-0.5 bg-amber mb-5" />
                                        <h3 className="font-serif text-2xl md:text-3xl font-light text-white group-hover:text-amber transition-colors duration-500 tracking-wide">
                                            {v.title}
                                        </h3>
                                    </div>

                                    {/* Description */}
                                    <div className="md:col-span-5">
                                        <p className="text-base font-light text-white/75 leading-relaxed group-hover:text-white transition-colors duration-500">
                                            {v.desc}
                                        </p>
                                    </div>

                                    {/* Arrow */}
                                    <div className="md:col-span-1 hidden md:flex justify-end">
                                        <div className="w-8 h-8 border border-white/20 group-hover:border-amber/60 flex items-center justify-center transition-colors duration-500">
                                            <span className="text-white/50 group-hover:text-amber transition-colors duration-500">→</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* ═══ BOOK APPOINTMENT CTA ══════════════════════════════════ */}
            <section className="relative py-28 overflow-hidden" style={{ background: 'linear-gradient(135deg, #FFE007 0%, #CCB400 50%, #1C0A00 100%)' }}>
                <div className="absolute inset-0 pointer-events-none"
                    style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.05) 0%, transparent 50%)' }} />
                <div className="absolute top-8 left-8 w-16 h-16 border-l-2 border-t-2 border-white/15" />
                <div className="absolute bottom-8 right-8 w-16 h-16 border-r-2 border-b-2 border-white/15" />

                <div className="relative max-w-3xl mx-auto px-6 text-center">
                    <p className="text-base tracking-mega uppercase font-light text-white/80 mb-5">Begin Your Journey</p>
                    <h2 className="font-serif text-4xl md:text-6xl font-light text-white tracking-wide mb-5">
                        Your Dream Design Awaits
                    </h2>
                    <p className="text-base font-light text-white/85 mb-12 max-w-lg mx-auto leading-relaxed">
                        Book a private consultation with Anna and begin the journey to your perfect gown.
                        Every Annacollections piece is crafted exclusively for you.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-5 justify-center">
                        <Link href="/book-appointment" className="btn-amber text-sm px-10 py-4">
                            Book Appointment
                        </Link>
                        <a href="https://www.instagram.com/anna____collections/" target="_blank" rel="noreferrer"
                            className="btn-outline-light text-sm px-10 py-4 opacity-80 hover:opacity-100">
                            Follow on Instagram ↗
                        </a>
                    </div>
                    <p className="text-[15px] tracking-mega uppercase font-light text-white/70 mt-14">
                        VAA · PENDEZA · FURAHI
                    </p>
                </div>
            </section>
        </StoreLayout>
    );
}

function ProductCard({ product }: { product: Product }) {
    const { addItem, openCart } = useCart();
    const img = product.primary_image;

    const handleAdd = (e: React.MouseEvent) => {
        e.preventDefault();
        addItem({
            id: product.id, name: product.name, price: product.price,
            image: img?.url, category: product.category?.name, slug: product.slug,
        });
    };

    return (
        <Link href={`/products/${product.slug}`} className="group product-card block">
            <div className="relative overflow-hidden bg-stone-100 mb-4" style={{ aspectRatio: '3/4' }}>
                {img ? (
                    <img src={img.url} alt={product.name} className="w-full h-full object-cover" />
                ) : (
                    <div className="w-full h-full bg-gradient-to-br from-amber/10 to-amber/25 flex items-center justify-center">
                        <span className="font-script text-4xl text-amber/30">AC</span>
                    </div>
                )}
                {/* Quick-add overlay */}
                <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <button onClick={handleAdd}
                        className="w-full bg-amber text-brand-dark text-[10px] tracking-ultra uppercase py-3 font-light hover:bg-amber-dark transition-colors">
                        Add to Bag
                    </button>
                </div>
                {product.is_featured && (
                    <span className="absolute top-3 left-3 text-[8px] tracking-ultra uppercase font-light bg-amber text-brand-dark px-2 py-0.5">
                        Featured
                    </span>
                )}
            </div>
            <div className="text-center">
                {product.category && (
                    <p className="text-[10px] tracking-ultra uppercase font-light text-[#1C0A00] mb-1">{product.category.name}</p>
                )}
                <h3 className="font-serif text-base font-light text-brand-dark tracking-wide mb-1">{product.name}</h3>
                <p className="text-sm font-light text-muted">TZS {Number(product.price).toLocaleString()}</p>
            </div>
        </Link>
    );
}
