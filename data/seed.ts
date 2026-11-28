export interface ShoppingItem {
  id: string;
  name: string;
  category: string;
  quantity: number;
  price: number;
  purchased: boolean;
}

export interface ShoppingList {
  id: string;
  name: string;
  budget: number | null;
  items: ShoppingItem[];
  createdAt: number;
  updatedAt: number;
}

const now = Date.now();

export const SEED_LISTS: ShoppingList[] = [
  {
    id: 'seed-weekly',
    name: 'Weekly Groceries',
    budget: 120,
    createdAt: now - 86400000 * 2,
    updatedAt: now - 3600000,
    items: [
      { id: 'w1', name: 'Bananas', category: 'produce', quantity: 1, price: 1.29, purchased: true },
      { id: 'w2', name: 'Avocados', category: 'produce', quantity: 2, price: 1.75, purchased: false },
      { id: 'w3', name: 'Baby spinach', category: 'produce', quantity: 1, price: 3.49, purchased: false },
      { id: 'w4', name: 'Whole milk', category: 'dairy', quantity: 2, price: 3.49, purchased: false },
      { id: 'w5', name: 'Greek yogurt', category: 'dairy', quantity: 1, price: 5.99, purchased: true },
      { id: 'w6', name: 'Sourdough loaf', category: 'bakery', quantity: 1, price: 4.5, purchased: true },
      { id: 'w7', name: 'Chicken breast fillets', category: 'meat', quantity: 1, price: 8.99, purchased: false },
      { id: 'w8', name: 'Basmati rice', category: 'pantry', quantity: 1, price: 3.25, purchased: true },
      { id: 'w9', name: 'Sparkling water, lime', category: 'drinks', quantity: 2, price: 1.99, purchased: false },
      { id: 'w10', name: 'Dish soap', category: 'household', quantity: 1, price: 4.79, purchased: false },
    ],
  },
  {
    id: 'seed-bbq',
    name: 'Weekend BBQ',
    budget: 65,
    createdAt: now - 86400000,
    updatedAt: now - 7200000,
    items: [
      { id: 'b1', name: 'Burger patties', category: 'meat', quantity: 4, price: 2.5, purchased: false },
      { id: 'b2', name: 'Brioche buns', category: 'bakery', quantity: 1, price: 3.99, purchased: false },
      { id: 'b3', name: 'Aged cheddar', category: 'dairy', quantity: 1, price: 4.25, purchased: true },
      { id: 'b4', name: 'Smoky ketchup', category: 'pantry', quantity: 1, price: 2.49, purchased: false },
      { id: 'b5', name: 'Fresh lemonade', category: 'drinks', quantity: 2, price: 3.1, purchased: false },
      { id: 'b6', name: 'Sweetcorn cobs', category: 'produce', quantity: 4, price: 0.85, purchased: true },
    ],
  },
  {
    id: 'seed-restock',
    name: 'Home Restock',
    budget: null,
    createdAt: now - 86400000 * 5,
    updatedAt: now - 86400000 * 3,
    items: [
      { id: 'r1', name: 'Paper towels', category: 'household', quantity: 2, price: 6.99, purchased: false },
      { id: 'r2', name: 'Toothpaste', category: 'personal', quantity: 1, price: 3.89, purchased: false },
      { id: 'r3', name: 'LED light bulbs', category: 'household', quantity: 1, price: 9.49, purchased: false },
      { id: 'r4', name: 'Frozen berries', category: 'frozen', quantity: 2, price: 4.29, purchased: false },
    ],
  },
];
