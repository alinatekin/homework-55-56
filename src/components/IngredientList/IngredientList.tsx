import type {Ingredient} from "../../types";
import IngredientItem from "../IngredientItem/IngredientItem.tsx";

interface Props {
    ingredients: Ingredient[];
    counts: {name: string, count: number}[];
    onAdd: (name: string) => void;
    onRemove: (name: string) => void;
}

const IngredientList: React.FC<Props> = ({ ingredients, counts, onAdd, onRemove }) => {
    return (
        <div>
            {ingredients.map((ingredient) => {
                const count = counts.find(c => c.name === ingredient.name)?.count || 0;

                return (
                    <IngredientItem
                        key={ingredient.name}
                        item={ingredient}
                        count={count}
                        onAdd={() => onAdd(ingredient.name)}
                        onRemove={() => onRemove(ingredient.name)}
                    />
                );
            })}
        </div>
    );
};

export default IngredientList;

