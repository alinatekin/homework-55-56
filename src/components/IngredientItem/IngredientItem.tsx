import type {Ingredient} from "../../types";

interface Props {
    item: Ingredient;
    onAdd: () => void;
}

const IngredientItem: React.FC<Props> = ({ item, onAdd}) => {
    return (
        <div className="ingredient-item">
            <img src={item.image} alt="item.name" className="ingredient-image" />
            <div className="ingredient-info">
                <p>{item.name}</p>
                <p>Price: {item.price}</p>
            </div>
            <button onClick={onAdd}>+</button>
        </div>
    );
};

export default IngredientItem;