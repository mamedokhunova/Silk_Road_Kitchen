export type MenuItem = {
  id: string;
  name: string;
  category: string;
  price: number;
  prepTime: number;
  description: string;
};

export const menuCategories = ['Plov', 'Salads', 'Drinks'] as const;
