import { Link } from '@inertiajs/react';

export interface Crumb {
    label: string;
    href?: string;
}

interface Props {
    crumbs: Crumb[];
    variant?: 'store' | 'admin';
}

/** Reusable breadcrumb — two visual styles: store (cream bar) and admin (inline text). */
export default function Breadcrumb({ crumbs, variant = 'store' }: Props) {
    if (variant === 'admin') {
        return (
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 mb-3">
                {crumbs.map((crumb, i) => (
                    <span key={i} className="flex items-center gap-1.5">
                        {i > 0 && <span className="text-[10px] text-gray-300 select-none">/</span>}
                        {crumb.href ? (
                            <Link
                                href={crumb.href}
                                className="text-[10px] tracking-widest uppercase font-light text-gray-400 hover:text-brand-dark transition-colors"
                            >
                                {crumb.label}
                            </Link>
                        ) : (
                            <span className="text-[10px] tracking-widest uppercase font-light text-brand-dark">
                                {crumb.label}
                            </span>
                        )}
                    </span>
                ))}
            </nav>
        );
    }

    // Store variant — cream bar spanning full width
    return (
        <div className="bg-brand-ivory border-b border-border-soft">
            <nav
                aria-label="Breadcrumb"
                className="max-w-7xl mx-auto px-6 lg:px-10 py-2.5 flex items-center gap-1.5"
            >
                {crumbs.map((crumb, i) => (
                    <span key={i} className="flex items-center gap-1.5">
                        {i > 0 && (
                            <span className="text-[10px] text-muted/40 select-none">›</span>
                        )}
                        {crumb.href ? (
                            <Link
                                href={crumb.href}
                                className="text-[9px] tracking-widest uppercase font-light text-muted hover:text-brand-dark transition-colors"
                            >
                                {crumb.label}
                            </Link>
                        ) : (
                            <span className="text-[9px] tracking-widest uppercase font-light text-charcoal">
                                {crumb.label}
                            </span>
                        )}
                    </span>
                ))}
            </nav>
        </div>
    );
}
