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

  const addIngredient = (name: string) => {
    setIngredients(prev =>
    prev.map(item =>
    item.name === name
    ? { ...item, count:item.count +1 }
    : item
     )
    );
  };

  return (
    <>
      <div className="app">
      <IngredientList ingredients={INGREDIENTS} onAdd={addIngredient} />
      <Burger ingredients={ingredients} />
      </div>
    </>
  )
};

export default App
