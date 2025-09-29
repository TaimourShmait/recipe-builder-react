import type { AvailableIngredient, IngredientItem } from "../../types.ts";

interface Props {
  ingredient: AvailableIngredient;
  onAddIngredient: (ingredientItem: IngredientItem) => void;
}

const IngredientCard = ({ ingredient, onAddIngredient }: Props) => {
  return (
    <div className="ingredient-card d-flex flex-column gap-1 align-items-center rounded border border-2">
      <img
        src={ingredient.image}
        alt={ingredient.name + " Image"}
        className="rounded-top"
      />
      <p>{ingredient.name}</p>
      <button
        className="btn btn-outline-success d-flex align-items-center gap-2 p-1"
        onClick={() => {
          onAddIngredient({ ingredient, quantity: 1 });
        }}
      >
        <i className="bi bi-journal-plus"></i>Add to Recipe
      </button>
    </div>
  );
};

export default IngredientCard;
