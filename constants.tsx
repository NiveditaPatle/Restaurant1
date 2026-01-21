
import React from 'react';
import { MenuItem, Review } from './types';

export const WHATSAPP_NUMBER = "1234567890"; // Replace with real number
export const RESTAURANT_NAME = "Lumière Dining";

export const MENU_DATA: MenuItem[] = [
  {
    id: '1',
    name: 'Truffle Burrata',
    description: 'Fresh burrata cheese with black truffle shavings, heirloom tomatoes, and aged balsamic glaze.',
    price: 18.00,
    category: 'Appetizers',
    image: 'https://images.unsplash.com/photo-1595295333158-4742f28fbd85?auto=format&fit=crop&q=80&w=800',
    isVeg: true,
    isFeatured: true
  },
  {
    id: '2',
    name: 'Pan-Seared Scallops',
    description: 'Jumbo scallops served over cauliflower purée with crispy pancetta crumbs.',
    price: 24.00,
    category: 'Appetizers',
    image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&q=80&w=800',
    isVeg: false,
    isFeatured: true
  },
  {
    id: '3',
    name: 'Wagyu Ribeye',
    description: 'Grade A5 Wagyu ribeye, grilled to perfection, served with garlic herb butter and seasonal greens.',
    price: 85.00,
    category: 'Main Course',
    image: 'https://images.unsplash.com/photo-1546241072-48010ad28c2c?auto=format&fit=crop&q=80&w=800',
    isVeg: false,
    isFeatured: true
  },
  {
    id: '4',
    name: 'Lobster Risotto',
    description: 'Creamy Arborio rice slow-cooked with fresh Atlantic lobster tails and saffron.',
    price: 42.00,
    category: 'Main Course',
    image: 'https://images.unsplash.com/photo-1534422298391-e4f8c170db76?auto=format&fit=crop&q=80&w=800',
    isVeg: false,
    isFeatured: false
  },
  {
    id: '5',
    name: 'Wild Mushroom Pasta',
    description: 'Handmade tagliatelle with porcini, shiitake, and oyster mushrooms in a white wine cream sauce.',
    price: 28.00,
    category: 'Main Course',
    image: 'https://images.unsplash.com/photo-1473093226795-af9932fe5856?auto=format&fit=crop&q=80&w=800',
    isVeg: true,
    isFeatured: false
  },
  {
    id: '6',
    name: 'Dark Chocolate Fondant',
    description: 'Lava cake with a molten center, served with Madagascan vanilla bean gelato.',
    price: 14.00,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&q=80&w=800',
    isVeg: true,
    isFeatured: true
  }
];

export const REVIEWS_DATA: Review[] = [
  {
    id: 'r1',
    author: 'Eleanor Vance',
    rating: 5,
    content: 'An absolutely divine experience. The Wagyu was melt-in-your-mouth tender, and the atmosphere is unmatched in the city.',
    date: '2 weeks ago',
    avatar: 'https://picsum.photos/seed/eleanor/100/100'
  },
  {
    id: 'r2',
    author: 'James Sterling',
    rating: 5,
    content: 'Perfect for business dinners. The service is attentive but never intrusive. The lobster risotto is a must-try.',
    date: '1 month ago',
    avatar: 'https://picsum.photos/seed/james/100/100'
  }
];

export const GALLERY_IMAGES = [
  'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=1200',
  'https://images.unsplash.com/photo-1550966842-2849a2249865?auto=format&fit=crop&q=80&w=1200',
  'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=1200',
  'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=1200',
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1200',
  'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=1200'
];
