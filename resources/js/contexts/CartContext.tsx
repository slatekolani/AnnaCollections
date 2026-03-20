import { createContext, useContext, useState, useEffect, PropsWithChildren } from 'react';

export interface CartItem {
    id: number;
    name: string;
    price: string;
    image?: string;
    category?: string;
    slug: string;
    quantity: number;
}

interface CartContextType {
    items: CartItem[];
    isOpen: boolean;
    openCart: () => void;
    closeCart: () => void;
    addItem: (item: Omit<CartItem, 'quantity'>) => void;
    removeItem: (id: number) => void;
    updateQty: (id: number, qty: number) => void;
    clearCart: () => void;
    count: number;
    subtotal: number;
}

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: PropsWithChildren) {
    const [items, setItems] = useState<CartItem[]>(() => {
        try { return JSON.parse(localStorage.getItem('ac_cart') ?? '[]'); }
        catch { return []; }
    });
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        localStorage.setItem('ac_cart', JSON.stringify(items));
    }, [items]);

    const addItem = (item: Omit<CartItem, 'quantity'>) => {
        setItems(prev => {
            const existing = prev.find(i => i.id === item.id);
            if (existing) return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
            return [...prev, { ...item, quantity: 1 }];
        });
        setIsOpen(true);
    };

    const removeItem = (id: number) => setItems(prev => prev.filter(i => i.id !== id));

    const updateQty = (id: number, qty: number) => {
        if (qty < 1) { removeItem(id); return; }
        setItems(prev => prev.map(i => i.id === id ? { ...i, quantity: qty } : i));
    };

    const clearCart = () => setItems([]);
    const count = items.reduce((s, i) => s + i.quantity, 0);
    const subtotal = items.reduce((s, i) => s + Number(i.price) * i.quantity, 0);

    return (
        <CartContext.Provider value={{
            items, isOpen,
            openCart: () => setIsOpen(true),
            closeCart: () => setIsOpen(false),
            addItem, removeItem, updateQty, clearCart,
            count, subtotal,
        }}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const ctx = useContext(CartContext);
    if (!ctx) throw new Error('useCart must be used within CartProvider');
    return ctx;
}
