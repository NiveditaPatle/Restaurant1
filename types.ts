
export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'Appetizers' | 'Main Course' | 'Desserts' | 'Beverages';
  image: string;
  isVeg: boolean;
  isFeatured?: boolean;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  content: string;
  date: string;
  avatar: string;
}

export interface ReservationDetails {
  date: string;
  time: string;
  guests: number;
  name: string;
  phone: string;
  specialRequest?: string;
}
