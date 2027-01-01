
import React, { useContext } from "react";
import { FaStar, FaShoppingCart } from "react-icons/fa";
import { cartContect } from "../../context/CartContextProvider";
import styles from "./manModuleCss.module.css";
import { Link } from "react-router-dom";

const MansProducts = () => {

    let { cartHandle, addProduct } = useContext(cartContect);

    // Men's Product Data
    const products = [

        {
            id: 1,
            title: "Men's Casual Shirt",
            category: "Clothing",
            description: "Premium cotton casual shirt for everyday comfort.",
            price: 899,
            oldPrice: 1499,
            rating: 4.5,
            reviews: 120,
            image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500"
        },

        {
            id: 2,
            title: "Men's T-Shirt",
            category: "Clothing",
            description: "Stylish and comfortable cotton printed T-shirt.",
            price: 499,
            oldPrice: 899,
            rating: 4.3,
            reviews: 95,
            image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
        },

        {
            id: 3,
            title: "Men's Sneakers",
            category: "Footwear",
            description: "Trendy sneakers designed for daily activities.",
            price: 1499,
            oldPrice: 2499,
            rating: 4.7,
            reviews: 210,
            image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
        },

        {
            id: 4,
            title: "Men's Wrist Watch",
            category: "Accessories",
            description: "Elegant wristwatch with a modern premium design.",
            price: 1999,
            oldPrice: 2999,
            rating: 4.6,
            reviews: 150,
            image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500"
        },

        {
            id: 5,
            title: "Men's Sunglasses",
            category: "Accessories",
            description: "Fashionable sunglasses with UV protection.",
            price: 699,
            oldPrice: 1199,
            rating: 4.2,
            reviews: 80,
            image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
        },

        {
            id: 6,
            title: "Men's Backpack",
            category: "Accessories",
            description: "Spacious backpack for office, college and travel.",
            price: 999,
            oldPrice: 1599,
            rating: 4.4,
            reviews: 110,
            image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
        },

        {
            id: 7,
            title: "Men's Denim Jeans",
            category: "Clothing",
            description: "Comfortable slim-fit denim jeans for men.",
            price: 1199,
            oldPrice: 1899,
            rating: 4.5,
            reviews: 175,
            image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500"
        },

        {
            id: 8,
            title: "Men's Formal Shoes",
            category: "Footwear",
            description: "Classic formal shoes suitable for office and events.",
            price: 1799,
            oldPrice: 2799,
            rating: 4.6,
            reviews: 130,
            image: "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=500"
        }

    ];

    return (

        <div>

            {/* Heading */}

            <h2 className={styles.heading}>
                Men's Collection
            </h2>

            <p className={styles.subtitle}>
                Discover the latest fashion and accessories for men.
            </p>

            {/* Product Cards */}

            <div className={styles.container}>

                {products.map((product) => (

                    <div
                        key={product.id}
                        className={styles.card}
                    >

                        <img
                            src={product.image}
                            alt={product.title}
                            className={styles.image}
                        />

                        <div className={styles.details}>

                            <span className={styles.category}>
                                {product.category}
                            </span>

                            <h3 className={styles.title}>
                                {product.title}
                            </h3>

                            <p className={styles.description}>
                                {product.description}
                            </p>

                            <div className={styles.rating}>
                                <FaStar />
                                {" "}{product.rating}
                                {" "}({product.reviews} Reviews)
                            </div>

                            <div>

                                <span className={styles.price}>
                                    ₹{product.price.toLocaleString("en-IN")}
                                </span>

                                <span className={styles.oldPrice}>
                                    ₹{product.oldPrice.toLocaleString("en-IN")}
                                </span>

                            </div>

                            <button
                                className={styles.button}
                                onClick={() => {
                                    cartHandle(product);
                                    addProduct(product);
                                }}
                            >

                                <FaShoppingCart />
                                {" "}Add To Cart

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

export default MansProducts;
