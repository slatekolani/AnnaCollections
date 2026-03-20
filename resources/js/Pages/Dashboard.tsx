import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Breadcrumb from '@/Components/Breadcrumb';
import { Head, Link } from '@inertiajs/react';
import { PageProps } from '@/types';
import { Product } from '@/types/models';

interface Stats {
    total_products: number;
    available: number;
    featured: number;
    categories: number;
}

interface Props extends PageProps {
    stats: Stats;
    recent: Product[];
}

const BRAND = '#1C0A00';

export default function Dashboard({ auth, stats, recent }: Props) {
    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex items-center justify-between">
                    <div>
                        <Breadcrumb variant="admin" crumbs={[{ label: 'Dashboard' }]} />
                        <h2 className="font-serif text-2xl font-light" style={{ color: BRAND }}>Dashboard</h2>
                    </div>
                    <Link href="/dashboard/products/create"
                        className="inline-block text-[11px] tracking-widest uppercase px-6 py-2.5 font-light text-white transition-all duration-300"
                        style={{ backgroundColor: BRAND }}>
                        + New Design
                    </Link>
                </div>
            }
        >
            <Head title="Dashboard — Anna Collections" />

            <div className="py-10">
                <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-8">

                    {/* ── Stats ── */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {[
                            { label: 'Total Designs', value: stats.total_products },
                            { label: 'Available',     value: stats.available      },
                            { label: 'Featured',      value: stats.featured       },
                            { label: 'Collections',   value: stats.categories     },
                        ].map(s => (
                            <div key={s.label} className="bg-white border border-stone-100 p-6 text-center">
                                <p className="font-serif text-4xl font-light mb-1" style={{ color: BRAND }}>{s.value}</p>
                                <p className="text-[10px] tracking-widest uppercase font-light text-stone-400">{s.label}</p>
                            </div>
                        ))}
                    </div>

                    {/* ── Quick links ── */}
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-4">

                        {/* All Designs — dark filled */}
                        <Link href="/dashboard/products"
                            className="p-8 text-white transition-colors group"
                            style={{ backgroundColor: BRAND }}
                            onMouseEnter={e => (e.currentTarget as HTMLElement).style.backgroundColor = '#2e1200'}
                            onMouseLeave={e => (e.currentTarget as HTMLElement).style.backgroundColor = BRAND}>
                            <p className="text-[9px] tracking-widest uppercase font-light text-white/50 mb-3">Manage</p>
                            <p className="font-serif text-2xl font-light">All Designs</p>
                            <p className="text-[9px] tracking-widest uppercase font-light text-white/40 mt-4 group-hover:text-white/70 transition-colors">
                                View & Edit →
                            </p>
                        </Link>

                        {/* New Design */}
                        <Link href="/dashboard/products/create"
                            className="bg-stone-700 text-white p-8 hover:bg-stone-800 transition-colors group">
                            <p className="text-[9px] tracking-widest uppercase font-light text-white/60 mb-3">Upload</p>
                            <p className="font-serif text-2xl font-light">New Design</p>
                            <p className="text-[9px] tracking-widest uppercase font-light text-white/40 mt-4 group-hover:text-white/60 transition-colors">
                                Add to Collection →
                            </p>
                        </Link>

                        {/* Manage Collections */}
                        <Link href="/dashboard/categories"
                            className="bg-white border border-stone-100 p-8 transition-colors group"
                            style={{ borderColor: '#e7e2dc' }}
                            onMouseEnter={e => {
                                (e.currentTarget as HTMLElement).style.borderColor = BRAND;
                                const arrow = e.currentTarget.querySelector('.card-arrow') as HTMLElement;
                                if (arrow) arrow.style.color = BRAND;
                            }}
                            onMouseLeave={e => {
                                (e.currentTarget as HTMLElement).style.borderColor = '#e7e2dc';
                                const arrow = e.currentTarget.querySelector('.card-arrow') as HTMLElement;
                                if (arrow) arrow.style.color = '#d6d3d1';
                            }}>
                            <p className="text-[9px] tracking-widest uppercase font-light text-stone-400 mb-3">Collections</p>
                            <p className="font-serif text-2xl font-light" style={{ color: BRAND }}>Manage Collections</p>
                            <p className="card-arrow text-[9px] tracking-widest uppercase font-light mt-4 transition-colors" style={{ color: '#d6d3d1' }}>
                                Upload Covers →
                            </p>
                        </Link>

                        {/* Our Story */}
                        <Link href="/dashboard/about"
                            className="bg-white border border-stone-100 p-8 transition-colors group"
                            style={{ borderColor: '#e7e2dc' }}
                            onMouseEnter={e => {
                                (e.currentTarget as HTMLElement).style.borderColor = BRAND;
                                const arrow = e.currentTarget.querySelector('.card-arrow') as HTMLElement;
                                if (arrow) arrow.style.color = BRAND;
                            }}
                            onMouseLeave={e => {
                                (e.currentTarget as HTMLElement).style.borderColor = '#e7e2dc';
                                const arrow = e.currentTarget.querySelector('.card-arrow') as HTMLElement;
                                if (arrow) arrow.style.color = '#d6d3d1';
                            }}>
                            <p className="text-[9px] tracking-widest uppercase font-light text-stone-400 mb-3">About</p>
                            <p className="font-serif text-2xl font-light" style={{ color: BRAND }}>Our Story</p>
                            <p className="card-arrow text-[9px] tracking-widest uppercase font-light mt-4 transition-colors" style={{ color: '#d6d3d1' }}>
                                Edit Photo →
                            </p>
                        </Link>

                        {/* View Store */}
                        <a href="/" target="_blank"
                            className="bg-white border border-stone-100 p-8 hover:border-stone-300 transition-colors group"
                            style={{ borderColor: '#e7e2dc' }}>
                            <p className="text-[9px] tracking-widest uppercase font-light text-stone-400 mb-3">Preview</p>
                            <p className="font-serif text-2xl font-light" style={{ color: BRAND }}>View Store</p>
                            <p className="text-[9px] tracking-widest uppercase font-light text-stone-300 mt-4 group-hover:text-stone-500 transition-colors">
                                Open Website →
                            </p>
                        </a>
                    </div>

                    {/* ── Recent designs ── */}
                    {recent.length > 0 && (
                        <div className="bg-white border border-stone-100">
                            <div className="px-6 py-4 border-b border-stone-100 flex items-center justify-between">
                                <p className="text-[10px] tracking-widest uppercase font-medium" style={{ color: BRAND }}>Recent Designs</p>
                                <Link href="/dashboard/products"
                                    className="text-[10px] tracking-widest uppercase font-light text-stone-400 hover:text-brand-dark transition-colors">
                                    View All →
                                </Link>
                            </div>
                            <div className="divide-y divide-stone-50">
                                {recent.map(p => (
                                    <div key={p.id} className="flex items-center gap-4 px-6 py-4 hover:bg-stone-50 transition-colors">
                                        <div className="w-10 h-14 bg-stone-100 flex-shrink-0 overflow-hidden">
                                            {p.primary_image ? (
                                                <img src={p.primary_image.url} alt={p.name} className="w-full h-full object-cover" />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center">
                                                    <span className="font-serif text-stone-300 text-xs italic">AC</span>
                                                </div>
                                            )}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="font-serif text-sm font-light truncate" style={{ color: BRAND }}>{p.name}</p>
                                            <p className="text-[10px] tracking-wide uppercase font-light text-stone-400 mt-0.5">{p.category?.name}</p>
                                        </div>
                                        <div className="text-right hidden sm:block">
                                            <p className="text-sm font-light" style={{ color: BRAND }}>TZS {Number(p.price).toLocaleString()}</p>
                                            <span className={`text-[9px] tracking-wide uppercase font-light px-2 py-0.5 ${p.is_available ? 'bg-green-50 text-green-700' : 'bg-stone-100 text-stone-400'}`}>
                                                {p.is_available ? 'Live' : 'Hidden'}
                                            </span>
                                        </div>
                                        <Link href={`/dashboard/products/${p.slug}`}
                                            className="text-[10px] tracking-widest uppercase font-light ml-2 hover:underline"
                                            style={{ color: BRAND }}>
                                            View
                                        </Link>
                                        <Link href={`/dashboard/products/${p.slug}/edit`}
                                            className="text-[10px] tracking-widest uppercase font-light text-stone-400 hover:text-stone-700 transition-colors ml-2">
                                            Edit
                                        </Link>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
