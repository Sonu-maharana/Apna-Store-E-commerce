
import React from "react";
import { Link, Outlet } from "react-router-dom";

import {
    FaShoppingBag,
    FaFacebook,
    FaInstagram,
    FaTwitter,
    FaYoutube,
    FaPhoneAlt,
    FaEnvelope,
    FaMapMarkerAlt,
    FaArrowRight
} from "react-icons/fa";

const Footer = () => {

    // Object CSS
    const styles = {

        footer: {
            background: "#172554",
            color: "#ffffff",
            fontFamily: "Arial, sans-serif",
            marginTop: "50px"
        },

        container: {
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "35px",
            padding: "50px 40px",
            maxWidth: "1250px",
            margin: "auto"
        },

        logo: {
            fontSize: "26px",
            fontWeight: "bold",
            marginBottom: "18px",
            color: "#60a5fa"
        },

        logoIcon: {
            marginRight: "8px"
        },

        description: {
            color: "#cbd5e1",
            fontSize: "14px",
            lineHeight: "1.8",
            maxWidth: "280px"
        },

        heading: {
            fontSize: "19px",
            marginBottom: "20px",
            color: "#ffffff"
        },

        linkList: {
            listStyle: "none",
            padding: 0,
            margin: 0
        },

        linkItem: {
            marginBottom: "14px"
        },

        link: {
            textDecoration: "none",
            color: "#cbd5e1",
            fontSize: "14px"
        },

        contactItem: {
            display: "flex",
            alignItems: "center",
            gap: "12px",
            marginBottom: "17px",
            color: "#cbd5e1",
            fontSize: "14px"
        },

        icon: {
            color: "#60a5fa",
            fontSize: "17px",
            minWidth: "17px"
        },

        socialContainer: {
            display: "flex",
            gap: "15px",
            marginTop: "20px"
        },

        socialIcon: {
            background: "#263b70",
            color: "white",
            width: "38px",
            height: "38px",
            borderRadius: "50%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            fontSize: "17px",
            textDecoration: "none"
        },

        newsletterText: {
            color: "#cbd5e1",
            fontSize: "14px",
            lineHeight: "1.7",
            marginBottom: "15px"
        },

        newsletterForm: {
            display: "flex",
            gap: "5px"
        },

        newsletterInput: {
            width: "100%",
            minWidth: 0,
            padding: "11px",
            border: "none",
            outline: "none",
            borderRadius: "5px",
            fontSize: "13px"
        },

        newsletterButton: {
            background: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "5px",
            padding: "10px 13px",
            cursor: "pointer"
        },

        bottom: {
            borderTop: "1px solid #334155",
            padding: "20px 30px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "15px"
        },

        copyright: {
            color: "#cbd5e1",
            fontSize: "13px"
        },

        bottomLinks: {
            display: "flex",
            gap: "20px",
            flexWrap: "wrap"
        },

        bottomLink: {
            textDecoration: "none",
            color: "#cbd5e1",
            fontSize: "13px"
        }

    };


    return (

        <footer style={styles.footer}>

            <div style={styles.container}>

                {/* Company Information */}
                <div>

                    <h2 style={styles.logo}>
                        <FaShoppingBag style={styles.logoIcon} />
                        APNA MART
                    </h2>

                    <p style={styles.description}>
                        Your trusted online shopping destination.
                        Discover quality products, affordable prices
                        and a wonderful shopping experience with us.
                    </p>


                    {/* Social Media */}
                    <div style={styles.socialContainer}>

                        <a
                            href="https://facebook.com"
                            target="_blank"
                            rel="noreferrer"
                            style={styles.socialIcon}
                            aria-label="Facebook"
                        >
                            <FaFacebook />
                        </a>

                        <a
                            href="https://instagram.com"
                            target="_blank"
                            rel="noreferrer"
                            style={styles.socialIcon}
                            aria-label="Instagram"
                        >
                            <FaInstagram />
                        </a>

                        <a
                            href="https://twitter.com"
                            target="_blank"
                            rel="noreferrer"
                            style={styles.socialIcon}
                            aria-label="Twitter"
                        >
                            <FaTwitter />
                        </a>

                        <a
                            href="https://youtube.com"
                            target="_blank"
                            rel="noreferrer"
                            style={styles.socialIcon}
                            aria-label="YouTube"
                        >
                            <FaYoutube />
                        </a>

                    </div>

                </div>


                {/* Quick Links */}
                <div>

                    <h3 style={styles.heading}>
                        Quick Links
                    </h3>

                    <ul style={styles.linkList}>

                        <li style={styles.linkItem}>
                            <Link to="/" style={styles.link}>
                                Home
                            </Link>
                        </li>

                        <li style={styles.linkItem}>
                            <Link to="/aboutUs" style={styles.link}>
                                About Us
                            </Link>
                        </li>

                        <li style={styles.linkItem}>
                            <Link to="/contactUs" style={styles.link}>
                                Contact Us
                            </Link>
                        </li>

                        <li style={styles.linkItem}>
                            <Link to="/product" style={styles.link}>
                                Products
                            </Link>
                        </li>

                    </ul>

                </div>


                {/* Product Categories */}
                <div>

                    <h3 style={styles.heading}>
                        Our Categories
                    </h3>

                    <ul style={styles.linkList}>

                        <li style={styles.linkItem}>
                            <Link to="/product" style={styles.link}>
                                Women Collection
                            </Link>
                        </li>

                        <li style={styles.linkItem}>
                            <Link to="/product/man" style={styles.link}>
                                Men Collection
                            </Link>
                        </li>

                        <li style={styles.linkItem}>
                            <Link to="/product/kides" style={styles.link}>
                                Kids Collection
                            </Link>
                        </li>

                    </ul>

                </div>


                {/* Contact Information */}
                <div>

                    <h3 style={styles.heading}>
                        Contact Information
                    </h3>

                    <div style={styles.contactItem}>
                        <FaMapMarkerAlt style={styles.icon} />
                        Hyderabad, Telangana, India
                    </div>

                    <div style={styles.contactItem}>
                        <FaPhoneAlt style={styles.icon} />
                        +91 98765 43210
                    </div>

                    <div style={styles.contactItem}>
                        <FaEnvelope style={styles.icon} />
                        support@sonumart.com
                    </div>

                </div>


                {/* Newsletter */}
                <div>

                    <h3 style={styles.heading}>
                        Newsletter
                    </h3>

                    <p style={styles.newsletterText}>
                        Subscribe to receive updates about
                        our latest products and offers.
                    </p>

                    <form
                        style={styles.newsletterForm}
                        onSubmit={(e) => {
                            e.preventDefault();
                            alert("Thank you for subscribing!");
                            e.target.reset();
                        }}
                    >

                        <input
                            type="email"
                            placeholder="Enter your email"
                            style={styles.newsletterInput}
                            required
                        />

                        <button
                            type="submit"
                            style={styles.newsletterButton}
                            aria-label="Subscribe"
                        >
                            <FaArrowRight />
                        </button>

                    </form>

                </div>

            </div>


            {/* Footer Bottom */}
            <div style={styles.bottom}>

                <p style={styles.copyright}>
                    © {new Date().getFullYear()} APNA MART.
                    All Rights Reserved.
                </p>

                <div style={styles.bottomLinks}>

                    <Link to="/footer/privacyPolocy" style={styles.bottomLink}>
                        Privacy Policy
                    </Link>

                    <Link to="" style={styles.bottomLink}>
                        Terms & Conditions
                    </Link>


                </div>

            </div>

        </footer>

    );

};

export default Footer;
