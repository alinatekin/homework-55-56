import "./Burger.css";

interface Props {
    ingredients: {name:string; count:number}[];
    price: number;
}

const Burger: React.FC<Props> = ({ ingredients, price }) => {
    const layers: React.ReactNode[] = [];

    ingredients.forEach(item => {
        for (let i=0; i < item.count; i++) {
            layers.push(
                <div
                key={item.name +i}
                className={item.name}
                ></div>
            );
        }
    });

    return (
        <div>
        <div className="Burger">
            <div className="BreadTop">
                <div className="Seeds1"></div>
                <div className="Seeds2"></div>
            </div>

            {layers.length === 0 ? <p>Please add ingredients!</p> : layers}

            <div className="BreadBottom"></div>
        </div>

            <p className="BurgerPrice">Price: {price}</p>
        </div>
    );
};

export default Burger;