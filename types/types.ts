export type Product = {
  id: number;
  title: string;
  description: string;
  availability: "In Stock" | "Low Stock" | "Out Of Stock";
  rating: number;
  category: string;
  price: number;
  image?: string;
  created_at: Date;
};

export type Availability = "In Stock" | "Low Stock" | "Out of Stock";

export type ProductFormValues = {
  title: string;
  description: string;
  price: number;
  rating: number;
  availability: Availability;
  category: string;
  image?: string;
};

export type CartItem = {
  id: number;
  product_id: number;
  quantity: number;
  created_at: string;
  updated_at: string;
  product: {
    id: number;
    title: string;
    price: number;
    image: string;
    description?: string;
    rating?: number;
  };
};
