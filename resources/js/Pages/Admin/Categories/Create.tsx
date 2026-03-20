import { FormEvent, useState, useRef } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Breadcrumb from '@/Components/Breadcrumb';
import { PageProps } from '@/types';
import Swal from 'sweetalert2';

const BRAND = '#1C0A00';

export default function CreateCategory({ auth }: PageProps) {
    const fileRef = useRef<HTMLInputElement>(null);
    const [preview, setPreview] = useState<string | null>(null);

    const { data, setData, post, processing, errors } = useForm<{
        name: string;
        description: string;
        image: File | null;
        is_active: boolean;
    }>({
        name: '',
        description: '',
        image: null,
        is_active: true,
    });

    function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0] ?? null;
        setData('image', file);
        if (file) setPreview(URL.createObjectURL(file));
    }

    function submit(e: FormEvent) {
        e.preventDefault();
        post('/dashboard/categories', {
            forceFormData: true,
            onSuccess: () => {
                Swal.fire({
                    icon: 'success',
                    title: 'Collection Created!',
                    text: `"${data.name}" has been added to your collections.`,
                    confirmButtonColor: BRAND,
                    customClass: { popup: 'font-sans' },
                });
            },
        });
    }

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div>
                    <Breadcrumb variant="admin" crumbs={[
                        { label: 'Dashboard', href: '/dashboard' },
                        { label: 'Collections', href: '/dashboard/categories' },
                        { label: 'New Collection' },
                    ]} />
                    <h2 className="font-serif text-2xl font-light" style={{ color: BRAND }}>New Collection</h2>
                </div>
            }
        >
            <Head title="New Collection — Admin" />

            <div className="py-10">
                <div className="max-w-3xl mx-auto px-6 lg:px-8">
                    <form onSubmit={submit} className="bg-white border border-stone-100">

                        {/* Name */}
                        <div className="p-8 border-b border-stone-100">
                            <label className="block text-[10px] tracking-widest uppercase font-medium mb-2" style={{ color: BRAND }}>
                                Collection Name <span className="text-amber-600">*</span>
                            </label>
                            <input
                                type="text"
                                value={data.name}
                                onChange={e => setData('name', e.target.value)}
                                placeholder="e.g. Evening Wear"
                                className="w-full border-0 border-b-2 bg-transparent font-serif text-xl font-light py-2 focus:outline-none transition-colors placeholder-stone-300"
                                style={{ borderColor: '#d6cfc8', color: BRAND }}
                            />
                            {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                        </div>

                        {/* Cover Image */}
                        <div className="p-8 border-b border-stone-100">
                            <p className="text-[10px] tracking-widest uppercase font-medium mb-5" style={{ color: BRAND }}>
                                Cover Image
                            </p>

                            <div className="flex gap-8 items-start">
                                <div className="w-48 flex-shrink-0">
                                    <div className="relative overflow-hidden bg-stone-100" style={{ aspectRatio: '3/4' }}>
                                        {preview ? (
                                            <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                                        ) : (
                                            <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-stone-50 to-stone-200">
                                                <svg className="w-8 h-8 text-stone-300 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
                                                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                </svg>
                                                <p className="text-[8px] tracking-wide uppercase font-light text-stone-400">Preview</p>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="flex-1">
                                    <input ref={fileRef} type="file" accept="image/*" onChange={handleFile} className="hidden" />
                                    <button type="button" onClick={() => fileRef.current?.click()}
                                        className="w-full border-2 border-dashed py-10 px-6 text-center cursor-pointer transition-colors group"
                                        style={{ borderColor: '#d6cfc8' }}
                                        onMouseEnter={e => (e.currentTarget as HTMLElement).style.borderColor = BRAND}
                                        onMouseLeave={e => (e.currentTarget as HTMLElement).style.borderColor = '#d6cfc8'}>
                                        <svg className="w-8 h-8 text-stone-300 mx-auto mb-3 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                                                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                                        </svg>
                                        <p className="text-[10px] tracking-widest uppercase font-light text-stone-400">
                                            {data.image ? 'Change Image' : 'Upload Cover Image'}
                                        </p>
                                        {data.image && (
                                            <p className="text-xs font-light text-green-600 mt-2">{data.image.name}</p>
                                        )}
                                        <p className="text-[9px] font-light text-stone-300 mt-2">JPG, PNG — portrait ratio (3:4) recommended</p>
                                    </button>
                                    {errors.image && <p className="text-[10px] text-red-500 mt-2">{errors.image}</p>}
                                </div>
                            </div>
                        </div>

                        {/* Description */}
                        <div className="p-8 border-b border-stone-100">
                            <label className="block text-[10px] tracking-widest uppercase font-medium mb-3" style={{ color: BRAND }}>
                                Collection Description
                            </label>
                            <textarea
                                value={data.description}
                                onChange={e => setData('description', e.target.value)}
                                rows={4}
                                placeholder="A brief description of this collection shown on the shop page…"
                                className="w-full border-2 focus:outline-none px-4 py-3 text-sm font-light placeholder-stone-300 transition-colors resize-none"
                                style={{ borderColor: '#d6cfc8', color: BRAND }}
                            />
                            {errors.description && <p className="text-[10px] text-red-500 mt-1">{errors.description}</p>}
                        </div>

                        {/* Active toggle */}
                        <div className="p-8 border-b border-stone-100">
                            <label className="flex items-center gap-3 cursor-pointer">
                                <div className="relative">
                                    <input type="checkbox" checked={data.is_active} onChange={e => setData('is_active', e.target.checked)} className="sr-only" />
                                    <div className="w-10 h-5 rounded-full transition-colors duration-200"
                                        style={{ backgroundColor: data.is_active ? BRAND : '#e7e5e4' }} />
                                    <div className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform duration-200 ${data.is_active ? 'translate-x-5' : ''}`} />
                                </div>
                                <div>
                                    <p className="text-[10px] tracking-widest uppercase font-medium" style={{ color: BRAND }}>Active / Visible</p>
                                    <p className="text-[10px] font-light text-stone-400">Show this collection on the store</p>
                                </div>
                            </label>
                        </div>

                        {/* Actions */}
                        <div className="px-8 py-5 flex items-center justify-between">
                            <Link href="/dashboard/categories"
                                className="text-[10px] tracking-widest uppercase font-light text-stone-400 hover:text-stone-700 transition-colors">
                                Cancel
                            </Link>
                            <button type="submit" disabled={processing}
                                className="text-[11px] tracking-widest uppercase px-8 py-3 font-light text-white disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-300"
                                style={{ backgroundColor: BRAND }}>
                                {processing ? 'Creating…' : 'Create Collection'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
