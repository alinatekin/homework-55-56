import type {Ingredient} from "./types";
import cheeseImage from '../src/assets/cheese.png';
import meatImage from '../src/assets/meat.png';
import saladImage from '../src/assets/salad.png';
import baconImage from '../src/assets/bcn.png'

export const INGREDIENTS: Ingredient[] = [
    { name: "Cheese", price: 50, image: cheeseImage },
    { name: "Meat", price: 80, image: meatImage },
    { name: "Salad", price: 10, image: saladImage },
    { name: "Bacon", price: 60, image: baconImage },
];
