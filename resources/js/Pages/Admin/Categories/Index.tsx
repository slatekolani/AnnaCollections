import { Head, Link, usePage, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Breadcrumb from '@/Components/Breadcrumb';
import { PageProps } from '@/types';
import { Category } from '@/types/models';
import Swal from 'sweetalert2';

interface Props extends PageProps {
    categories: Category[];
}

const BRAND = '#1C0A00';

export default function CategoriesIndex({ auth, categories }: Props) {
    const { props } = usePage<Props & { flash?: { success?: string } }>();

    const destroy = (cat: Category) => {
        Swal.fire({
            title: `Delete "${cat.name}"?`,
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
                router.delete(`/dashboard/categories/${cat.slug}`);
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
                            { label: 'Collections' },
                        ]} />
                        <h2 className="font-serif text-2xl font-light" style={{ color: BRAND }}>Manage Collections</h2>
                    </div>
                    <Link href="/dashboard/categories/create"
                        className="inline-block text-[11px] tracking-widest uppercase px-6 py-2.5 font-light text-white transition-all duration-300"
                        style={{ backgroundColor: BRAND }}>
                        + New Collection
                    </Link>
                </div>
            }
        >
            <Head title="Collections — Admin" />

            <div className="py-10">
                <div className="max-w-5xl mx-auto px-6 lg:px-8">

                    {props.flash?.success && (
                        <div className="mb-6 border-l-4 text-sm font-light px-5 py-3"
                            style={{ borderColor: BRAND, backgroundColor: '#f9f5f0', color: BRAND }}>
                            {props.flash.success}
                        </div>
                    )}

                    <p className="text-sm font-light text-stone-500 mb-8">
                        Upload a cover photo for each collection. These images appear on the homepage and category pages.
                    </p>

                    {categories.length === 0 ? (
                        <div className="bg-white border border-stone-100 py-24 text-center">
                            <p className="font-serif text-2xl font-light italic text-stone-300 mb-3">No collections yet</p>
                            <Link href="/dashboard/categories/create"
                                className="inline-block text-[11px] tracking-widest uppercase px-8 py-3 font-light text-white"
                                style={{ backgroundColor: BRAND }}>
                                Create First Collection
                            </Link>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {categories.map(cat => (
                                <div key={cat.id} className="bg-white border border-stone-100 overflow-hidden group">
                                    {/* Image */}
                                    <div className="relative overflow-hidden bg-stone-100" style={{ aspectRatio: '3/4' }}>
                                        {cat.image_url ? (
                                            <img src={cat.image_url} alt={cat.name}
                                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                                        ) : (
                                            <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-stone-50 to-stone-200">
                                                <svg className="w-10 h-10 text-stone-300 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
                                                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                </svg>
                                                <p className="text-[10px] tracking-wide uppercase font-light text-stone-400">No image yet</p>
                                            </div>
                                        )}
                                        {/* Hover overlay */}
                                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
                                            <Link href={`/dashboard/categories/${cat.slug}/edit`}
                                                className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-[10px] tracking-widest uppercase font-light px-6 py-3 text-white"
                                                style={{ backgroundColor: BRAND }}>
                                                Edit Collection
                                            </Link>
                                        </div>
                                    </div>

                                    <div className="p-5">
                                        <h3 className="font-serif text-lg font-light mb-1" style={{ color: BRAND }}>{cat.name}</h3>
                                        {cat.description ? (
                                            <p className="text-xs font-light text-stone-500 leading-relaxed mb-4">{cat.description}</p>
                                        ) : (
                                            <p className="text-xs font-light text-stone-300 italic mb-4">No description yet</p>
                                        )}
                                        <div className="flex items-center justify-between">
                                            <Link href={`/dashboard/categories/${cat.slug}/edit`}
                                                className="text-[10px] tracking-widest uppercase font-light border-b border-transparent hover:border-current transition-all"
                                                style={{ color: BRAND }}>
                                                Edit →
                                            </Link>
                                            <button onClick={() => destroy(cat)}
                                                className="text-[10px] tracking-widest uppercase font-light text-red-400 hover:text-red-600 transition-colors">
                                                Delete
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
