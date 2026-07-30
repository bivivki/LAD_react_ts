import { useState, useEffect } from "react";
import ProductList from "./components/ProductList/ProductList";
//import {products} from "./mocks/products"

const getProducts = 'https://mocki.io/v1/9b1c831f-af3d-473b-b75e-05b2d5c6369b';

const App = () => {
    const [isProductListVisible, setIsProductListVisible] = useState(false);
    const [products, setProducts] = useState([]);
    const [count,setCount] = useState(0)

    
     

    const handleToggleProductList = () => {
        setIsProductListVisible((currentValue)=>!currentValue)
        setCount(count+1);
    };
        
        useEffect(() => {
            fetch(getProducts)
                .then(response => response.json())
                .then(data => {
                    setProducts(data); // <--- ВОТ ТУТ МЫ "ПОДКИДЫВАЕМ" ДАННЫЕ!
                });
        }, []);

    return (
    <div>
        <h1>Hello, Chirik!</h1>
        <button type="button" onClick={handleToggleProductList}>
                {isProductListVisible ? '🤭 Спрятать' : '🤪 Развернуть'}
        </button>
        <p>Передернул {count} раз</p>    
        {isProductListVisible && <ProductList products={products} />}
    </div>
    );
};

export default App;

// Success! Your API is available at https://mocki.io/v1/9b1c831f-af3d-473b-b75e-05b2d5c6369b