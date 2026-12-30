
import React, { useState } from "react";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaEdit,
  FaShoppingBag,
  FaCog,
  FaSignOutAlt
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const ProfileData = () => {
  const navigate = useNavigate();

  const [isEditing, setIsEditing] = useState(false);

  const [user, setUser] = useState({
    name: "Sonu Maharana",
    email: "sonu@example.com",
    phone: "+91 9876543210",
    address: "Hyderabad, Telangana, India"
  });

  const [editData, setEditData] = useState(user);

  const handleChange = (e) => {
    setEditData({
      ...editData,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = () => {
    setUser(editData);
    setIsEditing(false);
    alert("Profile updated successfully!");
  };

  const handleCancel = () => {
    setEditData(user);
    setIsEditing(false);
  };

  const handleLogout = () => {
    alert("You have been logged out.");
    navigate("/login");
  };

  return (
    <div style={styles.container}>

      <h1 style={styles.pageTitle}>My Profile</h1>

      <div style={styles.profileCard}>

        <div style={styles.profileHeader}>
          <div style={styles.avatar}>
            <FaUser />
          </div>

          <div>
            <h2>{user.name}</h2>
            <p>{user.email}</p>
            <span style={styles.member}>SONU MART MEMBER</span>
          </div>
        </div>

        <div style={styles.divider}></div>

        <div style={styles.detailsHeader}>
          <h3>Personal Information</h3>

          {!isEditing && (
            <button
              style={styles.editBtn}
              onClick={() => setIsEditing(true)}
            >
              <FaEdit /> Edit Profile
            </button>
          )}
        </div>

        <div style={styles.detailsGrid}>

          <div style={styles.field}>
            <label>Full Name</label>
            <input
              name="name"
              value={isEditing ? editData.name : user.name}
              onChange={handleChange}
              disabled={!isEditing}
              style={styles.input}
            />
          </div>

          <div style={styles.field}>
            <label>Email Address</label>
            <input
              name="email"
              value={isEditing ? editData.email : user.email}
              onChange={handleChange}
              disabled={!isEditing}
              style={styles.input}
            />
          </div>

          <div style={styles.field}>
            <label>Phone Number</label>
            <input
              name="phone"
              value={isEditing ? editData.phone : user.phone}
              onChange={handleChange}
              disabled={!isEditing}
              style={styles.input}
            />
          </div>

          <div style={styles.field}>
            <label>Address</label>
            <input
              name="address"
              value={isEditing ? editData.address : user.address}
              onChange={handleChange}
              disabled={!isEditing}
              style={styles.input}
            />
          </div>

        </div>

        {isEditing && (
          <div style={styles.actionButtons}>
            <button style={styles.saveBtn} onClick={handleSave}>
              Save Changes
            </button>

            <button style={styles.cancelBtn} onClick={handleCancel}>
              Cancel
            </button>
          </div>
        )}

        <div style={styles.divider}></div>

        <div style={styles.menuSection}>

          <div style={styles.menuItem}>
            <FaShoppingBag style={styles.menuIcon} />
            <span>My Orders</span>
          </div>

          <div style={styles.menuItem}>
            <FaCog style={styles.menuIcon} />
            <span>Account Settings</span>
          </div>

          <div
            style={{ ...styles.menuItem, color: "#dc2626", cursor: "pointer" }}
            onClick={handleLogout}
          >
            <FaSignOutAlt style={styles.menuIcon} />
            <span>Logout</span>
          </div>

        </div>

      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "80vh",
    background: "#f1f5f9",
    padding: "40px 20px"
  },
  pageTitle: {
    textAlign: "center",
    color: "#0f172a",
    marginBottom: "30px"
  },
  profileCard: {
    maxWidth: "850px",
    margin: "auto",
    background: "#ffffff",
    padding: "35px",
    borderRadius: "15px",
    boxShadow: "0 8px 25px rgba(0,0,0,0.08)"
  },
  profileHeader: {
    display: "flex",
    alignItems: "center",
    gap: "20px"
  },
  avatar: {
    width: "90px",
    height: "90px",
    borderRadius: "50%",
    background: "#dbeafe",
    color: "#2563eb",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "40px"
  },
  member: {
    display: "inline-block",
    marginTop: "8px",
    background: "#dbeafe",
    color: "#1d4ed8",
    padding: "5px 12px",
    borderRadius: "20px",
    fontSize: "11px",
    fontWeight: "bold"
  },
  divider: {
    height: "1px",
    background: "#e2e8f0",
    margin: "30px 0"
  },
  detailsHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "15px",
    flexWrap: "wrap",
    marginBottom: "20px"
  },
  editBtn: {
    background: "#2563eb",
    color: "#ffffff",
    border: "none",
    padding: "10px 16px",
    borderRadius: "7px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "8px"
  },
  detailsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "20px"
  },
  field: {
    display: "flex",
    flexDirection: "column",
    gap: "8px"
  },
  input: {
    padding: "12px",
    border: "1px solid #cbd5e1",
    borderRadius: "7px",
    outline: "none",
    fontSize: "14px",
    background: "#f8fafc",
    color: "#334155",
    width: "100%",
    boxSizing: "border-box"
  },
  actionButtons: {
    display: "flex",
    gap: "12px",
    marginTop: "25px",
    flexWrap: "wrap"
  },
  saveBtn: {
    background: "#16a34a",
    color: "#ffffff",
    border: "none",
    padding: "11px 20px",
    borderRadius: "7px",
    cursor: "pointer"
  },
  cancelBtn: {
    background: "#e2e8f0",
    color: "#334155",
    border: "none",
    padding: "11px 20px",
    borderRadius: "7px",
    cursor: "pointer"
  },
  menuSection: {
    display: "flex",
    flexDirection: "column",
    gap: "20px"
  },
  menuItem: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    color: "#334155",
    fontWeight: "600",
    cursor: "pointer"
  },
  menuIcon: {
    color: "#2563eb",
    fontSize: "20px"
  }
};

export default ProfileData;
