import type {Ingredient} from "../../types";
import "./IngredientItem.css";

interface Props {
    item: Ingredient;
    count: number;
    onAdd: () => void;
    onRemove: () => void;
}

const IngredientItem: React.FC<Props> = ({ item, count, onAdd, onRemove}) => {
    return (
        <div className="ingredient-item">
            <img src={item.image} alt="item.name" className="ingredient-image" />
            <div className="ingredient-info">
                <p>{item.name}</p>
                <p>Price: {item.price}</p>
            </div>

            <p>x{count}</p>
            <button onClick={onAdd}>+</button>
            <button className="remove-btn" onClick={onRemove}>-</button>
        </div>
    );
};

export default IngredientItem;