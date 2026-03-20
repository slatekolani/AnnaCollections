import { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Breadcrumb from '@/Components/Breadcrumb';
import { Head, Link, router } from '@inertiajs/react';
import { PageProps } from '@/types';
import { Product } from '@/types/models';
import Swal from 'sweetalert2';

interface Props extends PageProps {
    product: Product;
}

const BRAND = '#1C0A00';

export default function ProductShow({ auth, product }: Props) {
    const [activeImg, setActiveImg] = useState(0);
    const images = product.images ?? [];

    const destroy = () => {
        Swal.fire({
            title: `Remove "${product.name}"?`,
            text: 'This design will be permanently deleted.',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#dc2626',
            cancelButtonColor: BRAND,
            confirmButtonText: 'Yes, remove it',
            cancelButtonText: 'Keep it',
            customClass: { popup: 'font-sans' },
        }).then(result => {
            if (result.isConfirmed) {
                router.delete(`/dashboard/products/${product.slug}`);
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
                            { label: 'Designs', href: '/dashboard/products' },
                            { label: product.name },
                        ]} />
                        <h2 className="font-serif text-2xl font-light" style={{ color: BRAND }}>{product.name}</h2>
                    </div>
                    {/* Action bar */}
                    <div className="flex items-center gap-3 mt-1">
                        <a href={`/products/${product.slug}`} target="_blank"
                            className="text-[10px] tracking-widest uppercase font-light border px-5 py-2.5 transition-colors text-stone-500 border-stone-300 hover:border-stone-700 hover:text-stone-700">
                            View Live ↗
                        </a>
                        <Link href={`/dashboard/products/${product.slug}/edit`}
                            className="text-[10px] tracking-widest uppercase font-light px-5 py-2.5 text-white transition-colors"
                            style={{ backgroundColor: BRAND }}>
                            Edit Design
                        </Link>
                        <button onClick={destroy}
                            className="text-[10px] tracking-widest uppercase font-light border border-red-200 px-5 py-2.5 text-red-500 hover:bg-red-50 transition-colors">
                            Remove
                        </button>
                    </div>
                </div>
            }
        >
            <Head title={`${product.name} — Admin`} />

            <div className="py-10">
                <div className="max-w-6xl mx-auto px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

                        {/* ── Left: Images ── */}
                        <div>
                            {/* Main image */}
                            <div className="relative overflow-hidden bg-stone-100 mb-3" style={{ aspectRatio: '3/4' }}>
                                {images.length > 0 ? (
                                    <img
                                        src={images[activeImg]?.url}
                                        alt={product.name}
                                        className="w-full h-full object-cover transition-opacity duration-300"
                                    />
                                ) : (
                                    <div className="w-full h-full flex flex-col items-center justify-center">
                                        <svg className="w-16 h-16 text-stone-200 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
                                                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                        </svg>
                                        <p className="text-sm font-light text-stone-300">No images uploaded</p>
                                        <Link href={`/dashboard/products/${product.slug}/edit`}
                                            className="mt-4 text-[10px] tracking-widest uppercase font-light underline"
                                            style={{ color: BRAND }}>
                                            Upload Images
                                        </Link>
                                    </div>
                                )}

                                {/* Status badge */}
                                <div className="absolute top-3 right-3 flex flex-col gap-1.5">
                                    <span className={`text-[9px] tracking-wide uppercase font-light px-2.5 py-1
                                        ${product.is_available ? 'bg-green-600 text-white' : 'bg-stone-400 text-white'}`}>
                                        {product.is_available ? 'Live' : 'Hidden'}
                                    </span>
                                    {product.is_featured && (
                                        <span className="text-[9px] tracking-wide uppercase font-light px-2.5 py-1 text-white"
                                            style={{ backgroundColor: BRAND }}>
                                            Featured
                                        </span>
                                    )}
                                </div>
                            </div>

                            {/* Thumbnails */}
                            {images.length > 1 && (
                                <div className="grid grid-cols-5 gap-2">
                                    {images.map((img, i) => (
                                        <button key={img.id} onClick={() => setActiveImg(i)}
                                            className="overflow-hidden bg-stone-100 transition-all"
                                            style={{
                                                aspectRatio: '3/4',
                                                outline: i === activeImg ? `2px solid ${BRAND}` : '2px solid transparent',
                                                outlineOffset: '1px',
                                            }}>
                                            <img src={img.url} alt="" className="w-full h-full object-cover" />
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* ── Right: Details ── */}
                        <div className="space-y-0">

                            {/* Category */}
                            {product.category && (
                                <div className="pb-5 border-b border-stone-100">
                                    <p className="text-[9px] tracking-widest uppercase font-light text-stone-400 mb-1">Collection</p>
                                    <Link href={`/dashboard/categories/${product.category.id}`}
                                        className="text-sm font-light hover:underline" style={{ color: BRAND }}>
                                        {product.category.name}
                                    </Link>
                                </div>
                            )}

                            {/* Name + price */}
                            <div className="py-5 border-b border-stone-100">
                                <p className="text-[9px] tracking-widest uppercase font-light text-stone-400 mb-1">Design Name</p>
                                <p className="font-serif text-2xl font-light" style={{ color: BRAND }}>{product.name}</p>
                            </div>

                            <div className="py-5 border-b border-stone-100">
                                <p className="text-[9px] tracking-widest uppercase font-light text-stone-400 mb-1">Price</p>
                                <p className="font-serif text-xl font-light" style={{ color: BRAND }}>
                                    TZS {Number(product.price).toLocaleString()}
                                </p>
                            </div>

                            {/* Description */}
                            {product.description && (
                                <div className="py-5 border-b border-stone-100">
                                    <p className="text-[9px] tracking-widest uppercase font-light text-stone-400 mb-2">Description</p>
                                    <p className="text-sm font-light leading-relaxed text-stone-600">{product.description}</p>
                                </div>
                            )}

                            {/* Status toggles */}
                            <div className="py-5 border-b border-stone-100 grid grid-cols-2 gap-6">
                                <div>
                                    <p className="text-[9px] tracking-widest uppercase font-light text-stone-400 mb-2">Visibility</p>
                                    <span className={`inline-block text-[10px] tracking-wide uppercase font-light px-3 py-1
                                        ${product.is_available ? 'bg-green-50 text-green-700' : 'bg-stone-100 text-stone-400'}`}>
                                        {product.is_available ? '● Live' : '○ Hidden'}
                                    </span>
                                </div>
                                <div>
                                    <p className="text-[9px] tracking-widest uppercase font-light text-stone-400 mb-2">Homepage</p>
                                    <span className={`inline-block text-[10px] tracking-wide uppercase font-light px-3 py-1
                                        ${product.is_featured ? 'text-white' : 'bg-stone-100 text-stone-400'}`}
                                        style={product.is_featured ? { backgroundColor: BRAND } : {}}>
                                        {product.is_featured ? '★ Featured' : '☆ Not Featured'}
                                    </span>
                                </div>
                            </div>

                            {/* Slug */}
                            <div className="py-5 border-b border-stone-100">
                                <p className="text-[9px] tracking-widest uppercase font-light text-stone-400 mb-1">Slug / URL</p>
                                <p className="text-sm font-light text-stone-500 font-mono break-all">/products/{product.slug}</p>
                            </div>

                            {/* Image count */}
                            <div className="py-5">
                                <p className="text-[9px] tracking-widest uppercase font-light text-stone-400 mb-1">Images</p>
                                <p className="text-sm font-light text-stone-600">
                                    {images.length} {images.length === 1 ? 'photo' : 'photos'} uploaded
                                </p>
                            </div>

                            {/* Quick actions */}
                            <div className="pt-4 flex flex-col gap-3">
                                <Link href={`/dashboard/products/${product.slug}/edit`}
                                    className="w-full text-center text-[11px] tracking-widest uppercase font-light py-3.5 text-white transition-colors"
                                    style={{ backgroundColor: BRAND }}>
                                    Edit This Design
                                </Link>
                                <Link href="/dashboard/products"
                                    className="w-full text-center text-[11px] tracking-widest uppercase font-light py-3.5 border border-stone-200 text-stone-500 hover:border-stone-700 hover:text-stone-700 transition-colors">
                                    ← Back to All Designs
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
