import { useState, useRef, useEffect, PropsWithChildren, ReactNode } from 'react';
import { Link, router, usePage } from '@inertiajs/react';
import { User } from '@/types';
import Swal from 'sweetalert2';

export default function AuthenticatedLayout({ user, header, children }: PropsWithChildren<{ user: User; header?: ReactNode }>) {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [dropOpen, setDropOpen] = useState(false);
    const dropRef = useRef<HTMLDivElement>(null);
    const { props } = usePage<{ flash?: { success?: string; error?: string } }>();

    const logout = () => router.post(route('logout'));

    useEffect(() => {
        if (props.flash?.success) {
            Swal.fire({
                icon: 'success',
                title: 'Done!',
                text: props.flash.success,
                confirmButtonColor: '#1C0A00',
                customClass: { popup: 'font-sans' },
            });
        }
        if (props.flash?.error) {
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: props.flash.error,
                confirmButtonColor: '#1C0A00',
                customClass: { popup: 'font-sans' },
            });
        }
    }, [props.flash?.success, props.flash?.error]);

    // Close dropdown on outside click
    useEffect(() => {
        function handle(e: MouseEvent) {
            if (dropRef.current && !dropRef.current.contains(e.target as Node)) {
                setDropOpen(false);
            }
        }
        document.addEventListener('mousedown', handle);
        return () => document.removeEventListener('mousedown', handle);
    }, []);

    const initials = user.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();

    return (
        <div className="min-h-screen bg-brand-cream font-sans">

            {/* ── Top nav ── */}
            <nav className="bg-white border-b border-border-soft">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">

                        {/* Logo */}
                        <Link href="/dashboard" className="flex items-center gap-3 flex-shrink-0 group">
                            <img
                                src="/Logo/Anna Collections Logo.jpg"
                                alt="Annacollections"
                                className="h-11 w-auto object-contain rounded-sm ring-1 ring-amber/20 ring-offset-1 shadow-sm"
                                onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }}
                            />
                            <div className="flex flex-col leading-none">
                                <span className="font-script text-xl leading-none" style={{ color: '#1C0A00' }}>
                                    Annacollections
                                </span>
                                <span className="text-[8px] tracking-widest uppercase font-light text-muted mt-0.5">
                                    Admin Panel
                                </span>
                            </div>
                        </Link>

                        {/* Desktop nav links */}
                        <div className="hidden sm:flex items-center gap-7">
                            {[
                                { href: '/dashboard',             label: 'Dashboard' },
                                { href: '/dashboard/products',    label: 'Designs' },
                                { href: '/dashboard/categories',  label: 'Collections' },
                                { href: '/dashboard/about',       label: 'Our Story' },
                            ].map(l => (
                                <Link key={l.href} href={l.href}
                                    className="text-[10px] tracking-widest uppercase font-light text-muted hover:text-brand-dark transition-colors">
                                    {l.label}
                                </Link>
                            ))}
                            <Link href="/dashboard/products/create"
                                className="text-[10px] tracking-widest uppercase font-light px-4 py-2 text-white transition-colors"
                                style={{ backgroundColor: '#1C0A00' }}>
                                + Upload
                            </Link>
                            <a href="/" target="_blank"
                                className="text-[10px] tracking-widest uppercase font-light text-muted hover:text-brand-dark transition-colors">
                                Store ↗
                            </a>
                        </div>

                        {/* Right: user dropdown + mobile hamburger */}
                        <div className="flex items-center gap-3">

                            {/* User dropdown */}
                            <div ref={dropRef} className="relative hidden sm:block">
                                <button
                                    onClick={() => setDropOpen(v => !v)}
                                    className="flex items-center gap-2.5 group"
                                    aria-expanded={dropOpen}
                                >
                                    {/* Avatar circle */}
                                    <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-[10px] font-medium tracking-wide flex-shrink-0"
                                        style={{ backgroundColor: '#1C0A00' }}>
                                        {initials}
                                    </div>
                                    <div className="text-left">
                                        <p className="text-[10px] tracking-widest uppercase font-medium leading-none" style={{ color: '#1C0A00' }}>
                                            {user.name.split(' ')[0]}
                                        </p>
                                        <p className="text-[9px] font-light text-muted mt-0.5 leading-none">{user.email}</p>
                                    </div>
                                    {/* Chevron */}
                                    <svg className={`w-3 h-3 text-muted transition-transform duration-200 ${dropOpen ? 'rotate-180' : ''}`}
                                        fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </button>

                                {/* Dropdown panel */}
                                {dropOpen && (
                                    <div className="absolute right-0 top-full mt-3 w-56 bg-white border border-border-soft shadow-xl z-50">
                                        {/* User info header */}
                                        <div className="px-5 py-4 border-b border-border-soft">
                                            <p className="text-[10px] tracking-widest uppercase font-medium" style={{ color: '#1C0A00' }}>
                                                {user.name}
                                            </p>
                                            <p className="text-[9px] font-light text-muted mt-0.5 truncate">{user.email}</p>
                                        </div>

                                        {/* Menu items */}
                                        <div className="py-1">
                                            <Link
                                                href="/profile"
                                                onClick={() => setDropOpen(false)}
                                                className="flex items-center gap-3 px-5 py-3 text-[10px] tracking-widest uppercase font-light text-muted hover:text-brand-dark hover:bg-brand-cream transition-colors"
                                            >
                                                <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                                                        d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                                                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                </svg>
                                                Settings
                                            </Link>

                                            <button
                                                onClick={() => { setDropOpen(false); logout(); }}
                                                className="w-full flex items-center gap-3 px-5 py-3 text-[10px] tracking-widest uppercase font-light text-muted hover:text-red-600 hover:bg-red-50 transition-colors"
                                            >
                                                <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                                                        d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                                </svg>
                                                Sign Out
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Mobile hamburger */}
                            <button className="sm:hidden p-2 text-brand-dark" onClick={() => setMobileOpen(v => !v)} aria-label="Menu">
                                {mobileOpen ? (
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                ) : (
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
                                    </svg>
                                )}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile menu */}
                <div className={`sm:hidden border-t border-border-soft overflow-hidden transition-all duration-300 ${mobileOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                    <div className="px-6 py-4 space-y-1">
                        {[
                            { href: '/dashboard',            label: 'Dashboard' },
                            { href: '/dashboard/products',   label: 'Designs' },
                            { href: '/dashboard/categories', label: 'Collections' },
                            { href: '/dashboard/about',      label: 'Our Story' },
                            { href: '/profile',              label: 'Settings' },
                        ].map(l => (
                            <Link key={l.href} href={l.href} onClick={() => setMobileOpen(false)}
                                className="block py-2.5 text-[10px] tracking-widest uppercase font-light text-muted hover:text-brand-dark transition-colors border-b border-border-soft last:border-0">
                                {l.label}
                            </Link>
                        ))}
                        <Link href="/dashboard/products/create" onClick={() => setMobileOpen(false)}
                            className="block py-2.5 text-[10px] tracking-widest uppercase font-light"
                            style={{ color: '#1C0A00' }}>
                            + Upload Design
                        </Link>
                        <button onClick={() => { setMobileOpen(false); logout(); }}
                            className="block py-2.5 text-[10px] tracking-widest uppercase font-light text-red-500">
                            Sign Out
                        </button>
                    </div>
                </div>
            </nav>

            {/* ── Page header ── */}
            {header && (
                <div className="bg-white border-b border-border-soft">
                    <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6">{header}</div>
                </div>
            )}

            <main>{children}</main>
        </div>
    );
}
