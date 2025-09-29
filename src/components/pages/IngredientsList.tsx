import IngredientCard from "../components/IngredientCard.tsx";
import type { AvailableIngredient, IngredientItem } from "../../types.ts";

interface Props {
  ingredients: AvailableIngredient[];
  currentIngredients: IngredientItem[];
  onAddIngredient: (ingredientItem: IngredientItem) => void;
  onRemoveIngredient: (id: number) => void;
  onDecrementIngredient: (id: number) => void;
  onSave: (name: string, ingredients: IngredientItem[]) => void;
  name: string;
  setName: (name: string) => void;
  onClear: () => void;
  searchKey: string;
  setSearchKey: (searchKey: string) => void;
}

const IngredientsList = ({
  ingredients,
  currentIngredients,
  onAddIngredient,
  onRemoveIngredient,
  onDecrementIngredient,
  onSave,
  name,
  setName,
  onClear,
  searchKey,
  setSearchKey,
}: Props) => {
  const ingredientCards = ingredients.map((ingredient) => {
    return (
      <IngredientCard
        key={ingredient.id}
        ingredient={ingredient}
        onAddIngredient={onAddIngredient}
      />
    );
  });

  const currentIngredientsCards = currentIngredients.map((ingredient) => {
    return (
      <div className="current-ingredient-card d-flex justify-content-between border-bottom align-items-center gap-2 w-100">
        <div className="w-100 current-ingredient-card-details d-flex align-items-center gap-2">
          <img
            src={ingredient.ingredient.image}
            alt={ingredient.ingredient.name}
            className="rounded"
          />
          <p>{ingredient.ingredient.name}</p>
        </div>

        <div className="crud-btns d-flex gap-2 align-items-center">
          <p>x{ingredient.quantity}</p>

          <button
            className="btn btn-primary px-2 py-1"
            onClick={() => {
              onAddIngredient({
                ingredient: ingredient.ingredient,
                quantity: 1,
              });
            }}
          >
            <i className="bi bi-plus"></i>
          </button>

          <button
            className="btn btn-warning px-2 py-1"
            onClick={() => {
              onDecrementIngredient(ingredient.ingredient.id);
            }}
          >
            <i className="bi bi-dash"></i>
          </button>

          <button
            className="btn btn-danger px-2 py-1"
            onClick={() => {
              onRemoveIngredient(ingredient.ingredient.id);
            }}
          >
            <i className="bi bi-trash"></i>
          </button>
        </div>
      </div>
    );
  });

  return (
    <div id="ingredients" className="w-100 flex-grow-1 d-flex gap-4">
      <div id="ingredients-tab" className="w-100 d-flex flex-column gap-2">
        <div id="controls" className="sticky-top d-flex gap-2">
          <input
            type="text"
            className="form-control w-100 p-2"
            placeholder="Search Ingredients..."
            value={searchKey}
            onChange={(e) => {
              setSearchKey(e.target.value);
            }}
          />
        </div>

        <div
          id="ingredients-list"
          className="w-100 d-flex flex-wrap border rounded p-2 justify-content-center gap-3"
        >
          {ingredientCards}
        </div>
      </div>

      <div
        id="recipe-tab"
        className="sticky-top p-2 d-flex flex-column border border-2 rounded"
      >
        <div id="recipe-form" className="flex-grow-1 d-flex flex-column gap-2">
          <div className="d-flex flex-column gap-2">
            <label htmlFor="recipe-name">Recipe Title</label>
            <input
              id="recipe-name"
              required
              type="text"
              placeholder="e.g. Roast Chicken"
              className="form-control p-2"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
              }}
            />

            {currentIngredients.length >= 2 && (
              <div className="w-100 d-flex gap-2" id="save-clear">
                <button
                  className="btn btn-success d-flex align-items-center justify-content-center p-2 gap-2"
                  onClick={() => {
                    onSave(name, currentIngredients);
                  }}
                >
                  <i className="bi bi-bookmark"></i>Save Recipe
                </button>

                <button
                  className="btn btn-outline-secondary d-flex align-items-center justify-content-center p-2 gap-2"
                  onClick={onClear}
                >
                  <i className="bi bi-x-circle"></i>Clear Recipe
                </button>
              </div>
            )}
          </div>

          <div className="d-flex flex-column w-100 gap-2">
            <p>Ingredients</p>
            <div
              id="form-ingredients"
              className="d-flex w-100 flex-column gap-2"
            >
              {currentIngredientsCards}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IngredientsList;
