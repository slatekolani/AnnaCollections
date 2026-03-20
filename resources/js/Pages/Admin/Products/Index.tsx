import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Breadcrumb from '@/Components/Breadcrumb';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { PageProps } from '@/types';
import { Product, PaginatedData } from '@/types/models';
import Swal from 'sweetalert2';

interface Props extends PageProps {
    products: PaginatedData<Product>;
}

const BRAND = '#1C0A00';

export default function ProductsIndex({ auth, products }: Props) {
    const { props } = usePage<Props & { flash?: { success?: string } }>();

    const destroy = (slug: string, name: string) => {
        Swal.fire({
            title: `Remove "${name}"?`,
            text: 'This design will be permanently deleted.',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: BRAND,
            cancelButtonColor: '#9ca3af',
            confirmButtonText: 'Yes, remove it',
            cancelButtonText: 'Keep it',
            customClass: { popup: 'font-sans' },
        }).then(result => {
            if (result.isConfirmed) {
                router.delete(`/dashboard/products/${slug}`);
            }
        });
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex items-center justify-between">
                    <div>
                        <Breadcrumb variant="admin" crumbs={[
                            { label: 'Dashboard', href: '/dashboard' },
                            { label: 'Designs' },
                        ]} />
                        <h2 className="font-serif text-2xl font-light" style={{ color: BRAND }}>All Designs</h2>
                    </div>
                    <Link href="/dashboard/products/create"
                        className="inline-block text-[11px] tracking-widest uppercase px-6 py-2.5 font-light text-white transition-all duration-300"
                        style={{ backgroundColor: BRAND }}>
                        + New Design
                    </Link>
                </div>
            }
        >
            <Head title="Designs — Admin" />

            <div className="py-10">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">

                    {props.flash?.success && (
                        <div className="mb-6 border-l-4 text-sm font-light px-5 py-3"
                            style={{ borderColor: BRAND, backgroundColor: '#f9f5f0', color: BRAND }}>
                            {props.flash.success}
                        </div>
                    )}

                    {products.data.length === 0 ? (
                        <div className="bg-white border border-stone-100 py-24 text-center">
                            <p className="font-serif text-2xl font-light italic text-stone-300 mb-3">No designs yet</p>
                            <p className="text-sm font-light text-stone-400 mb-8">Upload your first design to get started.</p>
                            <Link href="/dashboard/products/create"
                                className="inline-block text-[11px] tracking-widest uppercase px-8 py-3 font-light text-white"
                                style={{ backgroundColor: BRAND }}>
                                Upload First Design
                            </Link>
                        </div>
                    ) : (
                        <div className="bg-white border border-stone-100 overflow-hidden">
                            {/* Table header */}
                            <div className="grid items-center px-6 py-3 border-b border-stone-100 bg-stone-50"
                                style={{ gridTemplateColumns: '64px 1fr 160px 140px 80px 160px' }}>
                                {['Image', 'Design', 'Category', 'Price', 'Status', 'Actions'].map(h => (
                                    <span key={h} className="text-[10px] tracking-widest uppercase font-medium" style={{ color: BRAND }}>
                                        {h}
                                    </span>
                                ))}
                            </div>

                            {/* Rows */}
                            <div className="divide-y divide-stone-50">
                                {products.data.map(p => (
                                    <div key={p.id}
                                        className="grid items-center px-6 py-4 hover:bg-stone-50 transition-colors"
                                        style={{ gridTemplateColumns: '64px 1fr 160px 140px 80px 160px' }}>

                                        {/* Image */}
                                        <div className="w-12 h-16 bg-stone-100 overflow-hidden flex-shrink-0">
                                            {p.primary_image ? (
                                                <img src={p.primary_image.url} alt={p.name} className="w-full h-full object-cover" />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center">
                                                    <span className="font-serif text-stone-300 text-xs italic">AC</span>
                                                </div>
                                            )}
                                        </div>

                                        {/* Name + featured badge */}
                                        <div className="min-w-0 pr-4">
                                            <p className="font-serif text-sm font-light mb-0.5 truncate" style={{ color: BRAND }}>{p.name}</p>
                                            {p.is_featured && (
                                                <span className="text-[9px] tracking-wide uppercase font-light text-amber-600">Featured</span>
                                            )}
                                        </div>

                                        {/* Category */}
                                        <p className="text-[11px] tracking-wide uppercase font-light text-stone-500 truncate">
                                            {p.category?.name ?? '—'}
                                        </p>

                                        {/* Price */}
                                        <p className="text-sm font-light" style={{ color: BRAND }}>
                                            TZS {Number(p.price).toLocaleString()}
                                        </p>

                                        {/* Status */}
                                        <span className={`text-[9px] tracking-wide uppercase font-light px-2 py-1 inline-block
                                            ${p.is_available ? 'bg-green-50 text-green-700' : 'bg-stone-100 text-stone-400'}`}>
                                            {p.is_available ? 'Live' : 'Hidden'}
                                        </span>

                                        {/* Actions */}
                                        <div className="flex items-center gap-4">
                                            <Link href={`/dashboard/products/${p.slug}`}
                                                className="text-[10px] tracking-widest uppercase font-light text-stone-400 hover:text-stone-700 transition-colors">
                                                View
                                            </Link>
                                            <Link href={`/dashboard/products/${p.slug}/edit`}
                                                className="text-[10px] tracking-widest uppercase font-light hover:underline transition-colors"
                                                style={{ color: BRAND }}>
                                                Edit
                                            </Link>
                                            <button onClick={() => destroy(p.slug, p.name)}
                                                className="text-[10px] tracking-widest uppercase font-light text-red-400 hover:text-red-600 transition-colors">
                                                Remove
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Pagination */}
                            {products.links.length > 3 && (
                                <div className="flex justify-center gap-2 px-6 py-5 border-t border-stone-100">
                                    {products.links.map((link, i) => (
                                        link.url ? (
                                            <Link key={i} href={link.url}
                                                className={`px-4 py-2 text-[10px] tracking-widest uppercase font-light border transition-colors
                                                    ${link.active ? 'text-white border-transparent' : 'border-stone-200 text-stone-400 hover:border-stone-800 hover:text-stone-800'}`}
                                                style={link.active ? { backgroundColor: BRAND, borderColor: BRAND } : {}}
                                                dangerouslySetInnerHTML={{ __html: link.label }} />
                                        ) : (
                                            <span key={i} className="px-4 py-2 text-[10px] tracking-widest uppercase font-light text-stone-200 border border-stone-100"
                                                dangerouslySetInnerHTML={{ __html: link.label }} />
                                        )
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
