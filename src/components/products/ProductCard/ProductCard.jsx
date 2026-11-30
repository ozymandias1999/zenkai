import { Link } from "react-router-dom"
import styles from "./ProductCard.module.css"
import { Heart } from "lucide-react"

export default function ProductCard ({product}) {

    return (
        <article className={styles.productCard}>
            <div className={styles.productImage}>
                {product. tag && <div className={styles.productTag}>{product.tag === "new" ? "Nuevo" : product.tag === "offer" ? "Oferta" : ""}</div>}
                <button className={styles.favoriteButton}><Heart size={19} strokeWidth={1.8}/></button>
                <Link to={`/products/${product.id}`} className={styles.productLink}>
                    <img src={product.image} alt={product.name} />
                </Link>
            </div>
            <div className={styles.productInfo}>
                <p className={styles.productCategory}>{product.category}</p>
                <h3 className={styles.productName}>{product.name}</h3>
                { product.originalPrice > product.price && <div className={styles.originalPrice}>
                    <p className={styles.productOriginalPrice} >{product.originalPrice > product.price ? `S/ ${product.originalPrice}` : null}</p>
                    <p className={styles.discount} >{product.originalPrice> product.price ? ` ${Math.round((1-product.price / product.originalPrice)*100)}% OFF`: null }</p>
                </div>}
                <div className={styles.productPrice}>
                    S/ {product.price.toFixed(2)}
                </div>
                <p className={styles.productStatus}>{product.status === "available" ? "Disponible" : product.status === "pre-order" ? "Pre-Venta" : "Agotado"}</p>
                <button className={styles.addToCartButton} type="button" disabled={product.status === "sold-out"}>
                    {product.status === "sold-out" ? "Agotado" : "Añadir al carrito"}
                </button>
            </div>
        </article>
    )
}