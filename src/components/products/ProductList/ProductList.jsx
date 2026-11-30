import ProductCard from "../ProductCard/ProductCard";
import styles from "./ProductList.module.css"

export default function ProductList ({products}) {
    return (
        <div className={styles.productList}>
        {products.map((product=>(<ProductCard product={product} key={product}/>)))}
        </div>
    )
}