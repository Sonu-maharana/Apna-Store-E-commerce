
import React, { useContext } from "react";
import { FaStar, FaShoppingCart } from "react-icons/fa";
import { cartContect } from "../../context/CartContextProvider";
import styles from "./womenModuleCss.module.css";
import { Link } from "react-router-dom";

const WomenProduct = () => {

    let { cartHandle, addProduct } = useContext(cartContect);

    const products = [
        {
            id: 1,
            title: "Women's Kurti",
            description: "Beautiful traditional cotton kurti.",
            price: 799,
            oldPrice: 1299,
            rating: 4.5,
            image: "https://images.unsplash.com/photo-1583391733956-6c78276477e4?w=500"
        },
        {
            id: 2,
            title: "Women's Handbag",
            description: "Stylish handbag for everyday use.",
            price: 999,
            oldPrice: 1599,
            rating: 4.3,
            image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500"
        },
        {
            id: 3,
            title: "Women's Shoes",
            description: "Comfortable and fashionable footwear.",
            price: 1199,
            oldPrice: 1999,
            rating: 4.6,
            image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500"
        },
        {
            id: 4,
            title: "Women's Sunglasses",
            description: "Trendy sunglasses with UV protection.",
            price: 599,
            oldPrice: 999,
            rating: 4.2,
            image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
        },
        {
            id: 5,
            title: "Women's Dress",
            description: "Elegant dress for special occasions.",
            price: 1499,
            oldPrice: 2299,
            rating: 4.7,
            image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=500"
        },
        {
            id: 6,
            title: "Women's Watch",
            description: "Elegant wristwatch with a modern design.",
            price: 1299,
            oldPrice: 1999,
            rating: 4.4,
            image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500"
        }
    ];

    return (
        <div>

            <h2 className={styles.heading}>
                Women's Collection
            </h2>

            <div className={styles.container}>

                {products.map((product) => (

                    <div key={product.id} className={styles.card}>

                        <img
                            src={product.image}
                            alt={product.title}
                            className={styles.image}
                        />

                        <div className={styles.details}>

                            <h3 className={styles.title}>
                                {product.title}
                            </h3>

                            <p className={styles.description}>
                                {product.description}
                            </p>

                            <div className={styles.rating}>
                                <FaStar /> {product.rating}
                            </div>

                            <div>

                                <span className={styles.price}>
                                    ₹{product.price}
                                </span>

                                <span className={styles.oldPrice}>
                                    ₹{product.oldPrice}
                                </span>

                            </div>

                            <button
                                className={styles.button}
                                onClick={() => {
                                    cartHandle(product);
                                    addProduct(product);
                                }}
                            >
                                <FaShoppingCart /> Add To Cart
                            </button>

                            <button className={styles.view}>
                                    <Link
                                    to={`/singleProduct/${product.id}`}
                                    state={product}
                                    className={styles.viewCon}
                                >
                                    View Product
                                </Link>
                                </button>

                        </div>

                    </div>

                ))}

            </div>

        </div>
    );
};

export default WomenProduct;
