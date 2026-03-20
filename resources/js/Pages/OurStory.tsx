import { Link } from '@inertiajs/react';
import Seo from '@/Components/Seo';
import StoreLayout from '@/Layouts/StoreLayout';
import Breadcrumb from '@/Components/Breadcrumb';

interface Props {
    founderPhoto: string | null;
}

const MILESTONES = [
    { year: '2015', title: 'The First Stitch', desc: 'Annacollections was born from a single passion — to create beauty through fabric and design. Anna began crafting gowns from her home studio in Dar es Salaam, each piece a labour of love.' },
    { year: '2017', title: 'Bridal Couture', desc: 'Word spread through Tanzania and beyond. Brides began seeking Anna for their most important day. Annacollections Bridal Couture was formally launched, offering fully custom wedding and event gowns.' },
    { year: '2019', title: 'Little Princess', desc: 'Anna believed that luxury should celebrate every generation. The Little Princess Collection was born — dressing Tanzania\'s youngest in handcrafted luxury for birthdays, communions and family milestones.' },
    { year: '2021', title: 'Award-Winning Brand', desc: 'Annacollections was recognised as one of Tanzania\'s premier luxury fashion brands. The award was a testament to years of dedication, countless late nights, and an uncompromising standard of craft.' },
    { year: '2023', title: 'The Atelier Today', desc: 'Today Annacollections stands as a complete luxury fashion house — Bridal Couture, Ready-to-Wear, and Little Princess — dressing women and children across Tanzania and the East African region.' },
];

const PILLARS = [
    { label: 'Craftsmanship', text: 'Every piece is built by hand, cut with precision, and finished with care. We use only the finest imported fabrics and trimmings.' },
    { label: 'Personhood',    text: 'We believe fashion is intimate. Every consultation begins with listening — understanding your story, your body, your dream.' },
    { label: 'Legacy',        text: 'A baby dressed in Annacollections grows into a bride dressed in Annacollections. Fashion as a thread across generations.' },
];

