import { FormEvent } from 'react';
import { useForm } from '@inertiajs/react';
import Seo from '@/Components/Seo';
import StoreLayout from '@/Layouts/StoreLayout';
import Breadcrumb from '@/Components/Breadcrumb';

const SERVICES = [
    'Bridal Couture — Custom Wedding Gown',
    'Bridal Couture — Event Gown',
    'Bridal Ready-to-Wear',
    'Little Princess Collection',
    'General Consultation',
];

export default function BookAppointment() {
    const { data, setData, post, processing, errors, wasSuccessful, reset } = useForm({
        name: '',
        email: '',
        phone: '',
        service: '',
        date: '',
        message: '',
    });

    function submit(e: FormEvent) {
        e.preventDefault();
        post('/book-appointment', { onSuccess: () => reset() });
    }

    return (
        <StoreLayout>
            <Seo
                title="Book Appointment — Anna Collections"
                description="Book a free consultation with Anna Collections in Dar es Salaam, Tanzania. Bridal couture, event gowns, ready-to-wear and kids dresses made to order."
            />
            <Breadcrumb crumbs={[{ label: 'Home', href: '/' }, { label: 'Book Appointment' }]} />

            {/* Hero banner */}
            <section className="relative py-24 bg-brand-dark overflow-hidden">
                <div className="absolute inset-0 opacity-10"
                    style={{ backgroundImage: 'repeating-linear-gradient(90deg, #FFE007 0, #FFE007 1px, transparent 0, transparent 50%)', backgroundSize: '80px 100%' }} />
                <div className="relative max-w-2xl mx-auto text-center px-6">
                    <p className="section-eyebrow text-amber mb-4 text-base">Private Atelier</p>
                    <h1 className="font-script text-5xl md:text-6xl text-white mb-4">Book an Appointment</h1>
                    <div className="w-12 h-px bg-amber mx-auto mb-6" />
                    <p className="text-base font-light text-white/85 leading-relaxed max-w-md mx-auto">
                        Every dream begins with a conversation. Tell us about your vision and
                        let Anna personally guide you through your bespoke journey.
                    </p>
                </div>
            </section>

            {/* Form section */}
            <section className="max-w-3xl mx-auto px-6 lg:px-8 py-20">

                {/* Success message */}
                {wasSuccessful && (
                    <div className="mb-10 border border-amber/40 bg-amber/5 px-8 py-6 text-center">
                        <p className="font-script text-3xl text-amber mb-2">Thank you!</p>
                        <p className="text-base font-light text-charcoal">
                            Your appointment request has been received. Anna will reach out to you personally within 24 hours.
                        </p>
                    </div>
                )}

                <form onSubmit={submit} className="space-y-8">

                    {/* Name + Email */}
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
                                Email Address <span className="text-amber">*</span>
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

                    {/* Phone + Service */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="form-label">Phone Number</label>
                            <input
                                type="tel"
                                value={data.phone}
                                onChange={e => setData('phone', e.target.value)}
                                placeholder="+255 7xx xxx xxx"
                                className="form-input"
                            />
                            {errors.phone && <p className="text-sm text-red-600 mt-1.5">{errors.phone}</p>}
                        </div>
                        <div>
                            <label className="form-label">
                                Service of Interest <span className="text-amber">*</span>
                            </label>
                            <select
                                value={data.service}
                                onChange={e => setData('service', e.target.value)}
                                className="form-select"
                                required
                            >
                                <option value="" disabled>Select a service…</option>
                                {SERVICES.map(s => (
                                    <option key={s} value={s}>{s}</option>
                                ))}
                            </select>
                            {errors.service && <p className="text-sm text-red-600 mt-1.5">{errors.service}</p>}
                        </div>
                    </div>

                    {/* Preferred date */}
                    <div>
                        <label className="form-label">Preferred Date / Timeframe</label>
                        <input
                            type="text"
                            value={data.date}
                            onChange={e => setData('date', e.target.value)}
                            placeholder="e.g. First week of May, or a specific date"
                            className="form-input"
                        />
                        {errors.date && <p className="text-sm text-red-600 mt-1.5">{errors.date}</p>}
                    </div>

                    {/* Message */}
                    <div>
                        <label className="form-label">Tell Us About Your Vision</label>
                        <textarea
                            value={data.message}
                            onChange={e => setData('message', e.target.value)}
                            rows={5}
                            placeholder="Describe your dream piece, occasion, style inspiration, or any details you'd like to share…"
                            className="form-textarea"
                        />
                        {errors.message && <p className="text-sm text-red-600 mt-1.5">{errors.message}</p>}
                    </div>

                    <div className="border-t border-charcoal/10" />

                    {/* Submit */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                        <p className="text-sm font-light text-muted leading-relaxed max-w-xs">
                            Your details are kept private and used solely to respond to your inquiry.
                        </p>
                        <button
                            type="submit"
                            disabled={processing}
                            className="btn-amber py-3.5 px-12 disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap"
                        >
                            {processing ? 'Sending…' : 'Request Appointment'}
                        </button>
                    </div>
                </form>

                {/* Brand note */}
                <div className="mt-20 pt-12 border-t border-border-soft text-center">
                    <p className="font-script text-2xl text-[#1C0A00] mb-2">Annacollections</p>
                    <p className="text-xs tracking-mega uppercase font-light text-muted">
                        VAA · PENDEZA · FURAHI
                    </p>
                    <p className="text-sm font-light text-muted mt-3">
                        Dar es Salaam, Tanzania &nbsp;·&nbsp; info@annacollections.co.tz
                    </p>
                </div>
            </section>
        </StoreLayout>
    );
}
