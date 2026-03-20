import { useState, FormEvent } from 'react';
import { Link, useForm } from '@inertiajs/react';
import Seo from '@/Components/Seo';
import StoreLayout from '@/Layouts/StoreLayout';
import Breadcrumb from '@/Components/Breadcrumb';
import { Product as ProductType } from '@/types/models';
import { useCart } from '@/contexts/CartContext';

interface Props {
    product: ProductType;
    related: ProductType[];
}

export default function ProductDetail({ product, related }: Props) {
    const [active, setActive] = useState(0);
    const [added, setAdded] = useState(false);
    const [expanded, setExpanded] = useState(false);
    const [showEnquiry, setShowEnquiry] = useState(false);
    const [enquirySent, setEnquirySent] = useState(false);

    const { data: eq, setData: setEq, post: postEq, processing: eqProcessing, errors: eqErrors, reset: eqReset } = useForm({
        name: '',
        email: '',
        phone: '',
        product_name: product.name,
        product_slug: product.slug,
        message: `I am interested in the ${product.name} and would like to know more about sizing, availability, and pricing. Please get in touch with me.`,
    });

    function submitEnquiry(e: FormEvent) {
        e.preventDefault();
        postEq('/enquiry', {
            onSuccess: () => {
                setEnquirySent(true);
                eqReset();
            },
        });
    }

    const WORD_LIMIT = 150;
    const words = product.description?.split(/\s+/) ?? [];
    const isLong = words.length > WORD_LIMIT;
    const visibleText = isLong && !expanded
        ? words.slice(0, WORD_LIMIT).join(' ') + '…'
        : product.description ?? '';
    const images = product.images ?? [];
    const currentImg = images[active];
    const { addItem } = useCart();

    function handleAddToCart() {
        addItem({
            id: product.id,
            name: product.name,
            price: String(product.price),
            image: product.primary_image?.url ?? images[0]?.url,
            category: product.category?.name,
            slug: product.slug,
        });
        setAdded(true);
        setTimeout(() => setAdded(false), 2000);
    }

    return (
        <StoreLayout>
            <Seo
                title={`${product.name} — Anna Collections`}
                description={product.description ? product.description.slice(0, 160) : `${product.name} — luxury fashion by Anna Collections, handcrafted in Dar es Salaam, Tanzania.`}
                image={product.primary_image?.url ?? images[0]?.url}
                type="product"
            />

            <Breadcrumb crumbs={[
                { label: 'Home', href: '/' },
                { label: 'Shop', href: '/shop' },
                ...(product.category ? [{ label: product.category.name, href: `/shop/${product.category.slug}` }] : []),
                { label: product.name },
            ]} />

            {/* Main product section */}
            <section className="max-w-7xl mx-auto px-6 lg:px-12 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">

                    {/* ── Images ── */}
                    <div>
                        {/* Main image */}
                        <div className="relative overflow-hidden bg-stone-100 mb-3" style={{ aspectRatio: '3/4' }}>
                            {currentImg ? (
                                <img src={currentImg.url} alt={product.name} className="w-full h-full object-cover" />
                            ) : (
                                <div className="w-full h-full bg-gradient-to-br from-stone-100 to-stone-300 flex items-center justify-center">
                                    <span className="font-serif text-5xl font-light text-stone-400 italic">AC</span>
                                </div>
                            )}
                        </div>

                        {/* Thumbnails */}
                        {images.length > 1 && (
                            <div className="grid grid-cols-5 gap-2">
                                {images.map((img, i) => (
                                    <button key={img.id} onClick={() => setActive(i)}
                                        className={`overflow-hidden border transition-all ${i === active ? 'border-charcoal' : 'border-transparent opacity-50 hover:opacity-100'}`}
                                        style={{ aspectRatio: '1/1' }}>
                                        <img src={img.url} alt="" className="w-full h-full object-cover" />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* ── Product info ── */}
                    <div className="flex flex-col justify-center py-4">
                        {product.category && (
                            <Link href={`/shop/${product.category.slug}`}
                                className="section-eyebrow text-muted hover:text-gold transition-colors mb-4 inline-block text-base">
                                {product.category.name}
                            </Link>
                        )}

                        <h1 className="font-serif text-4xl md:text-5xl font-light text-charcoal tracking-wide leading-tight mb-6">
                            {product.name}
                        </h1>

                        <div className="w-8 h-px bg-gold mb-6" />

                        <p className="font-serif text-2xl font-light text-charcoal mb-8">
                            TZS {Number(product.price).toLocaleString()}
                        </p>

                        {product.description && (
                            <div className="mb-10 max-w-md">
                                <p className="text-sm font-light text-muted leading-loose">
                                    {visibleText}
                                </p>
                                {isLong && (
                                    <button
                                        onClick={() => setExpanded(v => !v)}
                                        className="mt-2 text-[10px] tracking-widest uppercase font-light text-charcoal border-b border-charcoal/30 hover:border-amber hover:text-amber transition-colors"
                                    >
                                        {expanded ? 'Read less' : 'Read more'}
                                    </button>
                                )}
                            </div>
                        )}

                        <div className="flex flex-col gap-3 max-w-xs">
                            <button
                                onClick={handleAddToCart}
                                className="btn-amber py-3.5 text-[10px] tracking-ultra uppercase transition-all"
                            >
                                {added ? '✓ Added to Bag' : 'Add to Bag'}
                            </button>
                            <button
                                onClick={() => { setShowEnquiry(true); setEnquirySent(false); }}
                                className="btn-outline-amber py-3.5 text-[10px] tracking-ultra uppercase text-center">
                                Enquire to Order
                            </button>
                        </div>

                        <p className="text-[9px] tracking-wide uppercase font-light text-muted/50 mt-8 text-[12px]">
                            All pieces are made to order · Delivery 7–14 days
                        </p>
                    </div>
                </div>
            </section>

            {related.length > 0 && (
                <section className="bg-ivory py-20 px-6">
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center mb-12">
                            <p className="section-eyebrow text-muted mb-3">You may also like</p>
                            <h2 className="section-title">More from this Collection</h2>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-10">
                            {related.map(p => (
                                <Link key={p.id} href={`/products/${p.slug}`} className="group product-card block">
                                    <div className="overflow-hidden bg-stone-100 mb-3" style={{ aspectRatio: '3/4' }}>
                                        {p.primary_image ? (
                                            <img src={p.primary_image.url} alt={p.name} className="w-full h-full object-cover" />
                                        ) : (
                                            <div className="w-full h-full bg-gradient-to-br from-stone-100 to-stone-300 flex items-center justify-center">
                                                <span className="font-serif text-2xl font-light text-stone-400 italic">AC</span>
                                            </div>
                                        )}
                                    </div>
                                    <div className="text-center">
                                        <h3 className="font-serif text-base font-light text-charcoal tracking-wide mb-1">{p.name}</h3>
                                        <p className="text-xs font-light text-muted">TZS {Number(p.price).toLocaleString()}</p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}
            {/* ── Enquiry Modal ── */}
            {showEnquiry && (
                <div className="fixed inset-0 z-50 flex items-center justify-center px-4"
                    style={{ backgroundColor: 'rgba(28,10,0,0.55)' }}
                    onClick={e => { if (e.target === e.currentTarget) setShowEnquiry(false); }}>
                    <div className="bg-white w-full max-w-lg max-h-[90vh] overflow-y-auto">

                        {/* Modal header */}
                        <div className="flex items-center justify-between px-8 py-5 border-b border-stone-100" style={{ backgroundColor: '#1C0A00' }}>
                            <div>
                                <p className="text-[9px] tracking-widest uppercase font-light mb-0.5" style={{ color: '#FFE007' }}>Design Enquiry</p>
                                <h3 className="font-serif text-lg font-light text-white">{product.name}</h3>
                            </div>
                            <button onClick={() => setShowEnquiry(false)}
                                className="text-stone-400 hover:text-white transition-colors text-2xl leading-none font-light">
                                ×
                            </button>
                        </div>

                        {enquirySent ? (
                            <div className="px-8 py-12 text-center">
                                <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: '#f9f5f0' }}>
                                    <svg className="w-6 h-6" fill="none" stroke="#1C0A00" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <h4 className="font-serif text-xl font-light mb-2" style={{ color: '#1C0A00' }}>Enquiry Sent!</h4>
                                <p className="text-sm font-light text-stone-500 leading-relaxed mb-6">
                                    Thank you for reaching out. Anna will personally review your message and get back to you shortly.
                                </p>
                                <button onClick={() => setShowEnquiry(false)}
                                    className="text-[10px] tracking-widest uppercase font-light text-white px-8 py-3"
                                    style={{ backgroundColor: '#1C0A00' }}>
                                    Close
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={submitEnquiry} className="px-8 py-7 space-y-5">
                                <p className="text-xs font-light text-stone-500 leading-relaxed">
                                    Fill in your details below and Anna will personally respond to your enquiry about <span className="font-medium" style={{ color: '#1C0A00' }}>{product.name}</span>.
                                </p>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-[9px] tracking-widest uppercase font-light mb-1.5" style={{ color: '#1C0A00' }}>
                                            Full Name <span style={{ color: '#dc2626' }}>*</span>
                                        </label>
                                        <input type="text" required
                                            value={eq.name}
                                            onChange={e => setEq('name', e.target.value)}
                                            placeholder="Your full name"
                                            className="w-full border border-stone-200 px-4 py-2.5 text-sm font-light focus:outline-none focus:border-stone-400 text-stone-800 placeholder-stone-300" />
                                        {eqErrors.name && <p className="text-[10px] text-red-500 mt-1">{eqErrors.name}</p>}
                                    </div>
                                    <div>
                                        <label className="block text-[9px] tracking-widest uppercase font-light mb-1.5" style={{ color: '#1C0A00' }}>
                                            Email <span style={{ color: '#dc2626' }}>*</span>
                                        </label>
                                        <input type="email" required
                                            value={eq.email}
                                            onChange={e => setEq('email', e.target.value)}
                                            placeholder="your@email.com"
                                            className="w-full border border-stone-200 px-4 py-2.5 text-sm font-light focus:outline-none focus:border-stone-400 text-stone-800 placeholder-stone-300" />
                                        {eqErrors.email && <p className="text-[10px] text-red-500 mt-1">{eqErrors.email}</p>}
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-[9px] tracking-widest uppercase font-light mb-1.5" style={{ color: '#1C0A00' }}>
                                        Phone / WhatsApp
                                    </label>
                                    <input type="tel"
                                        value={eq.phone}
                                        onChange={e => setEq('phone', e.target.value)}
                                        placeholder="+255 7xx xxx xxx"
                                        className="w-full border border-stone-200 px-4 py-2.5 text-sm font-light focus:outline-none focus:border-stone-400 text-stone-800 placeholder-stone-300" />
                                </div>

                                <div>
                                    <label className="block text-[9px] tracking-widest uppercase font-light mb-1.5" style={{ color: '#1C0A00' }}>
                                        Your Message <span style={{ color: '#dc2626' }}>*</span>
                                    </label>
                                    <textarea required rows={5}
                                        value={eq.message}
                                        onChange={e => setEq('message', e.target.value)}
                                        className="w-full border border-stone-200 px-4 py-2.5 text-sm font-light focus:outline-none focus:border-stone-400 text-stone-800 placeholder-stone-300 resize-none leading-relaxed" />
                                    {eqErrors.message && <p className="text-[10px] text-red-500 mt-1">{eqErrors.message}</p>}
                                </div>

                                <div className="flex items-center justify-between pt-2">
                                    <button type="button" onClick={() => setShowEnquiry(false)}
                                        className="text-[10px] tracking-widest uppercase font-light text-stone-400 hover:text-stone-700 transition-colors">
                                        Cancel
                                    </button>
                                    <button type="submit" disabled={eqProcessing}
                                        className="text-[10px] tracking-widest uppercase font-light text-white px-8 py-3 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
                                        style={{ backgroundColor: '#1C0A00' }}>
                                        {eqProcessing ? 'Sending…' : 'Send Enquiry'}
                                    </button>
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            )}
        </StoreLayout>
    );
}
