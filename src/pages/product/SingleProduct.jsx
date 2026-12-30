
import React, { useContext } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import { cartContect } from '../../context/CartContextProvider';
import { FaShoppingCart } from 'react-icons/fa';
import styles from './singleProduct.module.css';

const SingleProduct = () => {

    let { id } = useParams();
    let { state } = useLocation();
    let { cartHandle, addProduct } = useContext(cartContect);

    if (!state) {
        return <h2>Product information not available!</h2>;
    }

    return (
        <div className={styles.singleCart}>

            <div className={styles.productCard}>

                <img
                    src={state.image}
                    alt={state.title}
                    className={styles.image}
                />

                <div className={styles.details}>

                    <h2 className={styles.title}>
                        {state.title}
                    </h2>

                    <p className={styles.info}>
                        {state.description}
                    </p>

                    <p className={styles.info}>
                        Rating: ⭐ {state.rating}
                    </p>

                    <h2 className={styles.price}>
                        ₹{state.price}
                    </h2>

                    <button className={styles.button}>
                        Buy Now
                    </button>

                    <button
                        className={styles.button}
                        onClick={() => {
                            cartHandle(state);
                            addProduct(state);
                        }}
                    >
                        <FaShoppingCart /> Add To Cart
                    </button>

                </div>

            </div>

        </div>
    );
};

export default SingleProduct;
