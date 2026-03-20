import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Breadcrumb from '@/Components/Breadcrumb';
import { Head, Link, router } from '@inertiajs/react';
import { PageProps } from '@/types';
import { Category, Product } from '@/types/models';
import Swal from 'sweetalert2';

interface Props extends PageProps {
    category: Category & { products: Product[] };
}

const BRAND = '#1C0A00';

export default function CategoryShow({ auth, category }: Props) {
    const products = category.products ?? [];

    const destroy = () => {
        Swal.fire({
            title: `Delete "${category.name}"?`,
            text: 'All products in this collection will lose their category.',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#dc2626',
            cancelButtonColor: BRAND,
            confirmButtonText: 'Yes, delete it',
            cancelButtonText: 'Keep it',
            customClass: { popup: 'font-sans' },
        }).then(result => {
            if (result.isConfirmed) {
                router.delete(`/dashboard/categories/${category.slug}`);
            }
        });
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex items-start justify-between">
                    <div>
                        <Breadcrumb variant="admin" crumbs={[
                            { label: 'Dashboard', href: '/dashboard' },
                            { label: 'Collections', href: '/dashboard/categories' },
                            { label: category.name },
                        ]} />
                        <h2 className="font-serif text-2xl font-light" style={{ color: BRAND }}>{category.name}</h2>
                    </div>
                    <div className="flex items-center gap-3 mt-1">
                        <a href={`/shop/${category.slug}`} target="_blank"
                            className="text-[10px] tracking-widest uppercase font-light border px-5 py-2.5 transition-colors text-stone-500 border-stone-300 hover:border-stone-700 hover:text-stone-700">
                            View on Store ↗
                        </a>
                        <Link href={`/dashboard/categories/${category.slug}/edit`}
                            className="text-[10px] tracking-widest uppercase font-light px-5 py-2.5 text-white"
                            style={{ backgroundColor: BRAND }}>
                            Edit Collection
                        </Link>
                        <button onClick={destroy}
                            className="text-[10px] tracking-widest uppercase font-light border border-red-200 px-5 py-2.5 text-red-500 hover:bg-red-50 transition-colors">
                            Delete
                        </button>
                    </div>
                </div>
            }
        >
            <Head title={`${category.name} — Admin`} />

            <div className="py-10">
                <div className="max-w-6xl mx-auto px-6 lg:px-8 space-y-10">

                    {/* ── Collection info card ── */}
                    <div className="bg-white border border-stone-100 overflow-hidden">
                        <div className="grid grid-cols-1 md:grid-cols-3">
                            {/* Cover image */}
                            <div className="relative overflow-hidden bg-stone-100" style={{ aspectRatio: '3/4', maxHeight: '340px' }}>
                                {category.image_url ? (
                                    <img src={category.image_url} alt={category.name} className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-stone-50 to-stone-200">
                                        <svg className="w-12 h-12 text-stone-300 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
                                                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                        </svg>
                                        <p className="text-[10px] tracking-wide uppercase font-light text-stone-400">No cover image</p>
                                        <Link href={`/dashboard/categories/${category.slug}/edit`}
                                            className="mt-3 text-[10px] tracking-widest uppercase font-light underline" style={{ color: BRAND }}>
                                            Upload Image
                                        </Link>
                                    </div>
                                )}
                            </div>

                            {/* Details */}
                            <div className="md:col-span-2 p-8 flex flex-col justify-between">
                                <div className="space-y-5">
                                    <div>
                                        <p className="text-[9px] tracking-widest uppercase font-light text-stone-400 mb-1">Collection Name</p>
                                        <p className="font-serif text-2xl font-light" style={{ color: BRAND }}>{category.name}</p>
                                    </div>

                                    <div>
                                        <p className="text-[9px] tracking-widest uppercase font-light text-stone-400 mb-1">Slug / URL</p>
                                        <p className="text-sm font-light text-stone-500 font-mono">/shop/{category.slug}</p>
                                    </div>

                                    <div>
                                        <p className="text-[9px] tracking-widest uppercase font-light text-stone-400 mb-1">Status</p>
                                        <span className={`inline-block text-[10px] tracking-wide uppercase font-light px-3 py-1
                                            ${category.is_active ? 'bg-green-50 text-green-700' : 'bg-stone-100 text-stone-400'}`}>
                                            {category.is_active ? '● Active' : '○ Inactive'}
                                        </span>
                                    </div>

                                    <div>
                                        <p className="text-[9px] tracking-widest uppercase font-light text-stone-400 mb-1">Description</p>
                                        {category.description ? (
                                            <p className="text-sm font-light text-stone-600 leading-relaxed">{category.description}</p>
                                        ) : (
                                            <p className="text-sm font-light text-stone-300 italic">No description added yet.</p>
                                        )}
                                    </div>

                                    <div>
                                        <p className="text-[9px] tracking-widest uppercase font-light text-stone-400 mb-1">Total Designs</p>
                                        <p className="text-2xl font-serif font-light" style={{ color: BRAND }}>{products.length}</p>
                                    </div>
                                </div>

                                <div className="flex gap-3 mt-8">
                                    <Link href={`/dashboard/categories/${category.slug}/edit`}
                                        className="text-[10px] tracking-widest uppercase font-light px-6 py-2.5 text-white"
                                        style={{ backgroundColor: BRAND }}>
                                        Edit Collection
                                    </Link>
                                    <Link href="/dashboard/products/create"
                                        className="text-[10px] tracking-widest uppercase font-light px-6 py-2.5 border border-stone-300 text-stone-600 hover:border-stone-700 hover:text-stone-800 transition-colors">
                                        + Add Design
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* ── Designs in this collection ── */}
                    <div>
                        <div className="flex items-center justify-between mb-5">
                            <h3 className="font-serif text-lg font-light" style={{ color: BRAND }}>
                                Designs in this Collection ({products.length})
                            </h3>
                            <Link href="/dashboard/products/create"
                                className="text-[10px] tracking-widest uppercase font-light px-5 py-2 text-white"
                                style={{ backgroundColor: BRAND }}>
                                + New Design
                            </Link>
                        </div>

                        {products.length === 0 ? (
                            <div className="bg-white border border-stone-100 py-20 text-center">
                                <p className="font-serif text-xl font-light italic text-stone-300 mb-3">No designs yet</p>
                                <p className="text-sm font-light text-stone-400 mb-6">Add your first design to this collection.</p>
                                <Link href="/dashboard/products/create"
                                    className="inline-block text-[11px] tracking-widest uppercase px-8 py-3 font-light text-white"
                                    style={{ backgroundColor: BRAND }}>
                                    Upload First Design
                                </Link>
                            </div>
                        ) : (
                            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                                {products.map(p => (
                                    <Link key={p.id} href={`/dashboard/products/${p.slug}`}
                                        className="group bg-white border border-stone-100 overflow-hidden hover:border-stone-300 transition-colors block">
                                        <div className="relative overflow-hidden bg-stone-100" style={{ aspectRatio: '3/4' }}>
                                            {p.primary_image ? (
                                                <img src={p.primary_image.url} alt={p.name}
                                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center bg-stone-100">
                                                    <span className="font-serif text-2xl text-stone-200 italic">AC</span>
                                                </div>
                                            )}
                                            <div className="absolute top-2 right-2">
                                                <span className={`text-[8px] tracking-wide uppercase font-light px-2 py-0.5
                                                    ${p.is_available ? 'bg-green-600 text-white' : 'bg-stone-400 text-white'}`}>
                                                    {p.is_available ? 'Live' : 'Hidden'}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="p-3">
                                            <p className="font-serif text-sm font-light truncate mb-0.5" style={{ color: BRAND }}>{p.name}</p>
                                            <p className="text-xs font-light text-stone-400">
                                                TZS {Number(p.price).toLocaleString()}
                                            </p>
                                            {p.is_featured && (
                                                <p className="text-[9px] tracking-wide uppercase font-light text-amber-600 mt-1">Featured</p>
                                            )}
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
