import ProductList from "../../products/ProductList/ProductList";
import { Link } from "react-router-dom";
import styles from "./ProductSection.module.css"

export default function ProductSection ({products}) {
    return (
        <section className={styles.productSection}>
        <div className={styles.productSectionHeader}>
            <div className={styles.productSectionHeading}>
            <h2 className={styles.productSectionTitle }>Productos Destacados</h2>
            <p className={styles.productSectionDescription}>Descubre nuestra selección de productos destacados.</p>
            </div>
            <Link className={styles.viewAllLink} to={"/products"}>Ver Todos →</Link>
        </div>
        <ProductList products={products}/>
        </section>
    )
}