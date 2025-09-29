import type { Recipe } from "../../types.ts";

interface Props {
  recipe: Recipe;
  onDelete: (id: string) => void;
}

const RecipeCard = ({ recipe, onDelete }: Props) => {
  return (
    <div className="recipe-card border rounded p-3 mb-3">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="mb-0">{recipe.name}</h4>
        <button
          className="btn btn-danger px-2 py-1"
          onClick={() => onDelete(recipe.id)}
        >
          <i className="bi bi-trash"></i>
        </button>
      </div>
      <div className="d-flex flex-wrap gap-2">
        {recipe.ingredients.map((item) => (
          <div key={item.ingredient.id} className="text-center">
            <img
              src={item.ingredient.image}
              alt={item.ingredient.name}
              className="recipe-ingredient-img rounded"
            />
            <p className="mb-0 mt-1" style={{ fontSize: "0.85rem" }}>
              {item.ingredient.name}
            </p>
            <small className="text-muted">x{item.quantity}</small>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecipeCard;
