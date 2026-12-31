
import React, { useContext, useEffect, useState } from "react";
import { cartContect } from "../../context/CartContextProvider";

import {
    FaShoppingCart,
    FaTrash,
    FaTag
} from "react-icons/fa";

import { Link, Outlet } from "react-router-dom";

import styles from "./cartDisplay.module.css";

const CartDisplay = () => {

    const [payNow, setPayNow] = useState(false);

    const { cartData, filterCart, totalAmount, fetchProduct, deleteProduct } = useContext(cartContect);


    useEffect(()=>{
        fetchProduct();
    },[])

    return (
        <div className={styles.container}>

            <h2 className={styles.heading}>
                <FaShoppingCart /> My Shopping Cart
            </h2>

            <p className={styles.subHeading}>
                You have {cartData.length} items in your cart.
            </p>

            {cartData.length === 0 ? (

                <div className={styles.emptyCart}>
                    <FaShoppingCart className={styles.emptyIcon} />
                    <h2>Your Cart is Empty!</h2>
                    <p>Looks like you haven't added any products yet.</p>
                </div>

            ) : (

                <div className={styles.cartList}>

                    {cartData.map((product, index) => (

                        <div
                            className={styles.productCard}
                            key={product.id ?? index}
                        >

                            {/* Product Image */}
                            <div className={styles.imageContainer}>
                                <img
                                    src={product.image}
                                    alt={product.title}
                                    className={styles.productImage}
                                />
                            </div>

                            {/* Product Details */}
                            <div className={styles.productDetails}>

                                <h3 className={styles.productTitle}>
                                    {product.title}
                                </h3>

                                <p className={styles.description}>
                                    {product.description}
                                </p>

                                <div className={styles.priceContainer}>
                                    <FaTag className={styles.tagIcon} />

                                    <span className={styles.price}>
                                        ₹{product.price}
                                    </span>
                                </div>

                                <p className={styles.stock}>
                                    <span className={styles.stockDot}></span>
                                    In Stock
                                </p>

                            </div>

                            {/* Remove Button */}
                            <div className={styles.actionContainer}>
                                <button
                                    className={styles.removeBtn}
                                    onClick={() =>{ filterCart(product), deleteProduct(product.id)}}
                                >
                                    <FaTrash /> Remove
                                </button>
                            </div>

                        </div>
                    ))}

                </div>

            )}

            {/* Payment Section */}
            <div className={styles.paymentContainer}>

                <div className={styles.amount}>
                    Total Amount: ₹{totalAmount}
                </div>

                <div>
                    <Link
                        className={styles.payButton}
                        to="/node_modulescart/display/payment"
                    >
                        Proceed To Pay
                    </Link>

                    <Outlet />
                </div>

            </div>

        </div>
    );
};

export default CartDisplay;
