export interface Category {
    id: number;
    name: string;
    slug: string;
    description: string | null;
    image_url: string | null;
    display_order: number;
    is_active: boolean;
    products_count?: number;
}

export interface ProductImage {
    id: number;
    product_id: number;
    image_path: string;
    url: string;
    is_primary: boolean;
    sort_order: number;
}

export interface Product {
    id: number;
    category_id: number;
    name: string;
    slug: string;
    description: string | null;
    price: string;
    is_featured: boolean;
    is_available: boolean;
    category?: Category;
    images?: ProductImage[];
    primary_image?: ProductImage | null;
    created_at: string;
}

export interface PaginatedData<T> {
    data: T[];
    links: { url: string | null; label: string; active: boolean }[];
    meta: {
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
    };
}
