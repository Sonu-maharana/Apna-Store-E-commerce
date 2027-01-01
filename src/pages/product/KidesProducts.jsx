
import React, { useContext } from "react";
import { FaStar, FaShoppingCart } from "react-icons/fa";
import { cartContect } from "../../context/CartContextProvider";
import styles from "./kidesModuleCss.module.css";
import { Link } from "react-router-dom";

const KidesProducts = () => {

    let { cartHandle, addProduct } = useContext(cartContect);

    const products = [
        {
            id: 1,
            title: "Kids T-Shirt",
            description: "Soft and comfortable cotton T-shirt.",
            price: 399,
            oldPrice: 699,
            rating: 4.5,
            image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=500"
        },
        {
            id: 2,
            title: "Kids Shoes",
            description: "Lightweight and comfortable shoes.",
            price: 699,
            oldPrice: 1099,
            rating: 4.3,
            image: "https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=500"
        },
        {
            id: 3,
            title: "Kids Backpack",
            description: "Colorful school backpack for children.",
            price: 599,
            oldPrice: 899,
            rating: 4.6,
            image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
        },
        {
            id: 4,
            title: "Kids Toy",
            description: "Fun and entertaining toy for children.",
            price: 499,
            oldPrice: 799,
            rating: 4.4,
            image: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=500"
        },
        {
            id: 5,
            title: "Kids Fashion Dress",
            description: "Beautiful and comfortable kids outfit.",
            price: 899,
            oldPrice: 1399,
            rating: 4.7,
            image: "https://images.unsplash.com/photo-1503919005314-30d93d07d823?w=500"
        },
        {
            id: 6,
            title: "Kids Cap",
            description: "Stylish cap for outdoor activities.",
            price: 299,
            oldPrice: 499,
            rating: 4.2,
            image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=500"
        }
    ];

    return (
        <div>

            <h2 className={styles.heading}>
                Kids Collection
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

                            {/* <button>
                                <Link to={`/product/kides/updataCartData${product.id}`} state={product}>Edit</Link>
                            </button> */}

                        </div>

                    </div>

                ))}

            </div>

        </div>
    );
};

export default KidesProducts;
