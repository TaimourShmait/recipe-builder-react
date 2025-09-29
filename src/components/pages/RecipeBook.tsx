import type { Recipe } from "../../types.ts";
import RecipeCard from "../components/RecipeCard.tsx";

interface Props {
  recipes: Recipe[];
  onDelete: (id: string) => void;
}

const RecipeBook = ({ recipes, onDelete }: Props) => {
  const recipeCards = recipes.map((recipe) => {
    return <RecipeCard key={recipe.id} recipe={recipe} onDelete={onDelete} />;
  });

  return recipes.length === 0 ? (
    <h5>You have not created any recipes!</h5>
  ) : (
    <div>{recipeCards}</div>
  );
};

export default RecipeBook;
