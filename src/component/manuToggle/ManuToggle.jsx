
import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import styles from './ManuToggle.module.css';

import { MdOutlineFavorite } from "react-icons/md";
import { BsFillBoxSeamFill, BsPlusCircleFill } from "react-icons/bs";
import { RiCopperCoinFill, RiCoupon5Fill } from "react-icons/ri";
import { FaGift } from "react-icons/fa";
import { IoNotificationsSharp } from "react-icons/io5";

const ManuToggle = () => {

  return (
    <>
      <div className={styles.overlay}></div>

      <aside className={styles.drawer}>

        <div className={styles.header}>
          <span className={styles.title}>Your Account</span>
        </div>

        <nav className={styles.menuBody}>
          <ul className={styles.menuList}>

            <li className={styles.menuItem}>
              <Link to="/supercoin" className={styles.menuLink}>
                <RiCopperCoinFill /> SuperCoin Zone
              </Link>
            </li>

            <li className={styles.menuItem}>
              <Link to="/plus" className={styles.menuLink}>
                <BsPlusCircleFill /> Apna Mart Plus Zone
              </Link>
            </li>

            <li className={styles.menuItem}>
              <Link to="/orders" className={styles.menuLink}>
                <BsFillBoxSeamFill /> Orders
              </Link>
            </li>

            <li className={styles.menuItem}>
              <Link to="/product/manuToggle/wishList" className={styles.menuLink}>
                <MdOutlineFavorite /> Wishlist
              </Link>
            </li>

            <li className={styles.menuItem}>
              <Link to="/coupons" className={styles.menuLink}>
                <RiCoupon5Fill /> Coupons
              </Link>
            </li>

            <li className={styles.menuItem}>
              <Link to="/gift-cards" className={styles.menuLink}>
                <FaGift /> Gift Cards
              </Link>
            </li>

            <li className={styles.menuItem}>
              <Link to="/notifications" className={styles.menuLink}>
                <IoNotificationsSharp /> Notifications
              </Link>
            </li>

          </ul>
        </nav>
        <Outlet />
      </aside>
    </>
  );
};

export default ManuToggle;