export default function OurStory({ founderPhoto }: Props) {
    return (
        <StoreLayout>
            <Seo
                title="Our Story — Anna Collections"
                description="The story behind Anna Collections — from a home studio in Dar es Salaam to Tanzania's award-winning luxury fashion house. Bridal couture, kids dresses and ready-to-wear."
            />
            <Breadcrumb crumbs={[{ label: 'Home', href: '/' }, { label: 'Our Story' }]} />

            {/* ── Hero ── */}
            <section className="relative bg-brand-dark overflow-hidden">
                {/* Background video */}
                <video
                    autoPlay muted loop playsInline
                    className="absolute inset-0 w-full h-full object-cover opacity-30"
                >
                    <source src="/Video/Our story.mp4" type="video/mp4" />
                </video>

                {/* Ambient pattern */}
                <div className="absolute inset-0 opacity-[0.04]"
                    style={{ backgroundImage: 'repeating-linear-gradient(45deg, #FFE007 0, #FFE007 1px, transparent 0, transparent 50%)', backgroundSize: '30px 30px' }} />

                <div className="relative max-w-7xl mx-auto px-6 lg:px-12 py-24 md:py-36">
                    <div className="max-w-2xl">
                        <p className="section-eyebrow text-amber mb-5">The Annacollections Story</p>
                        <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-light text-white tracking-wide leading-tight mb-8">
                            Elegance is not a<br />
                            <em className="text-amber not-italic">destination —</em><br />
                            it is a way of life.
                        </h1>
                        <div className="w-16 h-px bg-amber mb-8" />
                        <p className="text-base font-light text-white/80 leading-relaxed max-w-md">
                            From a small atelier in Dar es Salaam to an award-winning luxury fashion house —
                            this is the story of Anna Peter Lunguya and the brand she built with passion,
                            purpose and an unwavering belief in the power of beautiful clothes.
                        </p>
                    </div>
                </div>

                {/* Corner ornaments */}
                <div className="absolute top-8 right-8 w-16 h-16 border-r-2 border-t-2 border-amber/20" />
                <div className="absolute bottom-8 right-8 w-16 h-16 border-r-2 border-b-2 border-amber/20" />
            </section>

            {/* ── Founder Portrait + Introduction ── */}
            <section className="py-24 md:py-32 bg-brand-cream">
                <div className="max-w-7xl mx-auto px-6 lg:px-12">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

                        {/* Portrait */}
                        <div className="relative">
                            <div className="relative overflow-hidden" style={{ aspectRatio: '3/4' }}>
                                {founderPhoto ? (
                                    <img
                                        src={founderPhoto}
                                        alt="Anna Peter Lunguya — Founder of Annacollections"
                                        className="w-full h-full object-cover object-top"
                                    />
                                ) : (
                                    <div className="w-full h-full bg-gradient-to-br from-amber/10 via-amber/20 to-brand-dark/30 flex flex-col items-center justify-center">
                                        <svg className="w-16 h-16 text-amber/30 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
                                                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                        </svg>
                                        <p className="font-script text-2xl text-amber/80">Anna Peter Lunguya</p>
                                        <p className="text-[9px] tracking-mega uppercase font-light text-muted mt-2">Founder</p>
                                    </div>
                                )}
                            </div>

                            {/* Floating name plate */}
                            <div className="absolute -bottom-6 -right-6 bg-amber px-8 py-5 hidden md:block">
                                <p className="font-script text-2xl text-[#1C0A00] leading-none">Anna Peter Lunguya</p>
                                <p className="text-[9px] tracking-mega uppercase font-light text-[#1C0A00]/70 mt-1">Founder & Creative Director</p>
                            </div>

                            {/* Decorative border offset */}
                            <div className="absolute -top-4 -left-4 w-full h-full border border-amber/20 -z-10" />
                        </div>

                        {/* Story text */}
                        <div className="lg:pl-6">
                            <p className="section-eyebrow text-muted mb-4 text-base">The Founder</p>
                            <h2 className="font-serif text-4xl md:text-5xl font-light text-brand-dark tracking-wide mb-2">
                                Anna Peter Lunguya
                            </h2>
                            <p className="font-script text-2xl text-[#1C0A00] mb-8">Founder & Creative Director</p>

                            <div className="space-y-5 text-sm font-light text-charcoal leading-loose">
                                <p>
                                    Anna Peter Lunguya is the heart and hands behind Annacollections — Tanzania's
                                    award-winning luxury fashion brand. Born and raised in Dar es Salaam, Anna
                                    discovered her love for fashion and design at an early age, drawn to the way
                                    a beautifully crafted garment could transform how a person felt about themselves.
                                </p>
                                <p>
                                    Trained through the prestigious <strong className="font-normal text-brand-dark">AFA Tanzania</strong> fashion
                                    school, Anna honed her technical skills and developed a design philosophy rooted
                                    in three core beliefs: that fashion should be exquisitely made, deeply personal,
                                    and enduring across generations.
                                </p>
                                <p>
                                    What started as a small home studio quickly grew through word-of-mouth
                                    recommendation into a full luxury atelier serving brides, families, and
                                    fashion lovers across Tanzania and East Africa. Today, Annacollections is
                                    recognised as one of the region's most distinguished fashion houses.
                                </p>
                                <p>
                                    Anna leads every creative decision personally — from the first consultation
                                    sketch to the final fitting. To her, each garment carries a story, and
                                    her role is to tell it beautifully.
                                </p>
                            </div>

                            <div className="mt-10 pt-8 border-t border-border-soft">
                                <p className="font-serif text-xl italic text-brand-dark/80 leading-relaxed">
                                    "I want every woman who wears Annacollections to feel seen, celebrated,
                                    and truly extraordinary — from the first fitting to the final reveal."
                                </p>

                            </div>
                        </div>
                    </div>

                    {/* Mobile name plate */}
                    <div className="mt-10 md:hidden bg-amber inline-block px-8 py-4">
                        <p className="font-script text-xl text-[#1C0A00] leading-none">Anna Peter Lunguya</p>
                        <p className="text-[9px] tracking-mega uppercase font-light text-[#1C0A00]/70 mt-1">Founder & Creative Director</p>
                    </div>
                </div>
            </section>

            {/* ── Timeline ── */}
            <section className="py-24 md:py-32 bg-white">
                <div className="max-w-5xl mx-auto px-6 lg:px-12">
                    <div className="text-center mb-20">
                        <p className="section-eyebrow text-muted mb-3 text-xl">The Journey</p>
                        <h2 className="font-serif text-4xl md:text-5xl font-light text-brand-dark tracking-wide mb-5">
                            Milestones
                        </h2>
                        <div className="w-12 h-0.5 bg-amber mx-auto" />
                    </div>

                    <div className="relative">
                        {/* Vertical line */}
                        <div className="absolute left-[calc(50%-1px)] top-0 bottom-0 w-px bg-border-soft hidden md:block" />

                        <div className="space-y-0">
                            {MILESTONES.map((m, i) => (
                                <div key={m.year}
                                    className={`relative grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-16 pb-14 md:pb-20 ${i % 2 === 0 ? '' : 'md:[direction:rtl]'}`}>

                                    {/* Year bubble — desktop center */}
                                    <div className="absolute left-1/2 -translate-x-1/2 top-0 hidden md:flex flex-col items-center z-10">
                                        <div className="w-12 h-12 bg-amber flex items-center justify-center">
                                            <span className="text-[#1C0A00] text-[10px] tracking-wide font-light">{m.year}</span>
                                        </div>
                                    </div>

                                    {/* Content block */}
                                    <div className={`md:[direction:ltr] ${i % 2 === 0 ? 'md:text-right md:pr-12' : 'md:pl-12'}`}>
                                        {/* Mobile year */}
                                        <div className="flex items-center gap-3 mb-3 md:hidden">
                                            <div className="w-10 h-10 bg-amber flex items-center justify-center flex-shrink-0">
                                                <span className="text-[#1C0A00] text-[9px] tracking-wide font-light">{m.year}</span>
                                            </div>
                                            <div className="h-px flex-1 bg-border-soft" />
                                        </div>

                                        <p className="section-eyebrow text-[#1C0A00] mb-2 hidden md:block">{m.year}</p>
                                        <h3 className="font-serif text-2xl font-light text-brand-dark mb-3">{m.title}</h3>
                                        <p className="text-sm font-light text-muted leading-relaxed">{m.desc}</p>
                                    </div>

                                    {/* Empty column for alternating layout */}
                                    <div />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Three pillars ── */}
            <section className="py-24 bg-brand-dark">
                <div className="max-w-7xl mx-auto px-6 lg:px-12">
                    <div className="text-center mb-16">
                        <p className="text-[9px] tracking-mega uppercase font-light text-white/65 mb-3 text-base">Our Philosophy</p>
                        <h2 className="font-serif text-4xl md:text-5xl font-light text-white tracking-wide">
                            Built on Three <em className="text-amber not-italic">Pillars</em>
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/5">
                        {PILLARS.map((p, i) => (
                            <div key={p.label} className="bg-brand-dark p-12 group hover:bg-[#2a1200] transition-colors duration-500">
                                <p className="font-serif text-7xl font-light text-amber/15 group-hover:text-amber/25 transition-colors leading-none mb-6">
                                    0{i + 1}
                                </p>
                                <div className="w-8 h-px bg-amber mb-6" />
                                <h3 className="font-serif text-2xl font-light text-white group-hover:text-amber transition-colors mb-4">
                                    {p.label}
                                </h3>
                                <p className="text-sm font-light text-white/75 group-hover:text-white leading-relaxed transition-colors">
                                    {p.text}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Brand essence ── */}
            <section className="py-24 bg-brand-ivory">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <p className="section-eyebrow text-muted mb-5 text-base">Our Collections</p>
                    <h2 className="font-serif text-4xl md:text-5xl font-light text-brand-dark tracking-wide mb-6">
                        Crafted for Every Chapter
                    </h2>
                    <div className="w-12 h-0.5 bg-amber mx-auto mb-12" />

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-14 text-left">
                        {[
                            { title: 'Bridal Couture',      sub: 'For the Bride',         desc: 'Exclusively custom-made wedding gowns, pre-wedding looks, reception outfits, traditional bridal attire and luxury event gowns — crafted to your exact vision.' },
                            { title: 'Bridal Ready-to-Wear', sub: 'For the Modern Bride',  desc: 'Exquisite ready-to-wear bridal collections for boutiques, retail partners and brides who want luxury without the long lead time.' },
                            { title: 'Little Princess',      sub: 'For Every Celebration', desc: 'Birthday celebrations, holy communion, flower girl, baptism and every family milestone — dressed in the same luxury care as our brides.' },
                        ].map(col => (
                            <div key={col.title} className="border-t-2 border-amber pt-6">
                                <p className="text-[9px] tracking-mega uppercase font-light text-[#1C0A00] mb-2">{col.sub}</p>
                                <h3 className="font-serif text-xl font-light text-brand-dark mb-3">{col.title}</h3>
                                <p className="text-sm font-light text-muted leading-relaxed">{col.desc}</p>
                            </div>
                        ))}
                    </div>

                    <div className="flex items-center justify-center gap-5 mb-10">
                        <div className="h-px w-16 bg-amber/30" />
                        <p className="font-script text-3xl text-[#1C0A00]">Annacollections</p>
                        <div className="h-px w-16 bg-amber/30" />
                    </div>
                    <p className="text-[11px] tracking-mega uppercase font-light text-muted">
                        VAA · PENDEZA · FURAHI
                    </p>
                    <p className="text-xs font-light text-muted mt-2">
                        Wear · Look Beautiful · Be Happy
                    </p>
                </div>
            </section>

            {/* ── CTA ── */}
            <section className="relative py-24 overflow-hidden"
                style={{ background: 'linear-gradient(135deg, #FFE007 0%, #CCB400 50%, #1C0A00 100%)' }}>
                <div className="absolute top-8 left-8 w-14 h-14 border-l-2 border-t-2 border-white/15" />
                <div className="absolute bottom-8 right-8 w-14 h-14 border-r-2 border-b-2 border-white/15" />

                <div className="relative max-w-2xl mx-auto text-center px-6">
                    <p className="text-[9px] tracking-mega uppercase font-light text-white/80 mb-4 text-base">Begin Your Story</p>
                    <h2 className="font-serif text-4xl md:text-5xl font-light text-white tracking-wide mb-6">
                        Let's Create Something<br />Extraordinary Together
                    </h2>
                    <p className="text-sm font-light text-white/85 leading-relaxed mb-10 max-w-md mx-auto">
                        Every great piece starts with a conversation. Book a private consultation with Anna
                        and let your vision come to life.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/book-appointment"
                            className="inline-block border-2 border-white text-white text-[10px] tracking-ultra uppercase font-light px-10 py-4 hover:bg-white hover:text-brand-dark transition-all duration-300">
                            Book a Consultation
                        </Link>
                        <Link href="/shop"
                            className="inline-block border-2 border-white/60 text-white/90 text-[10px] tracking-ultra uppercase font-light px-10 py-4 hover:border-white hover:text-white transition-all duration-300">
                            Explore Collections
                        </Link>
                    </div>
                </div>
            </section>
        </StoreLayout>
    );
}
