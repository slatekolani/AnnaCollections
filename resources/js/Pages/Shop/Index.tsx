import { useState } from 'react';
import { Link } from '@inertiajs/react';
import Seo from '@/Components/Seo';
import StoreLayout from '@/Layouts/StoreLayout';
import Breadcrumb from '@/Components/Breadcrumb';
import { Category, Product, PaginatedData } from '@/types/models';
import { useCart } from '@/contexts/CartContext';

interface Props {
    categories: Category[];
    products: PaginatedData<Product>;
}

export default function ShopIndex({ categories, products }: Props) {
    return (
        <StoreLayout>
            <Seo
                title="Shop — Anna Collections"
                description="Browse all Anna Collections designs — bridal couture, ready-to-wear and luxury kids event dresses. Every piece handcrafted in Dar es Salaam, Tanzania."
            />
            <Breadcrumb crumbs={[{ label: 'Home', href: '/' }, { label: 'Shop' }]} />

            {/* Page header */}
            <section className="py-20 bg-ivory text-center border-b border-border-soft">
                <p className="section-eyebrow text-muted mb-3 text-base">The Atelier</p>
                <h1 className="section-title">All Designs</h1>
            </section>

            <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12">

                {/* Category cards */}
                {categories.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-14">
                        {categories.map(cat => (
                            <Link key={cat.id} href={`/shop/${cat.slug}`}
                                className="group relative overflow-hidden bg-stone-100 flex items-end" style={{ aspectRatio: '16/9' }}>
                                {cat.image_url ? (
                                    <img src={cat.image_url} alt={cat.name}
                                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                                ) : (
                                    <div className="absolute inset-0 bg-gradient-to-br from-amber/10 to-amber/30 flex items-center justify-center">
                                        <span className="font-script text-3xl text-amber/40">{cat.name}</span>
                                    </div>
                                )}
                                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/70 via-transparent to-transparent" />
                                <div className="relative z-10 p-5 w-full">
                                    <p className="text-[9px] tracking-ultra uppercase font-light text-[#1C0A00] mb-1">Collection</p>
                                    <p className="font-serif text-lg font-light text-white">{cat.name}</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}

                {/* Filter pills */}
                <div className="flex flex-wrap gap-3 mb-10 justify-center">
                    <Link href="/shop"
                        className="text-[13px] tracking-ultra uppercase font-light border-b border-charcoal pb-0.5 text-charcoal hover:text-amber hover:border-amber transition-colors">
                        All Designs
                    </Link>
                    {categories.map(cat => (
                        <Link key={cat.id} href={`/shop/${cat.slug}`}
                            className="text-[13px] tracking-ultra uppercase font-light text-muted hover:text-charcoal hover:border-b hover:border-charcoal pb-0.5 transition-colors">
                            {cat.name}
                        </Link>
                    ))}
                </div>

                {/* Products grid */}
                {products.data.length === 0 ? (
                    <EmptyState />
                ) : (
                    <>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-12">
                            {products.data.map(p => <ProductCard key={p.id} product={p} />)}
                        </div>

                        {/* Pagination */}
                        <div className="flex justify-center gap-2 mt-16">
                            {products.links.map((link, i) => (
                                link.url ? (
                                    <Link key={i} href={link.url}
                                        className={`px-4 py-2 text-[9px] tracking-ultra uppercase font-light border transition-colors duration-200
                                            ${link.active
                                                ? 'bg-charcoal text-white border-charcoal'
                                                : 'border-border-soft text-muted hover:border-charcoal hover:text-charcoal'}`}
                                        dangerouslySetInnerHTML={{ __html: link.label }} />
                                ) : (
                                    <span key={i}
                                        className="px-4 py-2 text-[9px] tracking-ultra uppercase font-light text-muted/30 border border-border-soft"
                                        dangerouslySetInnerHTML={{ __html: link.label }} />
                                )
                            ))}
                        </div>
                    </>
                )}
            </div>
        </StoreLayout>
    );
}

function ProductCard({ product }: { product: Product }) {
    const img = product.primary_image;
    const { addItem } = useCart();
    const [added, setAdded] = useState(false);

    function handleAdd(e: React.MouseEvent) {
        e.preventDefault();
        addItem({
            id: product.id,
            name: product.name,
            price: String(product.price),
            image: img?.url,
            category: product.category?.name,
            slug: product.slug,
        });
        setAdded(true);
        setTimeout(() => setAdded(false), 2000);
    }

    return (
        <div className="group product-card block">
            <Link href={`/products/${product.slug}`}>
                <div className="relative overflow-hidden bg-stone-100 mb-3" style={{ aspectRatio: '3/4' }}>
                    {img ? (
                        <img src={img.url} alt={product.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    ) : (
                        <div className="w-full h-full bg-gradient-to-br from-stone-100 to-stone-300 flex items-center justify-center">
                            <span className="font-serif text-2xl font-light text-stone-400 italic">AC</span>
                        </div>
                    )}
                    {product.is_featured && (
                        <span className="absolute top-3 left-3 text-[8px] tracking-ultra uppercase font-light bg-amber text-brand-dark px-2 py-0.5">
                            Featured
                        </span>
                    )}
                    {/* Add to Bag overlay */}
                    <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                        <button
                            onClick={handleAdd}
                            className="w-full py-3 bg-amber text-brand-dark text-[9px] tracking-ultra uppercase font-light hover:bg-amber-dark transition-colors duration-300"
                        >
                            {added ? '✓ Added' : 'Add to Bag'}
                        </button>
                    </div>
                </div>
            </Link>
            <div className="text-center">
                {product.category && (
                    <p className="text-[9px] tracking-ultra uppercase font-light text-muted mb-1">{product.category.name}</p>
                )}
                <Link href={`/products/${product.slug}`}>
                    <h3 className="font-serif text-base font-light text-charcoal tracking-wide mb-1 hover:text-amber transition-colors">{product.name}</h3>
                </Link>
                <p className="text-xs font-light text-muted">TZS {Number(product.price).toLocaleString()}</p>
            </div>
        </div>
    );
}

function EmptyState() {
    return (
        <div className="py-32 text-center">
            <p className="font-serif text-2xl font-light italic text-muted mb-3">Coming Soon</p>
            <p className="text-xs font-light text-muted tracking-wide">New designs are on their way from the atelier.</p>
        </div>
    );
}
