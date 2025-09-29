export interface AvailableIngredient {
  id: number;
  name: string;
  image: string;
}

export interface IngredientItem {
  ingredient: AvailableIngredient;
  quantity: number;
}

export interface Recipe {
  id: string;
  name: string;
  ingredients: IngredientItem[];
}
