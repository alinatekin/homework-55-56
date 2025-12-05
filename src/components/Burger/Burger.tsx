import "./Burger.css";

interface Props {
    ingredients: {name:string; count:number}[];
}

const Burger: React.FC<Props> = ({ ingredients }) => {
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
        <div className="Burger">
            <div className="BreadTop">
                <div className="Seeds1"></div>
                <div className="Seeds2"></div>
            </div>

            {layers.length === 0 ? <p>Please add ingredients!</p> : layers}

            <div className="BreadBottom"></div>
        </div>
    );
};

export default Burger;