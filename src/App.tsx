import './App.css'
import {useState} from "react";
import IngredientList from "./components/IngredientList/IngredientList.tsx";
import {INGREDIENTS} from "./globalConstants.ts";
import Burger from "./components/Burger/Burger.tsx";

const App = () => {
  const [ingredients, setIngredients] = useState([
    { name: "Cheese", count: 0 },
    { name: "Meat", count: 0 },
    { name: "Salad", count: 0 },
    { name: "Bacon", count: 0 },
  ]);

  const BASE_PRICE = 30;

  const totalPrice = ingredients.reduce((acc, item) => {
    const ingredientData = INGREDIENTS.find(i => i.name === item.name);
    return acc + item.count * (ingredientData?.price || 0);
  }, BASE_PRICE);

  const addIngredient = (name: string) => {
      setIngredients(prev =>
          prev.map(item =>
              item.name === name
                  ? {...item, count: item.count + 1}
                  : item
          )
      );
  };

    const removeIngredient = (name: string) => {
        setIngredients(prev =>
            prev.map(item =>
                item.name === name && item.count > 0
                    ? {...item, count: item.count - 1}
                    : item
            )
        );
    };

    const resetIngredients = () => {
        setIngredients(prev =>
        prev.map(item => ({ ...item, count: 0 }))
        );
    };

  return (
    <>
      <div className="app">
          <div>
      <IngredientList ingredients={INGREDIENTS} counts={ingredients} onAdd={addIngredient} onRemove={removeIngredient} />
      <button className="reset-btn" onClick={resetIngredients}>
          Remove all ingredients
      </button>
          </div>
          <Burger ingredients={ingredients} price={totalPrice} />
      </div>
    </>
  )
};

export default App
