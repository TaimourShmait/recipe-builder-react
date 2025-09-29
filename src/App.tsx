import { useState } from "react";
import type { AvailableIngredient, IngredientItem, Recipe } from "./types.ts";
import RecipeBook from "./components/pages/RecipeBook.tsx";
import IngredientsList from "./components/pages/IngredientsList.tsx";

const availableIngredients: AvailableIngredient[] = [
  {
    id: 1,
    name: "Chicken Breast",
    image:
      "https://images.pexels.com/photos/6107730/pexels-photo-6107730.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    id: 2,
    name: "Ground Beef",
    image:
      "https://images.pexels.com/photos/4106484/pexels-photo-4106484.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    id: 3,
    name: "Salmon Fillet",
    image:
      "https://images.pexels.com/photos/357743/pexels-photo-357743.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    id: 4,
    name: "Shrimp",
    image:
      "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    id: 5,
    name: "Eggs",
    image:
      "https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    id: 6,
    name: "Milk",
    image:
      "https://images.pexels.com/photos/416612/pexels-photo-416612.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    id: 7,
    name: "Butter",
    image:
      "https://images.pexels.com/photos/265506/pexels-photo-265506.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    id: 8,
    name: "Cheddar Cheese",
    image:
      "https://images.pexels.com/photos/257923/pexels-photo-257923.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    id: 9,
    name: "Mozzarella",
    image:
      "https://images.pexels.com/photos/5938/food-cheese-pizza-italian.jpg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    id: 10,
    name: "Tomatoes",
    image:
      "https://images.pexels.com/photos/1059900/pexels-photo-1059900.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    id: 11,
    name: "Cucumbers",
    image:
      "https://images.pexels.com/photos/4144256/pexels-photo-4144256.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    id: 12,
    name: "Bell Peppers",
    image:
      "https://images.pexels.com/photos/616403/pexels-photo-616403.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    id: 13,
    name: "Onions",
    image:
      "https://images.pexels.com/photos/280312/pexels-photo-280312.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    id: 14,
    name: "Garlic",
    image:
      "https://images.pexels.com/photos/53610/pexels-photo-53610.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    id: 15,
    name: "Potatoes",
    image:
      "https://images.pexels.com/photos/533325/pexels-photo-533325.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    id: 16,
    name: "Carrots",
    image:
      "https://images.pexels.com/photos/414270/pexels-photo-414270.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    id: 17,
    name: "Broccoli",
    image:
      "https://images.pexels.com/photos/5938/broccoli-gardening-vegetables-garden.jpg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    id: 18,
    name: "Spinach",
    image:
      "https://images.pexels.com/photos/5865/food-vegetables-healthy-lunch.jpg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    id: 19,
    name: "Rice",
    image:
      "https://images.pexels.com/photos/357573/pexels-photo-357573.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    id: 20,
    name: "Pasta",
    image:
      "https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    id: 21,
    name: "Bread",
    image:
      "https://images.pexels.com/photos/416471/pexels-photo-416471.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    id: 22,
    name: "Flour",
    image:
      "https://images.pexels.com/photos/1128672/pexels-photo-1128672.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    id: 23,
    name: "Sugar",
    image:
      "https://images.pexels.com/photos/65029/sugar-sweet-dessert-ice-65029.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    id: 24,
    name: "Salt",
    image:
      "https://images.pexels.com/photos/8442/salt-water-salt-and-pepper.jpg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    id: 25,
    name: "Black Pepper",
    image:
      "https://images.pexels.com/photos/61683/pepper-black-pepper-spice.jpg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    id: 26,
    name: "Olive Oil",
    image:
      "https://images.pexels.com/photos/8390/olive-oil-food-healthy.jpg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    id: 27,
    name: "Soy Sauce",
    image:
      "https://images.pexels.com/photos/5938/food-wood-table-seasoning.jpg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    id: 28,
    name: "Honey",
    image:
      "https://images.pexels.com/photos/208690/pexels-photo-208690.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    id: 29,
    name: "Lemon",
    image:
      "https://images.pexels.com/photos/5938/food-wood-table-seasoning.jpg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    id: 30,
    name: "Basil",
    image:
      "https://images.pexels.com/photos/18416366/pexels-photo-18416366.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
];

const App = () => {
  const [currentPage, setCurrentPage] = useState("ingredientslist");

  const [currentIngredients, setCurrentIngredients] = useState<
    IngredientItem[]
  >([]);

  const [recipes, setRecipes] = useState<Recipe[]>([]);

  const [name, setName] = useState("");

  const [searchKey, setSearchKey] = useState("");

  const filteredAvailableIngredients = availableIngredients.filter(
    (ingredient) =>
      ingredient.name.toLowerCase().includes(searchKey.toLowerCase())
  );

  const addIngredient = (ingredientItem: IngredientItem) => {
    setCurrentIngredients((prev) => {
      const exists = prev.find(
        (item) => item.ingredient.id === ingredientItem.ingredient.id
      );
      if (exists) {
        return prev.map((item) =>
          item.ingredient.id === ingredientItem.ingredient.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prev, ingredientItem];
    });
  };

  const removeIngredient = (id: number) => {
    setCurrentIngredients((prev) => {
      return prev.filter((item) => item.ingredient.id !== id);
    });
  };

  const decrementIngredient = (id: number) => {
    setCurrentIngredients((prev) => {
      return prev
        .map((item) =>
          item.ingredient.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0);
    });
  };

  const saveRecipe = (name: string, ingredients: IngredientItem[]) => {
    if (name === "") {
      alert("Please enter a recipe name");
      return;
    }

    const newRecipe = {
      id: crypto.randomUUID(),
      name: name,
      ingredients: ingredients,
    };

    setRecipes((prev) => [...prev, newRecipe]);
    setCurrentIngredients([]);
    setName("");
    setCurrentPage("recipebook");
  };

  const deleteRecipe = (id: string) => {
    if (confirm("Are you sure you want to delete this recipe?")) {
      setRecipes((prev) => {
        return prev.filter((recipe) => recipe.id !== id);
      });
    }
  };

  const clearRecipe = () => {
    setCurrentIngredients([]);
  };

  return (
    <>
      <header className="d-flex p-2 justify-content-between align-items-center">
        <p className="d-flex gap-2 align-items-center">
          <i className="bi bi-egg-fried"></i>Recipe Keeper
        </p>
        <div className="d-flex gap-2 nav-btns">
          <button
            className="btn btn-warning p-1"
            onClick={() => setCurrentPage("ingredientslist")}
          >
            <i className="bi bi-cart4"></i> Ingredients
          </button>
          <button
            className="btn btn-outline-success p-1"
            onClick={() => setCurrentPage("recipebook")}
          >
            <i className="bi bi-journal-richtext"></i> My Recipes (
            {recipes.length})
          </button>
        </div>
      </header>

      <main className="flex-grow-1 p-2">
        {currentPage === "ingredientslist" ? (
          <IngredientsList
            ingredients={filteredAvailableIngredients}
            currentIngredients={currentIngredients}
            onAddIngredient={addIngredient}
            onDecrementIngredient={decrementIngredient}
            onRemoveIngredient={removeIngredient}
            onSave={saveRecipe}
            name={name}
            setName={setName}
            onClear={clearRecipe}
            searchKey={searchKey}
            setSearchKey={setSearchKey}
          />
        ) : (
          <RecipeBook recipes={recipes} onDelete={deleteRecipe} />
        )}
      </main>

      <footer className="d-flex p-2 flex-column align-items-center gap-2">
        <div className="d-flex gap-2">
          <button
            className="btn btn-dark p-1"
            onClick={() => setCurrentPage("ingredientslist")}
          >
            <i className="bi bi-cart4"></i> Ingredients
          </button>
          <button
            className="btn btn-dark p-1"
            onClick={() => setCurrentPage("recipebook")}
          >
            <i className="bi bi-journal-richtext"></i> My Recipes
          </button>
        </div>

        <p>React Practice - September 2025</p>
      </footer>
    </>
  );
};

export default App;
