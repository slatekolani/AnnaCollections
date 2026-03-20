import { useRef, useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Breadcrumb from '@/Components/Breadcrumb';
import { Head, Link, useForm, router } from '@inertiajs/react';
import { PageProps } from '@/types';
import { Category, Product } from '@/types/models';
import Swal from 'sweetalert2';

interface Props extends PageProps {
    product: Product;
    categories: Category[];
}

const BRAND = '#1C0A00';

export default function ProductEdit({ auth, product, categories }: Props) {
    const { data, setData, post, processing, errors } = useForm({
        _method:      'PUT',
        name:         product.name,
        category_id:  String(product.category_id),
        description:  product.description ?? '',
        price:        product.price,
        is_featured:  product.is_featured,
        is_available: product.is_available,
        images:       [] as File[],
    });

    const [previews, setPreviews] = useState<string[]>([]);
    const fileRef = useRef<HTMLInputElement>(null);

    const handleImages = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files ?? []);
        setData('images', files);
        setPreviews(files.map(f => URL.createObjectURL(f)));
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(`/dashboard/products/${product.slug}`, {
            forceFormData: true,
            onSuccess: () => {
                Swal.fire({
                    icon: 'success',
                    title: 'Changes Saved!',
                    text: `"${product.name}" has been updated successfully.`,
                    confirmButtonColor: BRAND,
                    customClass: { popup: 'font-sans' },
                });
            },
        });
    };

    const removeImage = (imageId: number) => {
        Swal.fire({
            title: 'Remove this image?',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#dc2626',
            cancelButtonColor: BRAND,
            confirmButtonText: 'Remove',
            cancelButtonText: 'Keep',
            customClass: { popup: 'font-sans' },
        }).then(result => {
            if (result.isConfirmed) {
                router.delete(`/dashboard/product-images/${imageId}`, { preserveScroll: true });
            }
        });
    };

    const existingImages = product.images ?? [];

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div>
                    <Breadcrumb variant="admin" crumbs={[
                        { label: 'Dashboard', href: '/dashboard' },
                        { label: 'Designs', href: '/dashboard/products' },
                        { label: product.name },
                    ]} />
                    <h2 className="font-serif text-2xl font-light" style={{ color: BRAND }}>{product.name}</h2>
                </div>
            }
        >
            <Head title={`Edit ${product.name} — Admin`} />

            <div className="py-10">
                <div className="max-w-3xl mx-auto px-6 lg:px-8">
                    <form onSubmit={submit} className="bg-white border border-stone-100 p-8 space-y-8">

                        <Field label="Design Name" error={errors.name} required>
                            <input type="text" value={data.name} onChange={e => setData('name', e.target.value)}
                                className="w-full border-0 border-b-2 bg-transparent font-serif text-lg font-light py-2 focus:outline-none transition-colors"
                                style={{ borderColor: '#d6cfc8', color: BRAND }}
                                onFocus={e => e.target.style.borderColor = BRAND}
                                onBlur={e => e.target.style.borderColor = '#d6cfc8'} />
                        </Field>

                        <Field label="Category" error={errors.category_id} required>
                            <select value={data.category_id} onChange={e => setData('category_id', e.target.value)}
                                className="w-full border-0 border-b-2 bg-transparent text-sm font-light py-2 focus:outline-none transition-colors appearance-none"
                                style={{ borderColor: '#d6cfc8', color: BRAND }}>
                                <option value="">Select a category</option>
                                {categories.map(c => (
                                    <option key={c.id} value={c.id}>{c.name}</option>
                                ))}
                            </select>
                        </Field>

                        <Field label="Price (TZS)" error={errors.price} required>
                            <input type="number" value={data.price} onChange={e => setData('price', e.target.value)}
                                min="0" step="0.01"
                                className="w-full border-0 border-b-2 bg-transparent text-sm font-light py-2 focus:outline-none transition-colors"
                                style={{ borderColor: '#d6cfc8', color: BRAND }} />
                        </Field>

                        <Field label="Description" error={errors.description}>
                            <textarea value={data.description} onChange={e => setData('description', e.target.value)}
                                rows={4} placeholder="Describe the design, fabric, sizing..."
                                className="w-full border-2 bg-transparent text-sm font-light p-3 focus:outline-none transition-colors resize-none placeholder-stone-300"
                                style={{ borderColor: '#d6cfc8', color: BRAND }} />
                        </Field>

                        <div className="flex flex-col sm:flex-row gap-6">
                            <Toggle label="Mark as Featured" description="Show on homepage"
                                checked={data.is_featured} onChange={v => setData('is_featured', v)} />
                            <Toggle label="Available / Live" description="Visible on the website"
                                checked={data.is_available} onChange={v => setData('is_available', v)} />
                        </div>

                        {existingImages.length > 0 && (
                            <div>
                                <p className="text-[10px] tracking-widest uppercase font-medium mb-3" style={{ color: BRAND }}>Current Images</p>
                                <div className="grid grid-cols-4 gap-2">
                                    {existingImages.map(img => (
                                        <div key={img.id} className="relative group overflow-hidden bg-stone-100" style={{ aspectRatio: '3/4' }}>
                                            <img src={img.url} alt="" className="w-full h-full object-cover" />
                                            {img.is_primary && (
                                                <span className="absolute top-1 left-1 text-[8px] tracking-wide uppercase text-white px-1.5 py-0.5"
                                                    style={{ backgroundColor: BRAND }}>
                                                    Main
                                                </span>
                                            )}
                                            <button type="button" onClick={() => removeImage(img.id)}
                                                className="absolute inset-0 bg-red-900/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                <span className="text-[10px] tracking-widest uppercase font-light text-white">Remove</span>
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        <div>
                            <p className="text-[10px] tracking-widest uppercase font-medium mb-4" style={{ color: BRAND }}>Add More Images</p>
                            <div className="border-2 border-dashed p-8 text-center cursor-pointer transition-colors"
                                style={{ borderColor: '#d6cfc8' }}
                                onClick={() => fileRef.current?.click()}
                                onMouseEnter={e => (e.currentTarget as HTMLElement).style.borderColor = BRAND}
                                onMouseLeave={e => (e.currentTarget as HTMLElement).style.borderColor = '#d6cfc8'}>
                                <input type="file" ref={fileRef} multiple accept="image/*" onChange={handleImages} className="hidden" />
                                <p className="text-sm font-light text-stone-400 mb-1">Click to upload</p>
                                <p className="text-[10px] tracking-wide text-stone-300">JPG, PNG, WEBP · Max 5MB each</p>
                            </div>

                            {previews.length > 0 && (
                                <div className="grid grid-cols-4 gap-2 mt-4">
                                    {previews.map((src, i) => (
                                        <div key={i} className="overflow-hidden bg-stone-100" style={{ aspectRatio: '3/4' }}>
                                            <img src={src} alt="" className="w-full h-full object-cover" />
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="flex items-center justify-between pt-4 border-t border-stone-100">
                            <Link href="/dashboard/products"
                                className="text-[10px] tracking-widest uppercase font-light text-stone-400 hover:text-stone-700 transition-colors">
                                Cancel
                            </Link>
                            <button type="submit" disabled={processing}
                                className="text-[11px] tracking-widest uppercase px-10 py-3 font-light text-white disabled:opacity-50 transition-all duration-300"
                                style={{ backgroundColor: BRAND }}>
                                {processing ? 'Saving…' : 'Save Changes'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

function Field({ label, error, required, children }: { label: string; error?: string; required?: boolean; children: React.ReactNode }) {
    return (
        <div>
            <label className="block text-[10px] tracking-widest uppercase font-medium mb-2" style={{ color: '#1C0A00' }}>
                {label} {required && <span className="text-amber-600">*</span>}
            </label>
            {children}
            {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
        </div>
    );
}

function Toggle({ label, description, checked, onChange }: { label: string; description: string; checked: boolean; onChange: (v: boolean) => void }) {
    return (
        <label className="flex items-center gap-3 cursor-pointer">
            <div className="relative">
                <input type="checkbox" checked={checked} onChange={e => onChange(e.target.checked)} className="sr-only" />
                <div className={`w-10 h-5 rounded-full transition-colors duration-200`}
                    style={{ backgroundColor: checked ? '#1C0A00' : '#e7e5e4' }} />
                <div className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform duration-200 ${checked ? 'translate-x-5' : ''}`} />
            </div>
            <div>
                <p className="text-[10px] tracking-widest uppercase font-medium" style={{ color: '#1C0A00' }}>{label}</p>
                <p className="text-[10px] font-light text-stone-400">{description}</p>
            </div>
        </label>
    );
}
