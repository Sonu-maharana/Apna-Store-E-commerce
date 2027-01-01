
import React, { useContext, useState } from "react";

import {
    FaMapMarkerAlt,
    FaPhoneAlt,
    FaEnvelope,
    FaClock,
    FaPaperPlane
} from "react-icons/fa";

import styles from "./contactUs.module.css";
import { cartContect } from "../context/CartContextProvider";

const ContactUs = () => {
    
    //calling context
    let {addUserMessage} = useContext(cartContect);

    // State Management
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: ""
    });

    const [success, setSuccess] = useState(false);


    // Handle Input Changes
    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });

        setSuccess(false);
    };


    // Handle Form Submit
    const handleSubmit = (e) => {

        e.preventDefault();

        console.log("Contact Form Data:", formData);

        setSuccess(true);

        setFormData({
            name: "",
            email: "",
            phone: "",
            subject: "",
            message: ""
        });
        addUserMessage(formData)
    };


    // Reset Form
    const handleReset = () => {

        setFormData({
            name: "",
            email: "",
            phone: "",
            subject: "",
            message: ""
        });

        setSuccess(false);
    };


    return (

        <div className={styles.main}>

            {/* Hero Section */}
            <section className={styles.hero}>

                <h1 className={styles.heroTitle}>
                    Contact Us
                </h1>

                <p className={styles.heroText}>
                    Have questions or need assistance?
                    We are always here to help you.
                </p>

            </section>


            {/* Main Container */}
            <div className={styles.container}>


                {/* Contact Information */}
                <div className={styles.infoSection}>

                    <h2 className={styles.infoTitle}>
                        Get In Touch
                    </h2>

                    <p className={styles.infoText}>
                        Feel free to contact us for any
                        questions, feedback or support.
                        Our team will be happy to assist you.
                    </p>


                    <div className={styles.infoItem}>

                        <FaMapMarkerAlt className={styles.icon} />

                        <div>
                            <h4>Our Location</h4>
                            <p>Hyderabad, Telangana, India</p>
                        </div>

                    </div>


                    <div className={styles.infoItem}>

                        <FaPhoneAlt className={styles.icon} />

                        <div>
                            <h4>Phone Number</h4>
                            <p>+91 98765 43210</p>
                        </div>

                    </div>


                    <div className={styles.infoItem}>

                        <FaEnvelope className={styles.icon} />

                        <div>
                            <h4>Email Address</h4>
                            <p>support@sonumart.com</p>
                        </div>

                    </div>


                    <div className={styles.infoItem}>

                        <FaClock className={styles.icon} />

                        <div>
                            <h4>Working Hours</h4>
                            <p>Monday - Saturday</p>
                            <p>9:00 AM - 6:00 PM</p>
                        </div>

                    </div>

                </div>


                {/* Contact Form */}
                <div className={styles.formSection}>

                    <h2 className={styles.formTitle}>
                        Send Us A Message
                    </h2>


                    {/* Success Message */}
                    {success && (

                        <div className={styles.success}>
                            <strong>Success!</strong>
                            Your message has been submitted successfully.
                        </div>

                    )}


                    <form onSubmit={handleSubmit}>

                        {/* Name */}
                        <label className={styles.label}>
                            Full Name
                        </label>

                        <input
                            type="text"
                            name="name"
                            placeholder="Enter your full name"
                            value={formData.name}
                            onChange={handleChange}
                            className={styles.input}
                            required
                        />


                        {/* Email */}
                        <label className={styles.label}>
                            Email Address
                        </label>

                        <input
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={handleChange}
                            className={styles.input}
                            required
                        />


                        {/* Phone */}
                        <label className={styles.label}>
                            Phone Number
                        </label>

                        <input
                            type="tel"
                            name="phone"
                            placeholder="Enter your phone number"
                            value={formData.phone}
                            onChange={handleChange}
                            className={styles.input}
                        />


                        {/* Subject */}
                        <label className={styles.label}>
                            Subject
                        </label>

                        <input
                            type="text"
                            name="subject"
                            placeholder="Enter message subject"
                            value={formData.subject}
                            onChange={handleChange}
                            className={styles.input}
                            required
                        />


                        {/* Message */}
                        <label className={styles.label}>
                            Your Message
                        </label>

                        <textarea
                            name="message"
                            placeholder="Write your message here..."
                            value={formData.message}
                            onChange={handleChange}
                            className={styles.textarea}
                            required
                        />


                        {/* Buttons */}
                        <div className={styles.buttonContainer}>

                            <button
                                type="submit"
                                className={styles.submitButton}
                            >
                                <FaPaperPlane /> Send Message
                            </button>


                            <button
                                type="button"
                                className={styles.resetButton}
                                onClick={handleReset}
                            >
                                Reset
                            </button>

                        </div>

                    </form>

                </div>

            </div>


            {/* Footer */}
            <footer className={styles.footer}>

                <p>
                    © 2026 SONU MART. All Rights Reserved.
                </p>

                <p>
                    Your Shopping, Our Responsibility!
                </p>

            </footer>

        </div>

    );

};

export default ContactUs;
