import { FormEvent, useRef, useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Breadcrumb from '@/Components/Breadcrumb';
import { PageProps } from '@/types';
import Swal from 'sweetalert2';

interface Props extends PageProps {
    founderPhoto: string | null;
}

const BRAND = '#1C0A00';

export default function EditAbout({ auth, founderPhoto }: Props) {
    const fileRef = useRef<HTMLInputElement>(null);
    const [preview, setPreview] = useState<string | null>(founderPhoto);

    const { data, setData, post, processing, errors } = useForm<{ photo: File | null }>({
        photo: null,
    });

    function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0] ?? null;
        setData('photo', file);
        if (file) setPreview(URL.createObjectURL(file));
    }

    function submit(e: FormEvent) {
        e.preventDefault();
        post('/dashboard/about', {
            forceFormData: true,
            onSuccess: () => {
                Swal.fire({
                    icon: 'success',
                    title: 'Photo Saved!',
                    text: 'The founder photo has been updated on the Our Story page.',
                    confirmButtonColor: BRAND,
                    customClass: { popup: 'font-sans' },
                });
                setData('photo', null);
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
                        { label: 'Our Story' },
                    ]} />
                    <h2 className="font-serif text-2xl font-light" style={{ color: BRAND }}>
                        Our Story — Founder Photo
                    </h2>
                </div>
            }
        >
            <Head title="Edit Our Story — Admin" />

            <div className="py-10">
                <div className="max-w-3xl mx-auto px-6 lg:px-8">
                    <form onSubmit={submit} className="bg-white border border-stone-100">

                        <div className="p-8 border-b border-stone-100">
                            <p className="text-[10px] tracking-widest uppercase font-medium mb-6" style={{ color: BRAND }}>
                                Founder Portrait
                            </p>

                            <div className="flex flex-col md:flex-row gap-10 items-start">

                                {/* Preview */}
                                <div className="w-56 flex-shrink-0">
                                    <p className="text-[9px] tracking-wide uppercase font-light text-stone-400 mb-3 text-center">
                                        {data.photo ? 'New Photo' : 'Current Photo'}
                                    </p>
                                    <div className="relative overflow-hidden bg-stone-100" style={{ aspectRatio: '3/4' }}>
                                        {preview ? (
                                            <img src={preview} alt="Founder" className="w-full h-full object-cover object-top" />
                                        ) : (
                                            <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-stone-50 to-stone-200">
                                                <svg className="w-10 h-10 text-stone-300 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
                                                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                                </svg>
                                                <p className="text-[9px] tracking-wide uppercase font-light text-stone-400">No photo yet</p>
                                            </div>
                                        )}
                                    </div>
                                    <div className="mt-3 text-center">
                                        <p className="font-script text-lg" style={{ color: BRAND }}>Anna Peter Lunguya</p>
                                        <p className="text-[9px] tracking-wide uppercase font-light text-stone-400">Founder</p>
                                    </div>
                                </div>

                                {/* Upload area */}
                                <div className="flex-1 w-full">
                                    <input ref={fileRef} type="file" accept="image/*" onChange={handleFile} className="hidden" />

                                    <button
                                        type="button"
                                        onClick={() => fileRef.current?.click()}
                                        className="w-full border-2 border-dashed py-12 px-6 text-center cursor-pointer transition-colors duration-300 group"
                                        style={{ borderColor: '#d6cfc8' }}
                                        onMouseEnter={e => {
                                            (e.currentTarget as HTMLElement).style.borderColor = BRAND;
                                            (e.currentTarget as HTMLElement).style.backgroundColor = '#f9f5f0';
                                        }}
                                        onMouseLeave={e => {
                                            (e.currentTarget as HTMLElement).style.borderColor = '#d6cfc8';
                                            (e.currentTarget as HTMLElement).style.backgroundColor = 'transparent';
                                        }}
                                    >
                                        <svg className="w-10 h-10 text-stone-300 mx-auto mb-4 transition-colors group-hover:text-stone-500"
                                            fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                                                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                                        </svg>
                                        <p className="text-[10px] tracking-widest uppercase font-light text-stone-400">
                                            {data.photo ? 'Change Photo' : 'Upload Founder Photo'}
                                        </p>
                                        {data.photo && (
                                            <p className="text-xs font-light text-green-600 mt-2">{data.photo.name}</p>
                                        )}
                                        <p className="text-[9px] font-light text-stone-300 mt-3 leading-relaxed">
                                            JPG or PNG · Max 6MB<br />
                                            Best results: portrait ratio (3:4), face centred, good lighting
                                        </p>
                                    </button>
                                    {errors.photo && <p className="text-[10px] text-red-500 mt-2">{errors.photo}</p>}

                                    <div className="mt-6 bg-stone-50 border border-stone-100 px-5 py-4">
                                        <p className="text-[9px] tracking-wide uppercase font-light text-stone-400 mb-2">Where this appears</p>
                                        <p className="text-sm font-light text-stone-500 leading-relaxed">
                                            This photo is displayed on the <strong className="font-normal" style={{ color: BRAND }}>Our Story</strong> page
                                            alongside Anna's biography. Upload a professional portrait for the best impression.
                                        </p>
                                        <a href="/our-story" target="_blank"
                                            className="inline-block mt-3 text-[10px] tracking-widest uppercase font-light border-b pb-px transition-colors"
                                            style={{ color: BRAND, borderColor: `${BRAND}40` }}
                                            onMouseEnter={e => (e.currentTarget as HTMLElement).style.borderColor = BRAND}
                                            onMouseLeave={e => (e.currentTarget as HTMLElement).style.borderColor = `${BRAND}40`}>
                                            Preview Our Story page ↗
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="px-8 py-5 flex items-center justify-between">
                            <Link href="/dashboard"
                                className="text-[10px] tracking-widest uppercase font-light text-stone-400 hover:text-stone-700 transition-colors">
                                ← Dashboard
                            </Link>
                            <button
                                type="submit"
                                disabled={processing || !data.photo}
                                className="text-[11px] tracking-widest uppercase font-light px-8 py-3 text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors duration-300"
                                style={{ backgroundColor: BRAND }}
                            >
                                {processing ? 'Saving…' : 'Save Photo'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
