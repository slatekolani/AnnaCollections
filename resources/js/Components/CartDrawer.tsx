import { Link } from '@inertiajs/react';
import { useCart } from '@/contexts/CartContext';

export default function CartDrawer() {
    const { items, isOpen, closeCart, removeItem, updateQty, subtotal, count, clearCart } = useCart();

    if (!isOpen) return null;

    return (
        <>
            {/* Backdrop */}
            <div className="fixed inset-0 z-50 bg-brand-dark/40 backdrop-blur-sm" onClick={closeCart} />

            {/* Drawer */}
            <div className="fixed top-0 right-0 z-50 h-full w-full max-w-md bg-white flex flex-col shadow-2xl">

                {/* Header */}
                <div className="flex items-center justify-between px-6 py-5 border-b border-border-soft">
                    <div>
                        <p className="text-[9px] tracking-mega uppercase font-light text-muted mb-0.5">Your Selection</p>
                        <h2 className="font-serif text-xl font-light text-brand-dark">
                            Shopping Bag
                            {count > 0 && <span className="text-amber ml-2">({count})</span>}
                        </h2>
                    </div>
                    <button onClick={closeCart} className="p-2 text-muted hover:text-brand-dark transition-colors">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Items */}
                <div className="flex-1 overflow-y-auto px-6 py-4">
                    {items.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full text-center py-16">
                            <div className="w-16 h-16 border border-border-soft rounded-full flex items-center justify-center mb-4">
                                <svg className="w-7 h-7 text-muted/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                                </svg>
                            </div>
                            <p className="font-serif text-lg font-light italic text-muted mb-2">Your bag is empty</p>
                            <p className="text-xs font-light text-muted/60 mb-6">Explore our collections to find your perfect piece.</p>
                            <Link href="/shop" onClick={closeCart} className="btn-outline text-center">Explore Collections</Link>
                        </div>
                    ) : (
                        <div className="space-y-5">
                            {items.map(item => (
                                <div key={item.id} className="flex gap-4 pb-5 border-b border-border-soft last:border-0">
                                    {/* Image */}
                                    <Link href={`/products/${item.slug}`} onClick={closeCart}
                                        className="flex-shrink-0 w-20 h-24 bg-stone-100 overflow-hidden block">
                                        {item.image ? (
                                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center">
                                                <span className="font-script text-xl text-amber/40">AC</span>
                                            </div>
                                        )}
                                    </Link>

                                    {/* Info */}
                                    <div className="flex-1 min-w-0">
                                        {item.category && (
                                            <p className="text-[9px] tracking-ultra uppercase font-light text-amber mb-0.5">{item.category}</p>
                                        )}
                                        <Link href={`/products/${item.slug}`} onClick={closeCart}
                                            className="font-serif text-sm font-light text-brand-dark hover:text-amber transition-colors line-clamp-2 block mb-2">
                                            {item.name}
                                        </Link>
                                        <p className="text-xs font-light text-muted mb-3">
                                            TZS {Number(item.price).toLocaleString()}
                                        </p>

                                        {/* Qty control */}
                                        <div className="flex items-center gap-3">
                                            <div className="flex items-center border border-border-soft">
                                                <button onClick={() => updateQty(item.id, item.quantity - 1)}
                                                    className="w-7 h-7 flex items-center justify-center text-muted hover:text-brand-dark hover:bg-brand-cream transition-colors text-sm">
                                                    −
                                                </button>
                                                <span className="w-8 text-center text-xs font-light text-brand-dark">{item.quantity}</span>
                                                <button onClick={() => updateQty(item.id, item.quantity + 1)}
                                                    className="w-7 h-7 flex items-center justify-center text-muted hover:text-brand-dark hover:bg-brand-cream transition-colors text-sm">
                                                    +
                                                </button>
                                            </div>
                                            <button onClick={() => removeItem(item.id)}
                                                className="text-[9px] tracking-ultra uppercase font-light text-muted/50 hover:text-red-500 transition-colors">
                                                Remove
                                            </button>
                                        </div>
                                    </div>

                                    {/* Line total */}
                                    <div className="flex-shrink-0 text-right">
                                        <p className="text-sm font-light text-brand-dark">
                                            TZS {(Number(item.price) * item.quantity).toLocaleString()}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Footer */}
                {items.length > 0 && (
                    <div className="border-t border-border-soft px-6 py-6 space-y-4">
                        <div className="flex items-center justify-between">
                            <p className="text-xs font-light text-muted tracking-wide">Subtotal</p>
                            <p className="font-serif text-lg font-light text-brand-dark">
                                TZS {subtotal.toLocaleString()}
                            </p>
                        </div>
                        <p className="text-[9px] font-light text-muted/60 leading-relaxed">
                            All pieces are custom made. Final price confirmed after consultation.
                        </p>
                        <Link href="/order/checkout" onClick={closeCart}
                            className="btn-amber w-full text-center block">
                            Place Order Request
                        </Link>
                        <button onClick={() => { clearCart(); closeCart(); }}
                            className="w-full text-[9px] tracking-ultra uppercase font-light text-muted hover:text-brand-dark transition-colors">
                            Clear Bag
                        </button>
                    </div>
                )}
            </div>
        </>
    );
}
