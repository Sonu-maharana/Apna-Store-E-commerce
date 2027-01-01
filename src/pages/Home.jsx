
import React, { useContext, useState } from "react";
import { FaShoppingCart, FaStar, FaSearch } from "react-icons/fa";
import { cartContect } from "../context/CartContextProvider";
import { Link } from "react-router-dom";
import styles from "./Home.module.css";

const Home = () => {

    let { cartHandle, addProduct } = useContext(cartContect);

    // Product Data
    const products = [
        {
            id: 1,
            title: "Wireless Headphones",
            category: "Electronics",
            description: "Premium wireless headphones with clear sound and deep bass.",
            price: 2499,
            oldPrice: 3999,
            rating: 4.5,
            reviews: 120,
            image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
        },
        {
            id: 2,
            title: "Smart Watch",
            category: "Electronics",
            description: "Smart watch with fitness tracking and heart rate monitoring.",
            price: 1999,
            oldPrice: 2999,
            rating: 4.2,
            reviews: 95,
            image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
        },
        {
            id: 3,
            title: "Running Shoes",
            category: "Fashion",
            description: "Comfortable running shoes suitable for everyday activities.",
            price: 1499,
            oldPrice: 2499,
            rating: 4.7,
            reviews: 210,
            image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
        },
        {
            id: 4,
            title: "Men's T-Shirt",
            category: "Fashion",
            description: "Stylish cotton T-shirt with a comfortable regular fit.",
            price: 599,
            oldPrice: 999,
            rating: 4.1,
            reviews: 80,
            image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
        },
        {
            id: 5,
            title: "Camera",
            category: "Electronics",
            description: "Capture beautiful moments with this professional camera.",
            price: 25999,
            oldPrice: 32999,
            rating: 4.8,
            reviews: 150,
            image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500"
        },
        {
            id: 6,
            title: "Travel Backpack",
            category: "Accessories",
            description: "Spacious backpack for travel, college and daily use.",
            price: 899,
            oldPrice: 1499,
            rating: 4.3,
            reviews: 65,
            image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
        },
        {
            id: 7,
            title: "Sunglasses",
            category: "Accessories",
            description: "Trendy sunglasses with UV protection.",
            price: 799,
            oldPrice: 1299,
            rating: 4.4,
            reviews: 72,
            image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
        },
        {
            id: 8,
            title: "Laptop",
            category: "Electronics",
            description: "High-performance laptop for work, study and entertainment.",
            price: 54999,
            oldPrice: 64999,
            rating: 4.6,
            reviews: 180,
            image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500"
        },
        {
            id: 9,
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
            id: 10,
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
            id: 11,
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
            id: 12,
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
            id: 13,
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
            id: 14,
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
            id: 15,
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
            id: 16,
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

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");

    // Search and Filter
    const filteredProducts = products.filter((product) => {

        const matchSearch = product.title
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchCategory =
            category === "All" || product.category === category;

        return matchSearch && matchCategory;
    });

    return (
        <div>
            <h1 className={styles.heading}>
                Welcome To Our Shopping Store
            </h1>

            {/* Search and Filter */}
            <div className={styles.filterSection}>

                <input
                    type="text"
                    placeholder="Search products..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className={styles.search}
                />

                <FaSearch />

                <select
                    className={styles.select}
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                >
                    <option value="All">All Categories</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Fashion">Fashion</option>
                    <option value="Accessories">Accessories</option>
                </select>

            </div>

            {/* Products */}
            <div className={styles.productContainer}>

                {filteredProducts.map((product) => (

                    <div className={styles.card} key={product.id}>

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
                                ({product.reviews} Reviews)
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

            {filteredProducts.length === 0 && (
                <h3 className={styles.noProducts}>
                    No Products Found!
                </h3>
            )}

        </div>
    );
};

export default Home;
