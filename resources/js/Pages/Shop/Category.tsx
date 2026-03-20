import { useState } from 'react';
import { Link } from '@inertiajs/react';
import Seo from '@/Components/Seo';
import StoreLayout from '@/Layouts/StoreLayout';
import Breadcrumb from '@/Components/Breadcrumb';
import { Category, Product, PaginatedData } from '@/types/models';
import { useCart } from '@/contexts/CartContext';

interface Props {
    category: Category;
    categories: Category[];
    products: PaginatedData<Product>;
}

export default function CategoryPage({ category, categories, products }: Props) {
    return (
        <StoreLayout>
            <Seo
                title={`${category.name} — Anna Collections`}
                description={category.description ?? `Shop the ${category.name} collection by Anna Collections — luxury fashion handcrafted in Dar es Salaam, Tanzania.`}
                image={category.image_url ?? undefined}
            />
            <Breadcrumb crumbs={[
                { label: 'Home', href: '/' },
                { label: 'Shop', href: '/shop' },
                { label: category.name },
            ]} />

            {/* Page header — with or without category image */}
            {category.image_url ? (
                <section className="relative overflow-hidden bg-brand-dark">
                    {/* Image in normal flow — dictates height, no cropping */}
                    <img
                        src={category.image_url}
                        alt={category.name}
                        className="w-full block"
                        style={{ maxHeight: '85vh', width: '100%', objectFit: 'contain', objectPosition: 'top' }}
                    />
                    {/* Gradient + text pinned to the bottom of the section */}
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-brand-dark/20 to-transparent pointer-events-none" />
                    <div className="absolute bottom-0 left-0 right-0 z-10 max-w-7xl mx-auto px-6 lg:px-12 pb-12">
                        <p className="section-eyebrow text-amber mb-2 text-base">Collection</p>
                        <h1 className="font-serif text-4xl md:text-5xl font-light text-white tracking-wide">{category.name}</h1>
                        {category.description && (
                            <p className="text-sm font-light text-white/85 mt-3 max-w-md leading-relaxed">{category.description}</p>
                        )}
                    </div>
                </section>
            ) : (
                <section className="py-20 bg-brand-ivory text-center border-b border-border-soft">
                    <p className="section-eyebrow text-muted mb-3 text-base">Collection</p>
                    <h1 className="section-title mb-3">{category.name}</h1>
                    {category.description && (
                        <p className="text-md font-light text-muted max-w-sm mx-auto leading-relaxed">{category.description}</p>
                    )}
                </section>
            )}

            <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12">
                {/* Category switcher */}
                <div className="flex flex-wrap gap-4 mb-12 justify-center">
                    <Link href="/shop"
                        className="text-[13px] tracking-ultra uppercase font-light text-muted hover:text-charcoal transition-colors pb-0.5">
                        All
                    </Link>
                    {categories.map(cat => (
                        <Link key={cat.id} href={`/shop/${cat.slug}`}
                            className={`text-[13px] tracking-ultra uppercase font-light pb-0.5 transition-colors
                                ${cat.id === category.id
                                    ? 'text-charcoal border-b border-charcoal'
                                    : 'text-muted hover:text-charcoal'}`}>
                            {cat.name}
                        </Link>
                    ))}
                </div>

                {products.data.length === 0 ? (
                    <div className="py-32 text-center">
                        <p className="font-serif text-2xl font-light italic text-muted mb-3">Coming Soon</p>
                        <p className="text-xs font-light text-muted tracking-wide">Designs for this category are being crafted.</p>
                    </div>
                ) : (
                    <>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-12">
                            {products.data.map(p => (
                                <CategoryProductCard key={p.id} product={p} />
                            ))}
                        </div>

                        <div className="flex justify-center gap-2 mt-16">
                            {products.links.map((link, i) => (
                                link.url ? (
                                    <Link key={i} href={link.url}
                                        className={`px-4 py-2 text-[9px] tracking-ultra uppercase font-light border transition-colors
                                            ${link.active ? 'bg-charcoal text-white border-charcoal' : 'border-border-soft text-muted hover:border-charcoal hover:text-charcoal'}`}
                                        dangerouslySetInnerHTML={{ __html: link.label }} />
                                ) : (
                                    <span key={i} className="px-4 py-2 text-[9px] tracking-ultra uppercase font-light text-muted/30 border border-border-soft"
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

function CategoryProductCard({ product }: { product: Product }) {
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
                    {/* Add to Bag overlay */}
                    <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                        <button
                            onClick={handleAdd}
                            className="w-full py-3 bg-brand-dark/90 hover:bg-amber text-white text-[9px] tracking-ultra uppercase font-light transition-colors duration-300"
                        >
                            {added ? '✓ Added' : 'Add to Bag'}
                        </button>
                    </div>
                </div>
            </Link>
            <div className="text-center">
                <Link href={`/products/${product.slug}`}>
                    <h3 className="font-serif text-base font-light text-charcoal tracking-wide mb-1 hover:text-amber transition-colors">{product.name}</h3>
                </Link>
                <p className="text-xs font-light text-muted">TZS {Number(product.price).toLocaleString()}</p>
            </div>
        </div>
    );
}
