
import React from "react";
import { Link, Outlet } from "react-router-dom";
import { IoMdMan } from "react-icons/io";
import {
    FaShoppingBag,
    FaChild,
    FaStore
} from "react-icons/fa";

import styles from "./products.module.css";

const Products = () => {

    return (

        <div className={styles.main}>

            {/* Hero Section */}
            <section className={styles.hero}>

                <FaStore size={35} />

                <h1 className={styles.title}>
                    Our Products
                </h1>

                <p className={styles.description}>
                    Explore our latest collections
                    for women and kids.
                </p>

            </section>


            {/* Product Navigation */}
            <nav className={styles.navContainer}>

                <Link
                    to="/product"
                    className={styles.navLink}
                >
                    <FaShoppingBag />
                    Women Section
                </Link>


                <Link
                    to="/product/kides"
                    className={styles.navLink}
                >
                    <FaChild />
                    Kids Section
                </Link>


                <Link
                    to="/product/man"
                    className={styles.navLink}
                >
                    <IoMdMan />
                    Men Section
                </Link>

            </nav>


            {/* Child Components */}
            <div className={styles.content}>
                <Outlet />
            </div>

        </div>

    );

};

export default Products;
