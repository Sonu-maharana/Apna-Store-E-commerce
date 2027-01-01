
import React from "react";
import { Link } from "react-router-dom";
import {
  FaShieldAlt,
  FaUserLock,
  FaDatabase,
  FaCookieBite,
  FaEnvelope,
  FaArrowLeft
} from "react-icons/fa";

const PrivacyPolicy = () => {
  const sections = [
    {
      icon: <FaDatabase />,
      title: "1. Information We Collect",
      content: [
        "Personal information such as your name, email address, phone number, and delivery address when you create an account or place an order.",
        "Order details and transaction information needed to process your purchases.",
        "Basic technical information such as browser type and device information when you visit our website."
      ]
    },
    {
      icon: <FaUserLock />,
      title: "2. How We Use Your Information",
      content: [
        "To process and deliver your orders.",
        "To manage your account and provide customer support.",
        "To communicate order updates and important service information.",
        "To improve our website, products, and shopping experience.",
        "To help prevent fraudulent or unauthorized activities."
      ]
    },
    {
      icon: <FaCookieBite />,
      title: "3. Cookies Policy",
      content: [
        "Our website may use cookies to improve your browsing experience.",
        "Cookies can help remember your preferences and understand how visitors use our website.",
        "You can manage or disable cookies through your browser settings. Some website features may not work properly if cookies are disabled."
      ]
    },
    {
      icon: <FaShieldAlt />,
      title: "4. Data Security",
      content: [
        "We aim to protect your personal information from unauthorized access, misuse, or disclosure.",
        "We use appropriate security measures to protect information handled by our website.",
        "However, no online platform or electronic storage method can guarantee complete security."
      ]
    },
    {
      icon: <FaDatabase />,
      title: "5. Sharing of Information",
      content: [
        "We do not sell your personal information.",
        "Information may be shared with trusted service providers when necessary to operate the website, process payments, or deliver orders.",
        "Information may also be disclosed when required by applicable law or legal processes."
      ]
    },
    {
      icon: <FaUserLock />,
      title: "6. Your Privacy Rights",
      content: [
        "You may request access to the personal information associated with your account.",
        "You may request correction or deletion of your personal information, subject to applicable legal requirements.",
        "You may contact us if you have questions about how your information is handled."
      ]
    },
    {
      icon: <FaShieldAlt />,
      title: "7. Children's Privacy",
      content: [
        "Our website is not intended to knowingly collect personal information from children without appropriate consent.",
        "If you believe a child has provided personal information without appropriate authorization, please contact us."
      ]
    },
    {
      icon: <FaDatabase />,
      title: "8. Changes to This Privacy Policy",
      content: [
        "We may update this Privacy Policy when our website, services, or legal requirements change.",
        "Any updated version will be published on this page with a revised last-updated date."
      ]
    }
  ];

  return (
    <div style={styles.container}>

      {/* Header */}
      <div style={styles.hero}>
        <div style={styles.heroIcon}>
          <FaShieldAlt />
        </div>

        <h1 style={styles.heroTitle}>Privacy Policy</h1>

        <p style={styles.heroText}>
          Your privacy matters to us. Learn how APNA MART
          collects, uses, and protects your information.
        </p>

        <span style={styles.updated}>
          Last Updated: December 28, 2026
        </span>
      </div>

      {/* Main Content */}
      <div style={styles.contentContainer}>

        <div style={styles.introCard}>
          <h2>Welcome to APNA MART!</h2>

          <p>
            This Privacy Policy explains how APNA MART may collect,
            use, store, and share your personal information when
            you visit our website or use our services.
          </p>

          <p>
            By using our website, you acknowledge that you have
            read this policy. Please review it carefully to
            understand our privacy practices.
          </p>
        </div>

        {/* Policy Sections */}
        {sections.map((section, index) => (
          <div style={styles.sectionCard} key={index}>

            <div style={styles.sectionHeading}>
              <div style={styles.sectionIcon}>
                {section.icon}
              </div>

              <h2>{section.title}</h2>
            </div>

            <ul style={styles.list}>
              {section.content.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>

          </div>
        ))}

        {/* Contact Section */}
        <div style={styles.contactCard}>
          <div style={styles.contactIcon}>
            <FaEnvelope />
          </div>

          <h2>9. Contact Us</h2>

          <p>
            If you have any questions or concerns about this
            Privacy Policy, please contact our support team.
          </p>

          <p>
            Email: support@apnamart.com
          </p>

          {/* <Link to="/contactUs" style={styles.contactBtn}>
            Contact Us
          </Link> */}
        </div>

        {/* Back Button */}
        <div style={styles.backContainer}>
          {/* <Link to="/" style={styles.backBtn}>
            <FaArrowLeft /> Back to Home
          </Link> */}
        </div>

      </div>
    </div>
  );
};

const styles = {
  container: {
    background: "#f1f5f9",
    minHeight: "100vh",
    paddingBottom: "50px"
  },

  hero: {
    background: "linear-gradient(135deg, #0f172a, #1e40af)",
    color: "#ffffff",
    textAlign: "center",
    padding: "65px 20px"
  },

  heroIcon: {
    fontSize: "45px",
    marginBottom: "15px"
  },

  heroTitle: {
    fontSize: "36px",
    margin: "10px 0"
  },

  heroText: {
    maxWidth: "650px",
    margin: "auto",
    lineHeight: "1.7",
    color: "#dbeafe"
  },

  updated: {
    display: "inline-block",
    marginTop: "20px",
    padding: "8px 16px",
    background: "rgba(255,255,255,0.12)",
    borderRadius: "20px",
    fontSize: "13px"
  },

  contentContainer: {
    maxWidth: "1000px",
    width: "90%",
    margin: "35px auto"
  },

  introCard: {
    background: "#ffffff",
    padding: "25px",
    borderRadius: "12px",
    marginBottom: "20px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.05)",
    lineHeight: "1.8",
    color: "#475569"
  },

  sectionCard: {
    background: "#ffffff",
    padding: "25px",
    borderRadius: "12px",
    marginBottom: "18px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.05)"
  },

  sectionHeading: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    color: "#0f172a",
    marginBottom: "15px"
  },

  sectionIcon: {
    width: "42px",
    height: "42px",
    minWidth: "42px",
    background: "#dbeafe",
    color: "#2563eb",
    borderRadius: "10px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "20px"
  },

  list: {
    color: "#475569",
    lineHeight: "1.9",
    paddingLeft: "25px"
  },

  contactCard: {
    background: "linear-gradient(135deg, #0f172a, #1e40af)",
    color: "#ffffff",
    padding: "35px",
    borderRadius: "12px",
    textAlign: "center",
    marginTop: "25px",
    lineHeight: "1.7"
  },

  contactIcon: {
    fontSize: "35px",
    marginBottom: "10px"
  },

  contactBtn: {
    display: "inline-block",
    background: "#ffffff",
    color: "#1d4ed8",
    padding: "11px 25px",
    borderRadius: "7px",
    textDecoration: "none",
    fontWeight: "bold",
    marginTop: "15px"
  },

  backContainer: {
    textAlign: "center",
    marginTop: "30px"
  },

  backBtn: {
    display: "inline-flex",
    alignItems: "center",
    gap: "10px",
    color: "#2563eb",
    textDecoration: "none",
    fontWeight: "bold"
  }
};

export default PrivacyPolicy;
