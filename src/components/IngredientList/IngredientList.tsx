import type {Ingredient} from "../../types";
import IngredientItem from "../IngredientItem/IngredientItem.tsx";

interface Props {
    ingredients: Ingredient[];
    onAdd: (name: string) => void;
    onRemove: (name: string) => void;
}

const IngredientList: React.FC<Props> = ({ ingredients, onAdd, onRemove }) => {
    return (
        <div>
            {ingredients.map((ingredient) => (
                <IngredientItem
                key={ingredient.name}
                item={ingredient}
                onAdd={() => onAdd(ingredient.name)}
                onRemove={() => onRemove(ingredient.name)}
                />
            ))}
        </div>
    );
};

export default IngredientList;

