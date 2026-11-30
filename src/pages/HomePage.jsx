import Hero from "../components/home/Hero/Hero"
import products from "../data/products"
import ProductSection from "../components/home/ProductSection/ProductSection"


export default function HomePage() {
    return (
        <main>
            <Hero/>
            <ProductSection products={products}/>
        </main>
    )
}