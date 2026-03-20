import { FormEvent, useEffect } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import StoreLayout from '@/Layouts/StoreLayout';
import Breadcrumb from '@/Components/Breadcrumb';
import { useCart } from '@/contexts/CartContext';

export default function Checkout() {
    const { items, subtotal, clearCart, count } = useCart();

    const { data, setData, post, processing, errors, wasSuccessful, reset } = useForm<{
        name: string;
        email: string;
        phone: string;
        address: string;
        notes: string;
        items: typeof items;
        subtotal: string;
    }>({
        name: '',
        email: '',
        phone: '',
        address: '',
        notes: '',
        items: [],
        subtotal: '0',
    });

    // Sync cart items into form data
    useEffect(() => {
        setData(prev => ({
            ...prev,
            items,
            subtotal: subtotal.toFixed(2),
        }));
    }, [items, subtotal]);

    useEffect(() => {
        if (wasSuccessful) {
            clearCart();
            reset();
        }
    }, [wasSuccessful]);

    function submit(e: FormEvent) {
        e.preventDefault();
        post('/order');
    }

    if (wasSuccessful) {
        return (
            <StoreLayout>
                <Head title="Order Received — Anna Collections" />
                <div className="min-h-[70vh] flex items-center justify-center px-6">
                    <div className="max-w-lg text-center">
                        {/* Ornamental */}
                        <div className="w-16 h-px bg-amber mx-auto mb-8" />
                        <p className="font-script text-5xl text-amber mb-4">Thank You!</p>
                        <h2 className="font-serif text-2xl font-light text-charcoal mb-6">
                            Your Order Request Has Been Received
                        </h2>
                        <p className="text-sm font-light text-muted leading-relaxed mb-8 max-w-sm mx-auto">
                            Anna will personally review your selections and reach out within 24 hours
                            to confirm details and pricing. Every piece is made with love, just for you.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-3 justify-center">
                            <Link href="/" className="btn-amber py-3 px-10">Return Home</Link>
                            <Link href="/shop" className="btn-outline-amber py-3 px-10">Continue Shopping</Link>
                        </div>
                        <div className="w-16 h-px bg-amber mx-auto mt-8" />
                        <p className="text-[10px] tracking-mega uppercase font-light text-muted mt-4">
                            VAA · PENDEZA · FURAHI
                        </p>
                    </div>
                </div>
            </StoreLayout>
        );
    }

    if (count === 0) {
        return (
            <StoreLayout>
                <Head title="Checkout — Anna Collections" />
                <div className="min-h-[60vh] flex items-center justify-center px-6">
                    <div className="text-center">
                        <p className="font-serif text-2xl font-light italic text-muted mb-4">Your bag is empty</p>
                        <p className="text-xs font-light text-muted mb-8">Add some designs before checking out.</p>
                        <Link href="/shop" className="btn-amber py-3 px-10">Explore Collections</Link>
                    </div>
                </div>
            </StoreLayout>
        );
    }

    return (
        <StoreLayout>
            <Head title="Checkout — Anna Collections" />
            <Breadcrumb crumbs={[{ label: 'Home', href: '/' }, { label: 'Shop', href: '/shop' }, { label: 'Checkout' }]} />

            {/* Header */}
            <section className="py-16 bg-brand-ivory border-b border-border-soft text-center">
                <p className="section-eyebrow text-muted mb-3">The Atelier</p>
                <h1 className="font-serif text-4xl font-light text-charcoal tracking-wide">Order Request</h1>
            </section>

            <div className="max-w-6xl mx-auto px-6 lg:px-12 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">

                    {/* ── Left: Form ── */}
                    <form onSubmit={submit} className="lg:col-span-3 space-y-8">
                        <div>
                            <h2 className="font-serif text-xl font-light text-charcoal mb-6 pb-3 border-b border-border-soft">
                                Your Details
                            </h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="form-label">
                                        Full Name <span className="text-amber">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        value={data.name}
                                        onChange={e => setData('name', e.target.value)}
                                        placeholder="Your full name"
                                        className="form-input"
                                        required
                                    />
                                    {errors.name && <p className="text-sm text-red-600 mt-1.5">{errors.name}</p>}
                                </div>

                                <div>
                                    <label className="form-label">
                                        Email <span className="text-amber">*</span>
                                    </label>
                                    <input
                                        type="email"
                                        value={data.email}
                                        onChange={e => setData('email', e.target.value)}
                                        placeholder="your@email.com"
                                        className="form-input"
                                        required
                                    />
                                    {errors.email && <p className="text-sm text-red-600 mt-1.5">{errors.email}</p>}
                                </div>
                            </div>

                            <div className="mt-6">
                                <label className="form-label">
                                    Phone Number <span className="text-amber">*</span>
                                </label>
                                <input
                                    type="tel"
                                    value={data.phone}
                                    onChange={e => setData('phone', e.target.value)}
                                    placeholder="+255 7xx xxx xxx"
                                    className="form-input"
                                    required
                                />
                                {errors.phone && <p className="text-sm text-red-600 mt-1.5">{errors.phone}</p>}
                            </div>

                            <div className="mt-6">
                                <label className="form-label">Delivery Address</label>
                                <input
                                    type="text"
                                    value={data.address}
                                    onChange={e => setData('address', e.target.value)}
                                    placeholder="Your address in Dar es Salaam (or your city)"
                                    className="form-input"
                                />
                                {errors.address && <p className="text-sm text-red-600 mt-1.5">{errors.address}</p>}
                            </div>

                            <div className="mt-6">
                                <label className="form-label">Special Notes / Measurements</label>
                                <textarea
                                    value={data.notes}
                                    onChange={e => setData('notes', e.target.value)}
                                    rows={4}
                                    placeholder="Sizes, preferred colours, event date, customisation requests…"
                                    className="form-textarea"
                                />
                                {errors.notes && <p className="text-sm text-red-600 mt-1.5">{errors.notes}</p>}
                            </div>
                        </div>

                        <div className="border-t border-border-soft pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                            <p className="text-sm font-light text-muted leading-relaxed max-w-xs">
                                Pricing is confirmed after consultation. This submits a request — not a payment.
                            </p>
                            <button
                                type="submit"
                                disabled={processing}
                                className="btn-amber py-3.5 px-12 disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap"
                            >
                                {processing ? 'Sending…' : 'Send Order Request'}
                            </button>
                        </div>
                    </form>

                    {/* ── Right: Order summary ── */}
                    <div className="lg:col-span-2">
                        <h2 className="font-serif text-xl font-light text-charcoal mb-6 pb-3 border-b border-border-soft">
                            Your Bag ({count})
                        </h2>

                        <div className="space-y-5">
                            {items.map(item => (
                                <div key={item.id} className="flex gap-4 items-start">
                                    {/* Thumbnail */}
                                    <div className="w-16 h-20 flex-shrink-0 overflow-hidden bg-stone-100">
                                        {item.image ? (
                                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center">
                                                <span className="font-serif text-lg font-light text-stone-400 italic">AC</span>
                                            </div>
                                        )}
                                    </div>

                                    {/* Details */}
                                    <div className="flex-1 min-w-0">
                                        {item.category && (
                                            <p className="text-[9px] tracking-ultra uppercase font-light text-muted mb-0.5">{item.category}</p>
                                        )}
                                        <p className="text-sm font-light text-charcoal leading-snug">{item.name}</p>
                                        <p className="text-xs font-light text-muted mt-1">
                                            TZS {Number(item.price).toLocaleString()} × {item.quantity}
                                        </p>
                                    </div>

                                    {/* Line total */}
                                    <p className="text-sm font-light text-charcoal whitespace-nowrap">
                                        TZS {(Number(item.price) * item.quantity).toLocaleString()}
                                    </p>
                                </div>
                            ))}
                        </div>

                        {/* Subtotal */}
                        <div className="mt-8 pt-6 border-t border-border-soft">
                            <div className="flex justify-between items-center">
                                <p className="text-[9px] tracking-mega uppercase font-light text-muted">Subtotal</p>
                                <p className="font-serif text-xl font-light text-charcoal">
                                    TZS {subtotal.toLocaleString()}
                                </p>
                            </div>
                            <p className="text-[9px] font-light text-muted/60 mt-2">
                                Final price confirmed after consultation with Anna.
                            </p>
                        </div>

                        {/* Delivery note */}
                        <div className="mt-8 bg-brand-cream border border-border-soft px-5 py-5">
                            <p className="text-[9px] tracking-mega uppercase font-light text-muted mb-2">Made to Order</p>
                            <p className="text-xs font-light text-muted leading-relaxed">
                                Every Annacollections piece is handcrafted. Delivery typically takes 7–14 days
                                after final measurements and confirmation.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </StoreLayout>
    );
}
