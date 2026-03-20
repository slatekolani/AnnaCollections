import { useEffect, FormEventHandler } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import InputError from '@/Components/InputError';

export default function Login({ status, canResetPassword }: { status?: string; canResetPassword: boolean }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email:    '',
        password: '',
        remember: false,
    });

    useEffect(() => () => { reset('password'); }, []);

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('login'));
    };

    return (
        <>
            <Head title="Sign In — Annacollections" />

            <div className="min-h-screen flex font-sans">

                {/* ── Left panel — brand amber ── */}
                <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden flex-col items-center justify-center px-16 text-center"
                    style={{ background: 'linear-gradient(145deg, #FFE007 0%, #CCB400 60%, #1C0A00 100%)' }}>

                    {/* Texture overlay */}
                    <div className="absolute inset-0 opacity-10 pointer-events-none"
                        style={{ backgroundImage: 'radial-gradient(circle at 20% 80%, #fff 0%, transparent 40%), radial-gradient(circle at 80% 20%, #fff 0%, transparent 40%)' }} />

                    {/* Corner ornaments */}
                    <div className="absolute top-8 left-8 w-10 h-10 border-l border-t border-white/20" />
                    <div className="absolute top-8 right-8 w-10 h-10 border-r border-t border-white/20" />
                    <div className="absolute bottom-8 left-8 w-10 h-10 border-l border-b border-white/20" />
                    <div className="absolute bottom-8 right-8 w-10 h-10 border-r border-b border-white/20" />

                    <div className="relative z-10">
                        {/* Logo */}
                        <div className="mb-6 flex justify-center">
                            <img src="/Logo/Anna Collections Logo.jpg" alt="Annacollections"
                                className="h-20 w-auto object-contain"
                                onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }} />
                        </div>

                        <p className="font-script text-5xl text-white leading-none mb-2">Annacollections</p>

                        <div className="flex items-center justify-center gap-3 mb-10">
                            <div className="h-px w-10 bg-white/50" />
                            <p className="text-[10px] tracking-widest uppercase font-light text-white/90">
                                Elegance for Every Generation
                            </p>
                            <div className="h-px w-10 bg-white/50" />
                        </div>

                        <p className="font-serif text-2xl font-light italic text-white leading-relaxed max-w-xs mx-auto mb-12">
                            "Fashion should celebrate life, create memories, and connect generations."
                        </p>

                        <p className="text-[10px] tracking-mega uppercase font-light text-white/80 mb-12">
                            VAA · PENDEZA · FURAHI
                        </p>

                        <Link href="/"
                            className="text-[10px] tracking-ultra uppercase font-light text-white/70 hover:text-white transition-colors border-b border-white/40 pb-px">
                            ← Return to Store
                        </Link>
                    </div>
                </div>

                {/* ── Right panel — login form ── */}
                <div className="flex-1 lg:w-1/2 bg-brand-cream flex flex-col items-center justify-center px-8 sm:px-14 lg:px-20 py-16">

                    {/* Mobile logo */}
                    <div className="lg:hidden text-center mb-12">
                        <img src="/Logo/Anna Collections Logo.jpg" alt="Annacollections"
                            className="h-14 w-auto object-contain mx-auto mb-2"
                            onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }} />
                        <p className="font-script text-2xl text-amber">Annacollections</p>
                    </div>

                    <div className="w-full max-w-sm">
                        <p className="text-xs tracking-widest uppercase font-normal text-charcoal mb-2">Admin Access</p>
                        <h2 className="font-serif text-3xl font-light text-brand-dark tracking-wide mb-2">
                            Welcome back, Anna.
                        </h2>
                        <p className="text-sm font-light text-charcoal mb-10">Sign in to manage your collections.</p>

                        {status && (
                            <div className="mb-6 text-xs font-light text-green-700 bg-green-50 border border-green-200 px-4 py-3">
                                {status}
                            </div>
                        )}

                        <form onSubmit={submit} className="space-y-7">

                            {/* Email */}
                            <div>
                                <label htmlFor="email" className="form-label">
                                    Email Address
                                </label>
                                <input id="email" type="email" name="email" value={data.email}
                                    autoComplete="username" autoFocus
                                    onChange={e => setData('email', e.target.value)}
                                    placeholder="your@email.com"
                                    className="form-input" />
                                <InputError message={errors.email} className="mt-2 text-sm" />
                            </div>

                            {/* Password */}
                            <div>
                                <div className="flex items-center justify-between mb-2">
                                    <label htmlFor="password" className="form-label mb-0">
                                        Password
                                    </label>
                                    {canResetPassword && (
                                        <Link href={route('password.request')}
                                            className="text-[9px] tracking-ultra uppercase font-light text-amber hover:text-amber-dark transition-colors">
                                            Forgot?
                                        </Link>
                                    )}
                                </div>
                                <input id="password" type="password" name="password" value={data.password}
                                    autoComplete="current-password"
                                    onChange={e => setData('password', e.target.value)}
                                    placeholder="••••••••"
                                    className="form-input" />
                                <InputError message={errors.password} className="mt-2 text-sm" />
                            </div>

                            {/* Remember me */}
                            <label className="flex items-center gap-3 cursor-pointer">
                                <div className="relative flex-shrink-0">
                                    <input type="checkbox" checked={data.remember}
                                        onChange={e => setData('remember', e.target.checked)} className="sr-only" />
                                    <div className={`w-9 h-4 rounded-full transition-colors duration-200 ${data.remember ? 'bg-amber' : 'bg-border-soft'}`} />
                                    <div className={`absolute top-0.5 left-0.5 w-3 h-3 bg-white rounded-full shadow transition-transform duration-200 ${data.remember ? 'translate-x-5' : ''}`} />
                                </div>
                                <span className="text-sm font-light text-charcoal">Remember me</span>
                            </label>

                            {/* Submit */}
                            <button type="submit" disabled={processing}
                                className="w-full bg-amber text-white text-[10px] tracking-ultra uppercase font-light py-4 hover:bg-amber-dark disabled:opacity-50 transition-all duration-300">
                                {processing ? 'Signing in…' : 'Enter the Atelier'}
                            </button>
                        </form>

                        <div className="lg:hidden text-center mt-10">
                            <Link href="/" className="text-[9px] tracking-ultra uppercase font-light text-muted hover:text-brand-dark transition-colors">
                                ← Return to Store
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
