
import React from "react";
import {
    FaShoppingBag,
    FaShippingFast,
    FaHeadset,
    FaShieldAlt,
    FaUsers,
    FaStar
} from "react-icons/fa";

import styles from "./aboutUs.module.css";

const AboutUs = () => {

    return (

        <div className={styles.main}>

            {/* Hero Section */}
            <section className={styles.hero}>

                <h1 className={styles.heroTitle}>
                    About SONU MART
                </h1>

                <p className={styles.heroText}>
                    Your trusted online shopping destination.
                    We believe in providing quality products,
                    affordable prices and a wonderful shopping
                    experience for everyone.
                </p>

            </section>


            {/* Who We Are */}
            <section className={styles.section}>

                <h2 className={styles.sectionTitle}>
                    Who We Are
                </h2>

                <p className={styles.description}>
                    SONU MART is an online shopping platform
                    designed to make shopping easier, faster
                    and more convenient. We offer a wide range
                    of products including electronics, fashion,
                    accessories and more.

                    Our goal is to connect customers with
                    quality products at affordable prices
                    while providing a secure and reliable
                    shopping experience.
                </p>

            </section>


            {/* Mission and Vision */}
            <section className={styles.section}>

                <h2 className={styles.sectionTitle}>
                    Our Mission & Vision
                </h2>

                <div className={styles.cardsContainer}>

                    <div className={styles.card}>

                        <FaShoppingBag className={styles.icon} />

                        <h3 className={styles.cardTitle}>
                            Our Mission
                        </h3>

                        <p className={styles.cardText}>
                            To provide high-quality products
                            at affordable prices and make
                            online shopping simple for everyone.
                        </p>

                    </div>


                    <div className={styles.card}>

                        <FaStar className={styles.icon} />

                        <h3 className={styles.cardTitle}>
                            Our Vision
                        </h3>

                        <p className={styles.cardText}>
                            To become a trusted shopping
                            destination by delivering excellent
                            products and customer satisfaction.
                        </p>

                    </div>

                </div>

            </section>


            {/* Why Choose Us */}
            <section className={styles.section}>

                <h2 className={styles.sectionTitle}>
                    Why Choose Us?
                </h2>

                <div className={styles.cardsContainer}>

                    <div className={styles.card}>

                        <FaShieldAlt className={styles.icon} />

                        <h3 className={styles.cardTitle}>
                            Secure Shopping
                        </h3>

                        <p className={styles.cardText}>
                            We focus on providing a safe
                            and secure shopping experience.
                        </p>

                    </div>


                    <div className={styles.card}>

                        <FaShippingFast className={styles.icon} />

                        <h3 className={styles.cardTitle}>
                            Fast Delivery
                        </h3>

                        <p className={styles.cardText}>
                            We aim to deliver your favourite
                            products as quickly as possible.
                        </p>

                    </div>


                    <div className={styles.card}>

                        <FaHeadset className={styles.icon} />

                        <h3 className={styles.cardTitle}>
                            Customer Support
                        </h3>

                        <p className={styles.cardText}>
                            Our goal is to provide helpful
                            support whenever customers need it.
                        </p>

                    </div>


                    <div className={styles.card}>

                        <FaUsers className={styles.icon} />

                        <h3 className={styles.cardTitle}>
                            Customer First
                        </h3>

                        <p className={styles.cardText}>
                            Customer satisfaction is always
                            our top priority.
                        </p>

                    </div>

                </div>

            </section>


            {/* Statistics */}
            <section className={styles.statsContainer}>

                <div>
                    <h2 className={styles.statNumber}>500+</h2>
                    <p className={styles.statLabel}>Products</p>
                </div>

                <div>
                    <h2 className={styles.statNumber}>1000+</h2>
                    <p className={styles.statLabel}>Happy Customers</p>
                </div>

                <div>
                    <h2 className={styles.statNumber}>50+</h2>
                    <p className={styles.statLabel}>Product Categories</p>
                </div>

                <div>
                    <h2 className={styles.statNumber}>24/7</h2>
                    <p className={styles.statLabel}>Customer Support</p>
                </div>

            </section>


            {/* Contact Section */}
            <section className={styles.contact}>

                <h2 className={styles.sectionTitle}>
                    Have Questions?
                </h2>

                <p className={styles.description}>
                    We are always happy to hear from you.
                    Contact our team if you need any help.
                </p>

                <button
                    className={styles.contactButton}
                    onClick={() => window.location.href = "/contactUs"}
                >
                    Contact Us
                </button>

            </section>

        </div>

    );

};

export default AboutUs;
